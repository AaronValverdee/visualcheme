import {
  conceptHref,
  findConceptByTarget,
  getTheoryConcept,
  PRESET_LABELS
} from '../../core/theory/concepts';
import { escapeHtml, renderInlineRichText, renderLatex } from '../../core/theory/markdown_parser';
import { TheoryRepository } from '../../core/theory/repository';

const OPEN_DELAY_MS = 260;
const CLOSE_DELAY_MS = 240;
const VIEWPORT_PAD = 12;

export interface TheoryPopoverCallbacks {
  onNavigateTheory: (slug: string, anchor?: string) => void;
  onLoadPreset?: (presetId: string) => void;
}

interface ResolvedPreview {
  conceptId?: string;
  eyebrow: string;
  title: string;
  equation?: string;
  summary: string;
  citation?: string;
  docSlug: string;
  anchor?: string;
  docTitle: string;
  presetId?: string;
  related?: string[];
}

/**
 * Wikipedia-style hover preview controller for every technical term, control, KPI, chart,
 * diagnostic, and cross-link in Visualcheme.
 *
 * Supports:
 * - Curated UI concepts (`data-theory-concept`) with equations, detailed explanations,
 *   inline `[[label|conceptId]]` hyperlinks to other concepts, and related concept chips.
 * - Section-aware cross-links inside theory pages (`data-theory-slug` + `data-theory-anchor`)
 *   that preview the exact target section's equation & explanation automatically.
 */
export class TheoryPopover {
  private el: HTMLElement;
  private activeTrigger: HTMLElement | null = null;
  private activePreview: ResolvedPreview | null = null;
  private openTimer: number | null = null;
  private closeTimer: number | null = null;
  private callbacks: TheoryPopoverCallbacks;

  constructor(callbacks: TheoryPopoverCallbacks) {
    this.callbacks = callbacks;

    this.el = document.createElement('div');
    this.el.className = 'theory-popover';
    this.el.setAttribute('role', 'tooltip');
    this.el.setAttribute('aria-hidden', 'true');
    this.el.hidden = true;
    document.body.appendChild(this.el);

    this.bindEvents();
  }

  private bindEvents(): void {
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch') return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (this.el.contains(target)) {
        this.clearCloseTimer();
        return;
      }

      const trigger = target.closest<HTMLElement>('[data-theory-concept], [data-theory-slug]');
      if (!trigger) return;
      if (trigger === this.activeTrigger && !this.el.hidden) {
        this.clearCloseTimer();
        return;
      }
      this.scheduleOpen(trigger);
    });

    document.addEventListener('pointerout', (e) => {
      if (e.pointerType === 'touch') return;
      const target = e.target as HTMLElement | null;
      const related = e.relatedTarget as HTMLElement | null;
      if (!target) return;

      const leftPopover = this.el.contains(target) && (!related || !this.el.contains(related));
      const trigger = target.closest<HTMLElement>('[data-theory-concept], [data-theory-slug]');
      const leftTrigger = Boolean(trigger) && (!related || !trigger!.contains(related));

      if (!leftPopover && !leftTrigger) return;
      if (related && (this.el.contains(related) || related.closest('[data-theory-concept], [data-theory-slug]') === this.activeTrigger)) {
        return;
      }

      this.clearOpenTimer();
      this.scheduleClose();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.hide();
    });

    window.addEventListener(
      'scroll',
      () => {
        if (!this.el.hidden) this.hide();
      },
      true
    );

    window.addEventListener('resize', () => {
      if (!this.el.hidden) this.hide();
    });

    // Clicking links inside the popover navigates and dismisses cleanly
    this.el.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const presetBtn = target.closest<HTMLElement>('[data-popover-preset]');
      if (presetBtn && presetBtn.dataset.popoverPreset) {
        e.preventDefault();
        this.hide();
        this.callbacks.onLoadPreset?.(presetBtn.dataset.popoverPreset);
        return;
      }

      const inlineConceptLink = target.closest<HTMLAnchorElement>('[data-popover-concept]');
      if (inlineConceptLink && inlineConceptLink.dataset.popoverConcept) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
          this.hide();
          return;
        }
        e.preventDefault();
        const concept = getTheoryConcept(inlineConceptLink.dataset.popoverConcept);
        this.hide();
        if (concept) {
          this.callbacks.onNavigateTheory(concept.docSlug, concept.anchor);
        }
        return;
      }

      const openLink = target.closest<HTMLAnchorElement>('[data-popover-open]');
      if (openLink && this.activePreview) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
          this.hide();
          return;
        }
        e.preventDefault();
        const { docSlug, anchor } = this.activePreview;
        this.hide();
        this.callbacks.onNavigateTheory(docSlug, anchor);
      }
    });

    // Dismiss popover immediately if user clicks any theory trigger
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (this.el.contains(target)) return;
      if (target.closest('[data-theory-concept], [data-theory-slug]')) {
        this.hide();
      }
    });
  }

  private resolveTrigger(trigger: HTMLElement): ResolvedPreview | null {
    const conceptId = trigger.dataset.theoryConcept;
    if (conceptId) {
      const concept = getTheoryConcept(conceptId);
      if (!concept) return null;
      const doc = TheoryRepository.getDoc(concept.docSlug);
      return {
        conceptId: concept.id,
        eyebrow: concept.eyebrow,
        title: concept.title,
        equation: concept.equation,
        summary: concept.summary,
        citation: concept.citation,
        docSlug: concept.docSlug,
        anchor: concept.anchor,
        docTitle: doc?.shortTitle ?? doc?.title ?? concept.docSlug,
        presetId: concept.presetId,
        related: concept.related
      };
    }

    const slug = trigger.dataset.theorySlug;
    if (slug) {
      const doc = TheoryRepository.getDoc(slug);
      if (!doc) return null;
      const anchor = trigger.dataset.theoryAnchor;

      // Prefer curated concept when a cross-link targets a concept's exact section
      if (anchor) {
        const matchedConcept = findConceptByTarget(doc.slug, anchor);
        if (matchedConcept) {
          return {
            conceptId: matchedConcept.id,
            eyebrow: matchedConcept.eyebrow,
            title: matchedConcept.title,
            equation: matchedConcept.equation,
            summary: matchedConcept.summary,
            citation: matchedConcept.citation,
            docSlug: matchedConcept.docSlug,
            anchor: matchedConcept.anchor,
            docTitle: doc.shortTitle,
            presetId: matchedConcept.presetId,
            related: matchedConcept.related
          };
        }

        // Otherwise use the automatically extracted section excerpt & display equation
        const sec = doc.sections[anchor];
        if (sec) {
          return {
            eyebrow: `${doc.sectionLabel} · ${doc.shortTitle}`,
            title: sec.title,
            equation: sec.equation,
            summary: sec.excerpt || doc.excerpt || doc.title,
            citation: doc.frontmatter.references[0],
            docSlug: doc.slug,
            anchor,
            docTitle: doc.shortTitle
          };
        }
      }

      return {
        eyebrow: doc.sectionLabel,
        title: doc.title,
        equation: doc.leadEquation,
        summary: doc.excerpt || doc.title,
        citation: doc.frontmatter.references[0],
        docSlug: doc.slug,
        anchor,
        docTitle: doc.shortTitle
      };
    }

    return null;
  }

  private scheduleOpen(trigger: HTMLElement): void {
    this.clearCloseTimer();
    this.clearOpenTimer();
    this.openTimer = window.setTimeout(() => {
      if (!document.body.contains(trigger)) return;
      const preview = this.resolveTrigger(trigger);
      if (!preview) return;
      this.activeTrigger = trigger;
      this.activePreview = preview;
      this.renderAndPosition(trigger, preview);
    }, OPEN_DELAY_MS);
  }

  private scheduleClose(): void {
    this.clearCloseTimer();
    this.closeTimer = window.setTimeout(() => {
      this.hide();
    }, CLOSE_DELAY_MS);
  }

  private clearOpenTimer(): void {
    if (this.openTimer !== null) {
      window.clearTimeout(this.openTimer);
      this.openTimer = null;
    }
  }

  private clearCloseTimer(): void {
    if (this.closeTimer !== null) {
      window.clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  public hide(): void {
    this.clearOpenTimer();
    this.clearCloseTimer();
    this.el.classList.remove('visible');
    this.el.setAttribute('aria-hidden', 'true');
    this.el.hidden = true;
    this.activeTrigger = null;
    this.activePreview = null;
  }

  private renderAndPosition(trigger: HTMLElement, preview: ResolvedPreview): void {
    const href = preview.anchor ? `#/theory/${preview.docSlug}#${preview.anchor}` : `#/theory/${preview.docSlug}`;
    const eqHtml = preview.equation
      ? `<div class="theory-popover-eq">${renderLatex(preview.equation, true)}</div>`
      : '';
    const citeHtml = preview.citation
      ? `<div class="theory-popover-cite">${renderInlineRichText(preview.citation)}</div>`
      : '';
    const presetHtml =
      preview.presetId && this.callbacks.onLoadPreset && PRESET_LABELS[preview.presetId]
        ? `<button type="button" class="theory-popover-preset" data-popover-preset="${escapeHtml(preview.presetId)}">Load preset</button>`
        : '';

    const resolveConcept = (cid: string) => {
      const c = getTheoryConcept(cid);
      if (!c) return undefined;
      return { href: conceptHref(cid), title: c.title };
    };

    const summaryHtml = renderInlineRichText(preview.summary, resolveConcept);

    const relatedItems = (preview.related ?? [])
      .filter((rid) => rid !== preview.conceptId)
      .map((rid) => getTheoryConcept(rid))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));

    const relatedHtml =
      relatedItems.length > 0
        ? `<div class="theory-popover-related">
             <span class="theory-popover-related-label">Connected:</span>
             ${relatedItems
               .map(
                 (rc) =>
                   `<a href="${escapeHtml(conceptHref(rc.id))}" class="theory-popover-rel-chip" data-popover-concept="${escapeHtml(rc.id)}">${renderInlineRichText(rc.title.replace(/\s*\([^)]*\)$/, ''))}</a>`
               )
               .join('')}
           </div>`
        : '';

    this.el.innerHTML = `
      <div class="theory-popover-eyebrow">${escapeHtml(preview.eyebrow)}</div>
      <div class="theory-popover-title">
        <a href="${escapeHtml(href)}" data-popover-open="true">${renderInlineRichText(preview.title)}</a>
      </div>
      ${eqHtml}
      <p class="theory-popover-summary">${summaryHtml}</p>
      ${relatedHtml}
      ${citeHtml}
      <div class="theory-popover-footer">
        <a href="${escapeHtml(href)}" class="theory-popover-read" data-popover-open="true">
          Read full page: <span>${escapeHtml(preview.docTitle)}</span> →
        </a>
        ${presetHtml}
      </div>
    `;

    // Measure off-screen before positioning
    this.el.hidden = false;
    this.el.style.left = '0px';
    this.el.style.top = '0px';
    this.el.classList.remove('placed-above', 'placed-below');

    const rect = trigger.getBoundingClientRect();
    const popRect = this.el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 10;

    const spaceBelow = vh - rect.bottom - VIEWPORT_PAD;
    const spaceAbove = rect.top - VIEWPORT_PAD;
    const placeAbove = spaceBelow < popRect.height + gap && spaceAbove > spaceBelow;

    let top = placeAbove ? rect.top - popRect.height - gap : rect.bottom + gap;
    top = Math.max(VIEWPORT_PAD, Math.min(vh - popRect.height - VIEWPORT_PAD, top));

    const anchorCenterX = rect.left + rect.width / 2;
    let left = anchorCenterX - popRect.width / 2;
    left = Math.max(VIEWPORT_PAD, Math.min(vw - popRect.width - VIEWPORT_PAD, left));

    const arrowX = Math.max(18, Math.min(popRect.width - 18, anchorCenterX - left));

    this.el.style.left = `${Math.round(left)}px`;
    this.el.style.top = `${Math.round(top)}px`;
    this.el.style.setProperty('--arrow-x', `${Math.round(arrowX)}px`);
    this.el.classList.add(placeAbove ? 'placed-above' : 'placed-below');
    this.el.setAttribute('aria-hidden', 'false');

    requestAnimationFrame(() => {
      if (this.activeTrigger === trigger) {
        this.el.classList.add('visible');
      }
    });
  }
}
