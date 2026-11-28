import { TheoryConcept } from './types';
import { TheoryRepository } from './repository';

/**
 * Curated concept previews for every technical feature shown in Visualcheme's UI.
 * Each entry powers Wikipedia-style hover previews (with live KaTeX equations, detailed
 * educational explanations, inline `[[label|conceptId]]` links to related concepts, and
 * textbook citations) and deep-links to the exact section inside `docs/theory/`.
 */
export const THEORY_CONCEPTS: Record<string, TheoryConcept> = {
  // ── Header & Global Reference ──────────────────────────────────────────────
  'header:dippr-core': {
    id: 'header:dippr-core',
    eyebrow: 'Fundamentals · Property Core',
    title: 'DIPPR 801 & DECHEMA Property Core',
    equation: '\\vec{\\Phi}_L(T) = [\\rho,\\; \\mu,\\; c_p,\\; k,\\; P^{\\text{sat}},\\; \\beta]',
    summary:
      'Instead of fixed room-temperature textbook constants, Visualcheme evaluates temperature-dependent [[liquid density $\\rho(T)$|hud:density]], [[dynamic viscosity $\\mu(T)$|hud:viscosity]], heat capacity $c_p(T)$, and saturation vapor pressure $P^{\\text{sat}}(T)$ locally at every [[RK4 spatial node|chart:spatial-profile]]. Built from 431 pure DIPPR 801 / ChemSep species and 352 DECHEMA NRTL binary pairs, with automatic [[extrapolation range checks|warning:property-range]].',
    citation: '**[T&S]** Ch. 4.4 · **[S&L]** Ch. 7.4 · **[EXT]** DIPPR 801',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '1-role-in-the-visualization-page',
    related: ['hud:density', 'hud:viscosity', 'pill:temperature', 'warning:property-range']
  },
  'header:presets': {
    id: 'header:presets',
    eyebrow: 'Pipe Flow · Guided Scenarios',
    title: 'Pedagogical Quick Presets',
    summary:
      'Each of the 11 presets isolates a classic chemical-engineering phenomenon: Hagen–Poiseuille [[laminar flow|kpi:reynolds]], Towler Example 20.1 on the [[Moody chart|chart:moody-diagram]], uphill [[pressure drop vs. head loss|kpi:total_dp]], post-valve [[flashing|warning:flashing]], routed [[fittings|kpi:fittings]], [[pump duty points|chart:pump-system-npsh]], [[impeller cavitation|warning:pump-cavitation]], and [[dead-head failure|warning:pump-dead-head]].',
    citation: '**[T&S]** Ex. 20.1, 20.7–20.8 · **[S&L]** Ex. 10.3, 14.1',
    docSlug: 'pipe-flow/06-validity-phase-change-and-presets',
    anchor: '4-pedagogical-guide-to-all-11-quick-presets-preset-select',
    related: ['kpi:total_dp', 'chart:moody-diagram', 'chart:pump-system-npsh', 'warning:flashing']
  },
  'header:nomenclature': {
    id: 'header:nomenclature',
    eyebrow: 'Reference · Conventions',
    title: 'Master Nomenclature & Friction Factor Triad',
    equation: 'f_D = 4\\,C_f = 8\\,f_{\\text{T\\&S}}',
    summary:
      'Chemical engineering textbooks differ by factors of 4 and 8 in wall-shear definitions: Visualcheme uses the [[Darcy–Weisbach friction factor|hud:friction_factor]] $f_D = 8\\tau_w/(\\rho v^2)$, whereas Fanning uses $C_f = f_D/4$ and Towler Fig. 20.5 plots $f_{\\text{T\\&S}} = f_D/8$. Also reconciles [[elevation $\\Delta z$|param:elevation_m]], pressure-drop, and shaft-work sign conventions.',
    citation: '**[T&S]** Ch. 20 Nomenclature · **[S&L]** Ch. 10, 12, 14',
    docSlug: 'nomenclature',
    anchor: '11-the-friction-factor-triad-factor-of-4-and-factor-of-8',
    related: ['hud:friction_factor', 'chart:moody-diagram', 'kpi:total_dp']
  },

  // ── Plotted Variable Bar (#property-bar) ───────────────────────────────────
  'pill:header': {
    id: 'pill:header',
    eyebrow: 'Pipe Flow · Visualization',
    title: 'Spatial Heatmaps & Minimum Span',
    summary:
      'Switches which 1D solved field drives both the pipe heatmap and the [[1D spatial profile|chart:spatial-profile]]. Each property enforces a physical `minSpan` (e.g. $0.1\\,^\\circ\\text{C}$ for [[temperature|pill:temperature]], $1.0\\text{ kPa}$ for [[pressure|pill:pressure]]) so millikelvin variations are not misleadingly stretched across the entire colormap.',
    citation: '**[EXT]** Normalized 1D field mapping (`displayRange`)',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '32-heatmap-normalization-and-minimum-display-span-minspan',
    related: ['chart:spatial-profile', 'pill:pressure', 'pill:hydraulic_grade', 'pill:temperature']
  },
  'pill:pressure': {
    id: 'pill:pressure',
    eyebrow: 'Pipe Flow · Momentum Balance',
    title: 'Absolute Static Pressure $P(x)$',
    equation: '\\frac{dP}{dx} = -\\frac{f\\,\\rho v^2}{2D} - \\rho g\\sin\\theta',
    summary:
      'Local static pressure marched along $x \\in [0, L]$ from the coupled momentum balance plus point jumps at [[entrances|param:entrance]], [[fittings|kpi:fittings]], the [[valve|kpi:valve]], and any [[pump|kpi:pump]]. Unlike [[irreversible head loss $h_L$|pill:head_loss]], static pressure reflects reversible [[elevation rise|param:elevation_m]] ($\\rho g\\Delta z$), so downhill flow can even raise $P(x)$ while losing head.',
    citation: '**[T&S]** Eq. (20.16) · **[S&L]** Eq. (12.18)',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '1-the-core-pedagogical-distinction-pressure-drop-ne-head-loss',
    related: ['pill:hydraulic_grade', 'pill:head_loss', 'param:elevation_m', 'warning:flashing']
  },
  'pill:hydraulic_grade': {
    id: 'pill:hydraulic_grade',
    eyebrow: 'Pipe Flow · Grade Lines',
    title: 'Hydraulic Grade Line (HGL)',
    equation: '\\mathrm{HGL}(x) = z(x) + \\frac{P(x)}{\\rho(x)\\,g}',
    summary:
      'Piezometric head — the height to which liquid would rise in an open tube tapped flush into the pipe wall. Because [[elevation $z$|param:elevation_m]] and hydrostatic [[static pressure|pill:pressure]] cancel each other out, HGL slopes strictly downward at the [[Darcy friction|hud:friction_factor]] rate $f v^2/(2gD)$ regardless of tilt, steps down at [[fittings & valves|kpi:fittings]], and jumps up by $+H$ across a [[pump|kpi:pump]].',
    citation: '**[T&S]** Ch. 20.7.2 · **[S&L]** Eq. (14.2) · **[EXT]**',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '21-hydraulic-grade-line-piezometric-head',
    related: ['pill:energy_grade', 'pill:pressure', 'param:entrance', 'kpi:pump']
  },
  'pill:energy_grade': {
    id: 'pill:energy_grade',
    eyebrow: 'Pipe Flow · Grade Lines',
    title: 'Energy Grade Line (EGL)',
    equation: '\\mathrm{EGL}(x) = z(x) + \\frac{P(x)}{\\rho(x)\\,g} + \\frac{v(x)^2}{2g}',
    summary:
      'Total mechanical head ([[HGL|pill:hydraulic_grade]] plus velocity head $v^2/2g$, equivalent to a Pitot stagnation tube). By the Second Law, EGL can never rise in the flow direction unless a [[centrifugal pump|kpi:pump]] adds shaft work. Inside still vessels ([[entrance|param:entrance]] or [[sudden tank exit|param:exit]]), velocity is zero so EGL meets HGL.',
    citation: '**[S&L]** Eq. (14.2) · **[EXT]** Total head / Pitot head',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '22-energy-grade-line-total-head',
    related: ['pill:hydraulic_grade', 'param:entrance', 'param:exit', 'kpi:head_loss']
  },
  'pill:temperature': {
    id: 'pill:temperature',
    eyebrow: 'Fundamentals · Energy Balance',
    title: 'Bulk Fluid Temperature $T(x)$',
    equation: '\\frac{dT}{dx} = \\frac{1}{c_p}\\!\\left[\\frac{q\'}{\\dot{m}} + \\frac{f v^2}{2D} + \\frac{\\beta T}{\\rho}\\frac{dP}{dx}\\right]',
    summary:
      'Mixing-cup temperature solved simultaneously with pressure from $dh = c_p\\,dT + (1-\\beta T)dP/\\rho$. Captures [[ambient wall heat exchange|param:heat_transfer_mode]], viscous dissipation, the [[liquid Joule–Thomson effect|kpi:thermal_trend]] (via [[thermal expansivity $\\beta$|hud:density]]), and [[pump inefficiency heating|param:eta_bep]] — feeding back continuously into [[viscosity $\\mu(T)$|hud:viscosity]] and [[Reynolds number|pill:reynolds]].',
    citation: '**[S&L]** Ch. 10 & Ch. 14.1 · **[T&S]** Ch. 19.2 · **[EXT]**',
    docSlug: 'fundamentals/02-conservation-and-second-law',
    anchor: '24-steady-flow-first-law-and-liquid-enthalpy-identity',
    related: ['param:heat_transfer_mode', 'kpi:thermal_trend', 'hud:viscosity', 'hud:density']
  },
  'pill:head_loss': {
    id: 'pill:head_loss',
    eyebrow: 'Pipe Flow · Dissipation',
    title: 'Cumulative Irreversible Head Loss $h_L$',
    equation: 'h_L(x) = \\int_0^x \\frac{f\\,v^2}{2gD}\\,dx\' + \\sum_{x_i \\le x} K_i\\frac{v_i^2}{2g}',
    summary:
      'Measures only irreversible mechanical energy dissipated into thermal energy by [[straight-pipe friction|hud:friction_factor]], [[fittings|kpi:fittings]], [[valve throttling|kpi:valve]], and [[tank-exit mixing|param:exit]]. Completely independent of reversible [[elevation rise|param:elevation_m]] and [[pump head|kpi:pump]]; multiplying by $\\dot{m} g$ gives mechanical power dissipated to heat.',
    citation: '**[T&S]** Ch. 20.4 & 20.7.2 · **[S&L]** Ch. 10.8',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '1-the-core-pedagogical-distinction-pressure-drop-ne-head-loss',
    related: ['kpi:total_dp', 'hud:friction_factor', 'kpi:fittings', 'pill:energy_grade']
  },
  'pill:viscosity': {
    id: 'pill:viscosity',
    eyebrow: 'Fundamentals · Transport Properties',
    title: 'Dynamic Shear Viscosity $\\mu(T)$',
    equation: '\\mu(T) = \\exp\\!\\left(A + \\frac{B}{T} + C\\ln T + D\\,T^E\\right)',
    summary:
      'Internal resistance of a liquid to shear, evaluated locally along $x$ via DIPPR 101 ($1\\text{ cP} = 10^{-3}\\text{ Pa}\\cdot\\text{s}$). Unlike gases, liquid viscosity drops exponentially as [[temperature|pill:temperature]] rises because molecules escape intermolecular cages more easily — directly shifting [[Reynolds number|pill:reynolds]] and [[friction factor|hud:friction_factor]].',
    citation: '**[S&L]** Table 7.14 · **[T&S]** Ch. 4.4 · **[EXT]** DIPPR 101',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '34-dippr-101-vapor-pressure-and-liquid-viscosity-ext',
    related: ['pill:reynolds', 'pill:temperature', 'param:fluid', 'hud:friction_factor']
  },
  'pill:reynolds': {
    id: 'pill:reynolds',
    eyebrow: 'Pipe Flow · Flow Regimes',
    title: 'Local Reynolds Number $\\mathrm{Re}(x)$',
    equation: '\\mathrm{Re}(x) = \\frac{\\rho v D}{\\mu} = \\frac{4\\,\\dot{m}}{\\pi D\\,\\mu(T(x))}',
    summary:
      'Dimensionless ratio of inertial momentum transport to viscous damping. Because $\\dot{m}$ and [[diameter $D$|param:diameter_mm]] stay constant along a uniform pipe, $\\mathrm{Re}(x)$ varies axially purely through [[local viscosity $\\mu(T)$|pill:viscosity]] — setting [[flow regime|kpi:reynolds]], [[radial velocity profile|hud:entrance_length]], and position on the [[Moody chart|chart:moody-diagram]].',
    citation: '**[T&S]** Eq. (20.2) · **[S&L]** Ch. 12.3 & 15.3',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '2-the-reynolds-number-re',
    related: ['kpi:reynolds', 'pill:viscosity', 'hud:entrance_length', 'chart:moody-diagram']
  },

  // ── Control Category Headers ───────────────────────────────────────────────
  'cat:Fluid / Substance': {
    id: 'cat:Fluid / Substance',
    eyebrow: 'Fundamentals · Properties',
    title: 'Working Fluids & DIPPR Correlations',
    equation: '\\vec{\\Phi}_L(T) = [\\rho,\\; \\mu,\\; c_p,\\; k,\\; P^{\\text{sat}},\\; \\beta]',
    summary:
      'Selects among six NIST-validated pure liquids spanning water, polar alcohols/glycols, volatile acetone, and aromatics. Switching fluids changes [[density|hud:density]], [[viscosity|hud:viscosity]], heat capacity, freezing point, and saturation vapor pressure simultaneously.',
    citation: '**[T&S]** Ch. 4.4 · **[S&L]** Ch. 7.4',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '4-benchmark-properties-of-the-six-pipe-flow-working-fluids',
    related: ['header:dippr-core', 'hud:density', 'hud:viscosity']
  },
  'cat:Inlet Conditions': {
    id: 'cat:Inlet Conditions',
    eyebrow: 'Fundamentals · Balances',
    title: 'Inlet State & Boundary Conditions',
    equation: '\\dot{m} = \\rho(T_{\\text{in}})\\,v_{\\text{in}}\\,A',
    summary:
      'Specifies the upstream thermodynamic and hydraulic boundary of the 1D march: [[inlet velocity|param:velocity]] (fixing $\\dot{m}$ when imposed), [[inlet pressure $P_1$|param:p_inlet_kpa]] (driving [[NPSH|kpi:npsh]] and flashing margin), [[inlet temperature|param:temp_c]], and [[ambient air temperature|param:ambient_temp_c]].',
    citation: '**[T&S]** Ch. 20.7.2 · **[S&L]** Ch. 12.3',
    docSlug: 'fundamentals/02-conservation-and-second-law',
    anchor: '2-governing-continuous-differential-equations-straight-pipe',
    related: ['param:velocity', 'param:p_inlet_kpa', 'param:temp_c', 'pill:temperature']
  },
  'cat:Geometry': {
    id: 'cat:Geometry',
    eyebrow: 'Pipe Flow · Conduit',
    title: 'Pipe Bore, Length, Elevation & Wall',
    equation: '\\Delta P_f = f\\,\\frac{L}{D}\\frac{\\rho v^2}{2}, \\qquad \\sin\\theta = \\frac{\\Delta z}{L}',
    summary:
      'Defines the physical conduit: [[diameter $D$|param:diameter_mm]] ($\\Delta P_f \\propto D^{-5}$ at fixed $Q$), [[length $L$|param:length_m]], [[elevation rise $\\Delta z$|param:elevation_m]], [[wall roughness $\\varepsilon$|param:material]], and [[thermal insulation $U$|param:heat_transfer_mode]].',
    citation: '**[T&S]** Ch. 20.4.1 & Table 20.3 · **[S&L]** Ch. 12.3',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '1-the-darcy-weisbach-equation-and-friction-factor-conventions',
    related: ['param:diameter_mm', 'param:material', 'param:elevation_m', 'param:heat_transfer_mode']
  },
  'cat:Fittings (accidentes)': {
    id: 'cat:Fittings (accidentes)',
    eyebrow: 'Pipe Flow · Minor Losses',
    title: 'Pipe Fittings, Entrances & Tank Exit',
    equation: '\\Delta P_m = K\\,\\frac{\\rho v^2}{2}, \\qquad L_e = \\frac{(\\Sigma K)\\,D}{f}',
    summary:
      'Localized velocity-head losses from boundary-layer separation and [[Dean secondary vortices|canvas:flow-physics]] at [[entrances|param:entrance]], elbows, tees, and [[tank exits|param:exit]]. Every fitting added here physically bends the 2D pipe route and adds a discrete step drop on [[HGL and EGL|pill:hydraulic_grade]].',
    citation: '**[T&S]** Ch. 20.4.2 Table 20.4 · **[EXT]** Crane TP-410',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '1-two-methods-for-minor-losses-velocity-heads-k-vs-equivalent-length-led',
    related: ['kpi:fittings', 'param:entrance', 'param:exit', 'canvas:flow-physics']
  },
  'cat:Operations & Valves': {
    id: 'cat:Operations & Valves',
    eyebrow: 'Pipe Flow · Flow Control',
    title: 'Industrial Valves & Throttling',
    equation: 'K(h) = K_0\\left(\\frac{h}{h_0}\\right)^m, \\qquad \\Delta P_v = K\\,\\frac{\\rho v^2}{2}',
    summary:
      'Contrasts shutoff valves (gate, ball) against throttling control valves (globe) via log–log [[partial-opening $K(h)$|param:valve_opening_pct]] curves. Throttling shifts a [[pump operating point|param:drive_mode]], warms the liquid isenthalpically, and can trigger [[valve cavitation|warning:valve-cavitation]] or [[flashing|warning:flashing]].',
    citation: '**[T&S]** Ch. 20.5 & 20.11 · **[S&L]** Fig. 10.14',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '4-industrial-valves-and-partial-opening-throttling-valvetype-valveopeningpct',
    related: ['param:valve_type', 'param:valve_opening_pct', 'kpi:valve', 'warning:flashing']
  },
  'cat:Centrifugal Pump': {
    id: 'cat:Centrifugal Pump',
    eyebrow: 'Pipe Flow · Pumping',
    title: 'Centrifugal Pumps, System Curve & NPSH',
    equation: 'H_{\\text{pump}}(Q^*) = H_{\\text{sys}}(Q^*), \\qquad NPSH_a > NPSH_r',
    summary:
      'Configures an in-line radial centrifugal pump via parabolic [[$H(Q)$|param:h_shutoff_m]] and [[$\\eta(Q)$|param:eta_bep]] curves, quadratic [[$NPSH_r(Q)$|param:npshr_m]], [[operating-point intersection|param:drive_mode]] against the [[system curve|chart:pump-system-npsh]], shaft power, and [[cavitation safety|kpi:npsh]].',
    citation: '**[T&S]** Ch. 20.7 · **[S&L]** Ch. 14.1 & 16.5',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '1-operating-principle-and-total-pump-head',
    related: ['chart:pump-system-npsh', 'kpi:pump', 'kpi:npsh', 'param:drive_mode']
  },
  'cat:Model Options': {
    id: 'cat:Model Options',
    eyebrow: 'Pipe Flow · Friction Models',
    title: 'Selectable Friction Factor Correlations',
    equation: '\\frac{1}{\\sqrt{f}} = -2\\log_{10}\\!\\left(\\frac{\\varepsilon/D}{3.7} + \\frac{2.51}{\\mathrm{Re}\\sqrt{f}}\\right)',
    summary:
      'Switches the turbulent [[Darcy friction factor|hud:friction_factor]] solver between implicit Colebrook–White (reference), explicit Swamee–Jain, and continuous all-regime Churchill (1977), updating the active gold curve on the [[Moody chart|chart:moody-diagram]] in real time.',
    citation: '**[T&S]** Fig. 20.5 · **[EXT]** Colebrook / Swamee–Jain / Churchill',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '3-turbulent-friction-factor-correlations-frictionmodel',
    related: ['param:friction_model', 'chart:moody-diagram', 'warning:transition']
  },

  // ── Controls Parameters (`param:...`) ──────────────────────────────────────
  'param:fluid': {
    id: 'param:fluid',
    eyebrow: 'Fundamentals · Working Fluids',
    title: 'Working Fluid Selection',
    equation: '\\vec{\\Phi}_L(T) = [\\rho,\\; \\mu,\\; c_p,\\; k,\\; P^{\\text{sat}},\\; \\beta]',
    summary:
      'Loads NIST-validated pure-liquid correlations from the [[DIPPR 801 database|header:dippr-core]]. Compare water (high $c_p$, low $\\beta T$), volatile acetone ($T_b = 56.1\\,^\\circ\\text{C}$, prone to [[flashing|warning:flashing]]), benzene ($T_f = 5.5\\,^\\circ\\text{C}$, prone to [[freezing|warning:freezing]]), and viscous ethylene glycol ($16.1\\text{ cP}$ at $25\\,^\\circ\\text{C}$, classic [[laminar flow|kpi:reynolds]]).',
    citation: '**[T&S]** Ch. 4.4 · **[S&L]** Ch. 7.4',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '4-benchmark-properties-of-the-six-pipe-flow-working-fluids',
    related: ['hud:density', 'hud:viscosity', 'warning:flashing', 'warning:freezing']
  },
  'param:velocity': {
    id: 'param:velocity',
    eyebrow: 'Pipe Flow · Continuity',
    title: 'Inlet Mean Velocity $v$',
    equation: 'v = \\frac{Q}{A} = \\frac{4\\,\\dot{m}}{\\pi\\rho D^2}',
    summary:
      'Bulk cross-sectional speed fixing $\\dot{m}$ when flow is imposed (ignored in [[pump operating-point mode|param:drive_mode]]). Doubling $v$ in turbulent flow roughly quadruples both [[straight-pipe friction|hud:friction_factor]] and [[minor losses|kpi:fittings]] ($\\propto v^2$), while moving [[$\\mathrm{Re}$|pill:reynolds]] linearly rightward. Standard liquid [[design bands|warning:velocity-band]] are $0.5\\text{–}1.5\\text{ m/s}$ suction and $1.5\\text{–}3.0\\text{ m/s}$ discharge.',
    citation: '**[T&S]** Ch. 20.10 · **[S&L]** Ch. 6.7 Heuristic 38',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '1-mean-velocity-and-volumetric-mass-flow-rate',
    related: ['pill:reynolds', 'warning:velocity-band', 'param:drive_mode', 'kpi:head_loss']
  },
  'param:diameter_mm': {
    id: 'param:diameter_mm',
    eyebrow: 'Pipe Flow · Sizing & Scaling',
    title: 'Internal Pipe Diameter $D$',
    equation: '\\Delta P_f = \\frac{8\\,f\\,L\\,\\rho\\,Q^2}{\\pi^2 D^5}, \\qquad \\mathrm{Re} = \\frac{4\\,\\dot{m}}{\\pi D\\mu}',
    summary:
      'Internal bore diameter $D$ is the single most powerful hydraulic sizing lever: at fixed volumetric flow $Q$, halving $D$ multiplies [[frictional pressure drop|hud:friction_factor]] and pumping power by **$32\\times$** ($D^{-5}$) and also raises [[relative roughness $\\varepsilon/D$|param:material]]. Economic pipe sizing balances rising piping capital cost against falling [[pump brake power|kpi:pump]].',
    citation: '**[T&S]** Ch. 20.10 Eqs. (20.29)–(20.31) · **[S&L]** Ch. 12.3',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '6-design-velocity-guidelines-and-economic-pipe-sizing',
    related: ['param:material', 'warning:velocity-band', 'kpi:pump', 'hud:friction_factor']
  },
  'param:length_m': {
    id: 'param:length_m',
    eyebrow: 'Pipe Flow · Darcy–Weisbach',
    title: 'Total Pipe Length $L$',
    equation: '\\Delta P_f = f\\left(\\frac{L}{D}\\right)\\frac{\\rho v^2}{2}',
    summary:
      'Total straight conduit run (suction plus discharge). Both straight-pipe [[Darcy friction|hud:friction_factor]] and [[ambient heat-exchange area|param:heat_transfer_mode]] ($\\pi D L$) scale linearly with $L$. Visualcheme marches $[0, L]$ across 201 uniform [[RK4 stations|chart:spatial-profile]] ($\\Delta x = L/200$), and compares $L$ against [[entrance length $L_e$|hud:entrance_length]].',
    citation: '**[T&S]** Eq. (20.1) · **[EXT]** 201-node RK4 march',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '1-the-darcy-weisbach-equation-and-friction-factor-conventions',
    related: ['hud:friction_factor', 'hud:entrance_length', 'param:elevation_m', 'chart:spatial-profile']
  },
  'param:elevation_m': {
    id: 'param:elevation_m',
    eyebrow: 'Pipe Flow · Hydrostatics',
    title: 'Elevation Rise $\\Delta z = z_{\\text{out}} - z_{\\text{in}}$',
    equation: '\\Delta P_{\\text{elev}} = \\rho g\\,\\Delta z, \\qquad \\sin\\theta = \\frac{\\Delta z}{L}',
    summary:
      'Outlet height minus inlet height (positive = uphill, clipped to $\\pm L$). Because gravity is mechanically reversible, climbing $25\\text{ m}$ uphill drops [[static pressure|pill:pressure]] by $\\approx 244\\text{ kPa}$ (water) and raises [[system static head|param:p_delivery_kpa]], yet leaves [[irreversible head loss $h_L$|pill:head_loss]] and [[HGL slope|pill:hydraulic_grade]] completely unchanged!',
    citation: '**[T&S]** Eq. (20.16) · **[S&L]** Heuristic 38 & Eq. (14.2)',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '1-the-core-pedagogical-distinction-pressure-drop-ne-head-loss',
    presetId: 'pipe_uphill',
    related: ['kpi:total_dp', 'pill:hydraulic_grade', 'param:p_delivery_kpa', 'param:pump_position_pct']
  },
  'param:material': {
    id: 'param:material',
    eyebrow: 'Pipe Flow · Wall Roughness',
    title: 'Pipe Material & Relative Roughness $\\varepsilon/D$',
    equation: 'f_{\\text{rough}} = \\left[-2\\log_{10}\\!\\left(\\frac{\\varepsilon/D}{3.7}\\right)\\right]^{-2}',
    summary:
      'Sets absolute internal roughness $\\varepsilon$ ($0.0015\\text{ mm}$ drawn tubing to $1.2\\text{ mm}$ concrete). Has **zero effect** in [[laminar flow|kpi:reynolds]] ($f = 64/\\mathrm{Re}$), where fluid glides smoothly over wall bumps; in high-$\\mathrm{Re}$ turbulent flow, roughness peaks pierce the thin viscous sublayer so $\\varepsilon/D$ alone sets the flat right-hand tail of the [[Moody chart|chart:moody-diagram]].',
    citation: '**[T&S]** Table 20.3 (p. 1216) · **[EXT]** Moody (1944)',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '5-pipe-surface-roughness-epsilon-and-relative-roughness-epsilon-d',
    presetId: 'pipe_cast_iron',
    related: ['chart:moody-diagram', 'param:friction_model', 'param:diameter_mm', 'hud:friction_factor']
  },
  'param:heat_transfer_mode': {
    id: 'param:heat_transfer_mode',
    eyebrow: 'Fundamentals · Heat Transfer',
    title: 'Conduit Insulation & Overall $U$',
    equation: 'q\'(x) = -U\\,\\pi D\\,(T - T_{\\text{amb}}), \\qquad \\mathrm{NTU} = \\frac{U\\pi D L}{\\dot{m}c_p}',
    summary:
      'Sets inner-wall heat-transfer coefficient $U$: Bare ($15\\text{ W/m}^2\\text{K}$, external air convection limited), Insulated ($0.5\\text{ W/m}^2\\text{K}$), or Adiabatic ($U = 0$). In adiabatic mode, wall loss vanishes so [[temperature $T(x)$|pill:temperature]] isolates pure [[viscous & Joule–Thomson heating|kpi:thermal_trend]] and [[pump heating|param:eta_bep]].',
    citation: '**[S&L]** Eq. (12.10) · **[T&S]** Ch. 19.2',
    docSlug: 'fundamentals/02-conservation-and-second-law',
    anchor: '3-wall-heat-transfer-model-heattransfermode-ambienttempc',
    related: ['pill:temperature', 'param:ambient_temp_c', 'kpi:thermal_trend', 'warning:freezing']
  },
  'param:temp_c': {
    id: 'param:temp_c',
    eyebrow: 'Fundamentals · Properties & Phase',
    title: 'Inlet Fluid Temperature $T_{\\text{in}}$',
    equation: '\\mathrm{Re}(T) \\propto \\frac{1}{\\mu(T)}, \\qquad P^{\\text{sat}}(T) \\uparrow \\text{ exponentially}',
    summary:
      'Sets the upstream thermal state feeding all [[DIPPR liquid properties|header:dippr-core]]. Raising $T_{\\text{in}}$ dramatically lowers [[liquid viscosity $\\mu$|hud:viscosity]] (raising [[$\\mathrm{Re}$|pill:reynolds]] and cutting laminar friction) while driving saturation vapor pressure $P^{\\text{sat}}(T)$ up exponentially — shrinking [[pump $NPSH_a$|kpi:npsh]] and increasing [[flashing|warning:flashing]] risk.',
    citation: '**[T&S]** Ch. 4.4 · **[S&L]** Ch. 7.4',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '2-the-local-liquid-state-vector',
    related: ['hud:viscosity', 'kpi:npsh', 'warning:flashing', 'warning:freezing']
  },
  'param:ambient_temp_c': {
    id: 'param:ambient_temp_c',
    eyebrow: 'Fundamentals · Heat Transfer',
    title: 'Ambient Surroundings Temperature $T_{\\text{amb}}$',
    equation: 'T(L) \\approx T_{\\text{amb}} + (T_{\\text{in}} - T_{\\text{amb}})\\,e^{-\\mathrm{NTU}}',
    summary:
      'External air temperature driving convective heat exchange whenever [[conduit insulation|param:heat_transfer_mode]] has $U > 0$. Cold surroundings cool viscous fluids (increasing [[$\\mu(T)$|hud:viscosity]] and lowering [[$\\mathrm{Re}(x)$|pill:reynolds]] along the pipe) and can trigger [[freezing alerts|warning:freezing]] for high-melting fluids like Benzene ($5.5\\,^\\circ\\text{C}$).',
    citation: '**[T&S]** Ch. 19.2 · **[S&L]** Eq. (12.10)',
    docSlug: 'fundamentals/02-conservation-and-second-law',
    anchor: '3-wall-heat-transfer-model-heattransfermode-ambienttempc',
    related: ['param:heat_transfer_mode', 'pill:temperature', 'warning:freezing']
  },
  'param:p_inlet_kpa': {
    id: 'param:p_inlet_kpa',
    eyebrow: 'Pipe Flow · Boundary Pressure',
    title: 'Inlet Absolute Pressure $P_{\\text{in}}$',
    equation: 'NPSH_a = \\frac{P_1 - P_v(T)}{\\rho g} + z_1 - h_{fs}',
    summary:
      'Upstream absolute pressure ($P_1$ in the suction vessel). Sets the headroom above vapor pressure $P^{\\text{sat}}(T)$ that prevents [[inlet boiling|warning:boiling]], [[post-valve flashing|warning:flashing]], and [[pump cavitation|warning:pump-cavitation]], and together with [[delivery pressure|param:p_delivery_kpa]] determines the [[system static head|chart:pump-system-npsh]].',
    citation: '**[T&S]** Eq. (20.21) · **[S&L]** Ch. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '52-npsha-governing-equation',
    related: ['kpi:npsh', 'param:p_delivery_kpa', 'warning:flashing', 'warning:boiling']
  },
  'param:entrance': {
    id: 'param:entrance',
    eyebrow: 'Pipe Flow · Vessel Boundary',
    title: 'Pipe Entrance from Still Vessel',
    equation: '\\Delta P_{\\text{mouth}} = -(1 + K_{\\text{in}})\\frac{\\rho v^2}{2}, \\qquad \\Delta h_L = K_{\\text{in}}\\frac{v^2}{2g}',
    summary:
      'Switches node 0 from a flowing pipe to a still vessel ($v = 0$). Accelerating liquid to pipe speed $v$ drops [[static pressure|pill:pressure]] and [[HGL|pill:hydraulic_grade]] reversibly by $1.0$ velocity head while [[EGL|pill:energy_grade]] stays flat; sharp ($K = 0.50$) or re-entrant ($K = 0.80$) lips then detach flow into a narrow **vena contracta** whose re-expansion dissipates $K_{\\text{in}}$ velocity heads. A rounded bellmouth cuts $K_{\\text{in}}$ to $0.05$.',
    citation: '**[T&S]** Table 20.4 · **[EXT]** Crane TP-410',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '31-pipe-entrances-from-a-still-vessel-entrance',
    presetId: 'pipe_fittings',
    related: ['pill:hydraulic_grade', 'pill:energy_grade', 'param:exit', 'kpi:npsh']
  },
  'param:exit': {
    id: 'param:exit',
    eyebrow: 'Pipe Flow · Vessel Boundary',
    title: 'Sudden Exit into Receiving Tank ($K = 1$)',
    equation: '\\Delta P_{\\text{exit}} = 0, \\qquad \\Delta h_{L,\\text{exit}} = 1.0\\,\\frac{v^2}{2g}',
    summary:
      'Submerged free jet exits into a large stagnant tank at tank pressure (Borda–Carnot expansion with $A_{\\text{pipe}}/A_{\\text{tank}} \\to 0$): zero static pressure is recovered, so $100\\%$ of the jet kinetic energy $v^2/(2g)$ dissipates into turbulent mixing heat. On the final node, [[HGL|pill:hydraulic_grade]] stays continuous while [[EGL|pill:energy_grade]] drops by $v^2/(2g)$ to meet HGL.',
    citation: '**[T&S]** Table 20.4 (`Sudden expansion`, p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '32-sudden-exit-into-a-receiving-tank-exit-sudden-kout-10',
    presetId: 'pipe_fittings',
    related: ['pill:energy_grade', 'pill:hydraulic_grade', 'param:entrance', 'kpi:head_loss']
  },
  'param:n_elbow_90': {
    id: 'param:n_elbow_90',
    eyebrow: 'Pipe Flow · Line Fitting',
    title: '90° Standard Elbow ($K = 0.80$)',
    equation: '\\Delta P_m = 0.80\\left(\\frac{\\rho v^2}{2}\\right), \\qquad r_{\\text{bend}} = 1.0\\,D',
    summary:
      'Turns the pipe $90^\\circ$ at centerline radius $1.0\\,D$. Inner-wall flow separation and centrifugal [[Dean secondary vortices|canvas:flow-physics]] dissipate $0.80$ velocity heads ($L_e/D \\approx 30\\text{–}40$). Switching to a [[90° long-radius elbow|param:n_elbow_90_long]] ($1.5\\,D$) cuts this loss nearly in half.',
    citation: '**[T&S]** Table 20.4 (p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '2-line-fittings-catalog-fittingsts-piperoutets',
    presetId: 'pipe_fittings',
    related: ['kpi:fittings', 'param:n_elbow_90_long', 'param:n_elbow_square', 'canvas:flow-physics']
  },
  'param:n_elbow_90_long': {
    id: 'param:n_elbow_90_long',
    eyebrow: 'Pipe Flow · Line Fitting',
    title: '90° Long-Radius Elbow ($K = 0.45$)',
    equation: '\\Delta P_m = 0.45\\left(\\frac{\\rho v^2}{2}\\right), \\qquad r_{\\text{bend}} = 1.5\\,D',
    summary:
      'Sweeping the $90^\\circ$ turn over a gentler $1.5\\,D$ radius reduces the inner-wall adverse pressure gradient and weakens [[Dean vortices|canvas:flow-physics]], cutting [[minor head loss|kpi:fittings]] from $K = 0.80$ ([[standard elbow|param:n_elbow_90]]) down to $0.45$ — preferred on pump suction lines to preserve [[$NPSH_a$|kpi:npsh]].',
    citation: '**[T&S]** Table 20.4 (p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '2-line-fittings-catalog-fittingsts-piperoutets',
    related: ['param:n_elbow_90', 'kpi:fittings', 'kpi:npsh']
  },
  'param:n_elbow_45': {
    id: 'param:n_elbow_45',
    eyebrow: 'Pipe Flow · Line Fitting',
    title: '45° Standard Elbow ($K = 0.35$)',
    equation: '\\Delta P_m = 0.35\\left(\\frac{\\rho v^2}{2}\\right), \\qquad r_{\\text{bend}} = 1.0\\,D',
    summary:
      'Half the turning angle of a [[90° elbow|param:n_elbow_90]] generates weaker secondary circulation and smaller wake separation ($K = 0.35$, $L_e/D \\approx 15$), contributing less to [[cumulative head loss|kpi:head_loss]].',
    citation: '**[T&S]** Table 20.4 (p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '2-line-fittings-catalog-fittingsts-piperoutets',
    related: ['param:n_elbow_90', 'kpi:fittings']
  },
  'param:n_elbow_square': {
    id: 'param:n_elbow_square',
    eyebrow: 'Pipe Flow · Line Fitting',
    title: 'Square (Mitred) Elbow ($K = 1.50$)',
    equation: '\\Delta P_m = 1.50\\left(\\frac{\\rho v^2}{2}\\right), \\qquad r_{\\text{bend}} = 0',
    summary:
      'Sharp $90^\\circ$ mitred weld corner forces severe inner-corner detachment and a large recirculation zone — dissipating nearly twice the head of a [[standard curved elbow|param:n_elbow_90]] and over $3\\times$ a [[long-radius elbow|param:n_elbow_90_long]] ($L_e/D \\approx 75$).',
    citation: '**[T&S]** Table 20.4 (p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '2-line-fittings-catalog-fittingsts-piperoutets',
    related: ['param:n_elbow_90', 'param:n_elbow_90_long', 'kpi:fittings']
  },
  'param:n_tee_branch': {
    id: 'param:n_tee_branch',
    eyebrow: 'Pipe Flow · Line Fitting',
    title: 'Tee — Entry into Branch ($K = 1.80$)',
    equation: '\\Delta P_m = 1.80\\left(\\frac{\\rho v^2}{2}\\right), \\qquad \\frac{L_e}{D} \\approx 90',
    summary:
      'Highest-resistance standard fitting in the line catalog: fluid slams head-on into the stagnant blind-leg cushion before turning $90^\\circ$ into the branch, dissipating $1.80$ velocity heads into turbulent eddies (compare [[tee from branch|param:n_tee_run]], $K = 1.20$).',
    citation: '**[T&S]** Table 20.4 (`Tee-entry into leg`, p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '2-line-fittings-catalog-fittingsts-piperoutets',
    related: ['param:n_tee_run', 'kpi:fittings', 'kpi:head_loss']
  },
  'param:n_tee_run': {
    id: 'param:n_tee_run',
    eyebrow: 'Pipe Flow · Line Fitting',
    title: 'Tee — Entry from Branch ($K = 1.20$)',
    equation: '\\Delta P_m = 1.20\\left(\\frac{\\rho v^2}{2}\\right), \\qquad \\frac{L_e}{D} \\approx 60',
    summary:
      'Flow turns $90^\\circ$ out of a side branch into the run with a blind leg behind the outflow, generating less frontal stagnation turbulence than [[entry into a branch|param:n_tee_branch]] ($K = 1.20$ vs. $1.80$).',
    citation: '**[T&S]** Table 20.4 (`Tee-entry from leg`, p. 1217)',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '2-line-fittings-catalog-fittingsts-piperoutets',
    related: ['param:n_tee_branch', 'kpi:fittings']
  },
  'param:valve_opening_pct': {
    id: 'param:valve_opening_pct',
    eyebrow: 'Pipe Flow · Valve Throttling',
    title: 'Partial-Opening Valve Resistance $K(h)$',
    equation: 'K(h) = K_0\\left(\\frac{h}{h_0}\\right)^m, \\qquad m = \\frac{\\ln(K_1/K_0)}{\\ln(h_1/h_0)}',
    summary:
      'Interpolated in log–log space between tabulated openings at $x = 0.60\\,L$. Near closure, $K$ climbs steeply ($\\propto h^{-2}$ like an orifice), creating a sharp step on [[HGL/EGL|pill:hydraulic_grade]], shifting a [[pump operating point|param:drive_mode]] left along $H(Q)$, and risking [[valve cavitation|warning:valve-cavitation]] or [[downstream flashing|warning:flashing]].',
    citation: '**[T&S]** Table 20.4 & Ch. 20.11 · **[S&L]** Ex. 10.3',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '42-tabulated-kh-data-and-log-log-power-law-interpolation-frictionts',
    presetId: 'pipe_throttled',
    related: ['param:valve_type', 'kpi:valve', 'warning:flashing', 'warning:valve-cavitation']
  },
  'param:valve_type': {
    id: 'param:valve_type',
    eyebrow: 'Pipe Flow · Valve Selection',
    title: 'Gate, Globe & Ball Valve Geometry',
    equation: 'C_v = \\frac{Q}{N}\\sqrt{\\frac{\\text{SG}}{\\Delta P}} \\iff K = \\frac{891\\,d_{\\text{in}}^4}{C_v^2}',
    summary:
      'Gate ($K = 0.15$ open) and ball ($K = 0.05$ open) valves are low-loss block/isolation valves — Towler warns against throttling gate valves because wire-drawing erodes the seat. Globe valves ($K = 9.0$ open, S-shaped path) deliver high [[throttling authority|kpi:valve]] and relate directly to ISA control-valve coefficient $C_v$.',
    citation: '**[T&S]** Ch. 20.5, Table 20.4, Eq. (20.32) · **[EXT]** Weisbach',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '41-valve-engineering-functions-t-and-s-ch-205-pp-1219-1221-and-fig-206',
    related: ['param:valve_opening_pct', 'kpi:valve', 'param:drive_mode']
  },
  'param:pump_enabled': {
    id: 'param:pump_enabled',
    eyebrow: 'Pipe Flow · Centrifugal Pump',
    title: 'Centrifugal Pump Head & Pressure Rise',
    equation: '\\Delta P_{\\text{pump}} = \\rho g H, \\qquad \\Delta T_{\\text{pump}} = \\frac{gH}{c_p}\\!\\left(\\frac{1}{\\eta} - 1 + \\beta T\\right)',
    summary:
      'Adds a radial centrifugal pump that boosts static pressure by $\\rho g H$ and steps both [[HGL and EGL|pill:energy_grade]] upward by $+H$. Vendor curves are plotted in head $H$ (meters of liquid) because a given impeller develops the same $H$ regardless of [[density $\\rho$|hud:density]], while $\\Delta P$ and [[brake power|kpi:pump]] scale proportionally with $\\rho$.',
    citation: '**[T&S]** Ch. 20.7 · **[S&L]** Eq. (14.2) & Ex. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '11-total-head-developed-by-a-pump',
    presetId: 'pipe_pump_duty',
    related: ['chart:pump-system-npsh', 'kpi:pump', 'kpi:npsh', 'pill:energy_grade']
  },
  'param:drive_mode': {
    id: 'param:drive_mode',
    eyebrow: 'Pipe Flow · Pump–System Coupling',
    title: 'Operating Point vs. Imposed Velocity',
    equation: 'H_{\\text{pump}}(Q^*) = H_{\\text{sys}}(Q^*)',
    summary:
      'In **operating-point mode**, 70-step bisection solves the unique self-stabilizing flow $Q^*$ where the [[pump curve|param:h_shutoff_m]] crosses the [[system resistance curve|chart:pump-system-npsh]] so the outlet reaches [[$P_{\\text{delivery}}$|param:p_delivery_kpa]]. Throttling the [[in-line valve|param:valve_opening_pct]] steepens $H_{\\text{sys}}$ and slides $(Q^*, H^*)$ leftward.',
    citation: '**[T&S]** Fig. 20.17 & Ex. 20.8 · **[S&L]** Ch. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '33-drive-modes-and-the-pump-chart-pump-chart-wrapper',
    presetId: 'pipe_pump_duty',
    related: ['chart:pump-system-npsh', 'param:p_delivery_kpa', 'param:valve_opening_pct', 'warning:pump-dead-head']
  },
  'param:pump_position_pct': {
    id: 'param:pump_position_pct',
    eyebrow: 'Pipe Flow · Suction Hydraulics',
    title: 'Pump Station & Suction Line Split',
    equation: 'z_1 = -x_{\\text{pump}}\\,\\Delta z, \\qquad NPSH_a = \\frac{P_1 - P_v}{\\rho g} + z_1 - h_{fs}',
    summary:
      'Splits the pipe into upstream **suction** and downstream **discharge** segments. Placing a pump farther downstream along an [[uphill pipe|param:elevation_m]] turns $z_1$ negative (suction lift) and pushes more [[pipe friction|hud:friction_factor]] and [[fittings|kpi:fittings]] onto the suction side — directly draining [[$NPSH_a$|kpi:npsh]] toward [[cavitation|warning:pump-cavitation]].',
    citation: '**[T&S]** Eq. (20.21) & Ex. 20.7',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '52-npsha-governing-equation',
    presetId: 'pipe_npsh',
    related: ['kpi:npsh', 'warning:pump-cavitation', 'param:elevation_m', 'param:p_inlet_kpa']
  },
  'param:h_shutoff_m': {
    id: 'param:h_shutoff_m',
    eyebrow: 'Pipe Flow · Pump Curve',
    title: 'Shutoff Head $H_{\\text{shutoff}}$ & $H\\text{–}Q$ Curve',
    equation: 'H(Q) = H_{\\text{shutoff}}\\left[1 - \\left(\\frac{Q}{Q_{\\max}}\\right)^2\\right]',
    summary:
      'Maximum head developed at zero flow (discharge valve fully shut). Sets the left intercept of the gold pump curve on the [[pump–system chart|chart:pump-system-npsh]]. If [[system static head|param:p_delivery_kpa]] meets or exceeds $H_{\\text{shutoff}}$, flow stalls into [[dead-head failure|warning:pump-dead-head]].',
    citation: '**[T&S]** Figs. 20.15–20.17 · **[EXT]** Parabolic $H(Q)$',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '21-head-capacity-h-q-curve',
    presetId: 'pipe_dead_head',
    related: ['warning:pump-dead-head', 'chart:pump-system-npsh', 'param:q_max_m3h']
  },
  'param:q_max_m3h': {
    id: 'param:q_max_m3h',
    eyebrow: 'Pipe Flow · Pump Curve',
    title: 'Runout Flow $Q_{\\max}$',
    equation: 'H(Q_{\\max}) = 0',
    summary:
      'Capacity at which internal impeller and volute losses consume the entire head rise ($H = 0$). If [[system resistance|chart:pump-system-npsh]] is so low that $H_{\\text{pump}}(Q_{\\max}) > H_{\\text{sys}}(Q_{\\max})$, the pump hits [[runout|warning:pump-runout]] and risks severe [[cavitation|warning:pump-cavitation]] because [[$NPSH_r \\propto Q^2$|param:npshr_m]].',
    citation: '**[T&S]** Ch. 20.7.5 · **[S&L]** Fig. 14.2',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '21-head-capacity-h-q-curve',
    related: ['warning:pump-runout', 'param:h_shutoff_m', 'param:npshr_m']
  },
  'param:q_bep_m3h': {
    id: 'param:q_bep_m3h',
    eyebrow: 'Pipe Flow · Pump Efficiency',
    title: 'Best-Efficiency Point $Q_{\\text{BEP}}$',
    equation: '\\eta(Q) = \\eta_{\\text{BEP}}\\left[2\\frac{Q}{Q_{\\text{BEP}}} - \\left(\\frac{Q}{Q_{\\text{BEP}}}\\right)^2\\right]',
    summary:
      'Design capacity where impeller vane angles align cleanly with incoming streamlines, minimizing shock loss and maximizing [[efficiency $\\eta$|param:eta_bep]]. Operating far off $Q_{\\text{BEP}}$ hikes [[brake power|kpi:pump]], increases radial shaft loads, and converts wasted energy into fluid heating.',
    citation: '**[T&S]** Fig. 20.14 · **[S&L]** Eq. (16.17)',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '22-pump-efficiency-eta-q-curve',
    related: ['param:eta_bep', 'kpi:pump', 'param:npshr_m']
  },
  'param:eta_bep': {
    id: 'param:eta_bep',
    eyebrow: 'Pipe Flow · Shaft Power',
    title: 'Peak Pump Efficiency $\\eta_{\\text{BEP}}$',
    equation: 'P_B = \\frac{\\rho g Q H}{\\eta}, \\qquad \\Delta T_{\\text{pump}} = \\frac{gH}{c_p}\\!\\left(\\frac{1}{\\eta} - 1 + \\beta T\\right)',
    summary:
      'Peak hydraulic-to-shaft efficiency at [[$Q_{\\text{BEP}}$|param:q_bep_m3h]] (typically $45\\text{–}85\\%$ in process plants). The lost fraction $(1/\\eta - 1)$ heats the discharged liquid directly (on top of reversible isentropic compression $\\beta T$, matching **[S&L]** Example 14.1) and drives [[brake power $P_B$|kpi:pump]].',
    citation: '**[T&S]** Eqs. (20.18)–(20.19) · **[S&L]** Eq. (16.17) & Ex. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '4-hydraulic-power-brake-power-and-pump-heating',
    related: ['kpi:pump', 'param:q_bep_m3h', 'pill:temperature', 'hud:density']
  },
  'param:npshr_m': {
    id: 'param:npshr_m',
    eyebrow: 'Pipe Flow · Cavitation',
    title: 'Required Net Positive Suction Head ($NPSH_r$)',
    equation: 'NPSH_r(Q) = NPSH_{r,\\text{BEP}}\\left(\\frac{Q}{Q_{\\text{BEP}}}\\right)^2',
    summary:
      'Pump-specific minimum head above vapor pressure required at the suction flange so liquid accelerating into the impeller eye does not flash. Scales quadratically with $Q$, so overshooting flow rapidly pushes $NPSH_r$ above [[$NPSH_a$|kpi:npsh]], triggering [[impeller cavitation|warning:pump-cavitation]].',
    citation: '**[T&S]** Ch. 20.7.4 · **[S&L]** Ch. 14.1 & 16.5',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '23-required-net-positive-suction-head-npshr-q-curve',
    presetId: 'pipe_npsh',
    related: ['kpi:npsh', 'warning:pump-cavitation', 'warning:npsh-tight', 'chart:pump-system-npsh']
  },
  'param:p_delivery_kpa': {
    id: 'param:p_delivery_kpa',
    eyebrow: 'Pipe Flow · System Curve',
    title: 'Delivery Pressure & System Static Head',
    equation: 'H_{\\text{static}} = \\Delta z + \\frac{P_{\\text{delivery}} - P_{\\text{in}}}{\\rho g}',
    summary:
      'Target absolute pressure at the receiving vessel. Combined with [[elevation rise $\\Delta z$|param:elevation_m]] and [[inlet pressure $P_{\\text{in}}$|param:p_inlet_kpa]], sets the zero-flow intercept $H_{\\text{static}}$ of the amber [[system curve|chart:pump-system-npsh]]. Raising $P_{\\text{delivery}}$ shifts the curve up, moving the [[operating point|param:drive_mode]] toward lower flow or [[dead-head|warning:pump-dead-head]].',
    citation: '**[T&S]** Eq. (20.17) & Ch. 20.7.5',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '31-system-head-equation-linehead-in-pumpts',
    related: ['chart:pump-system-npsh', 'param:elevation_m', 'param:drive_mode', 'warning:pump-dead-head']
  },
  'param:friction_model': {
    id: 'param:friction_model',
    eyebrow: 'Pipe Flow · Friction Correlations',
    title: 'Colebrook–White, Swamee–Jain & Churchill',
    equation: '\\frac{1}{\\sqrt{f}} = -2.0\\log_{10}\\!\\left(\\frac{\\varepsilon/D}{3.7} + \\frac{2.51}{\\mathrm{Re}\\sqrt{f}}\\right)',
    summary:
      'Selects how Visualcheme computes the turbulent [[Darcy friction factor $f$|hud:friction_factor]]: implicit **Colebrook–White** (Newton–Raphson reference to $10^{-12}$), explicit **Swamee–Jain** (within $2.8\\%$), or all-regime **Churchill (1977)** (continuous through the [[transition zone|warning:transition]]). Compare their curves directly on the [[Moody diagram|chart:moody-diagram]].',
    citation: '**[T&S]** Fig. 20.5 · **[EXT]** Colebrook / Swamee–Jain / Churchill',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '3-turbulent-friction-factor-correlations-frictionmodel',
    related: ['hud:friction_factor', 'chart:moody-diagram', 'param:material', 'warning:transition']
  },

  // ── KPI Cards (`kpi:...`) ──────────────────────────────────────────────────
  'kpi:reynolds': {
    id: 'kpi:reynolds',
    eyebrow: 'Pipe Flow · Flow Regime',
    title: 'Flow Regime Classification ($\\mathrm{Re}$ & $f$)',
    equation: '\\mathrm{Re} = \\frac{\\rho v D}{\\mu} \\;:\\; \\text{Lam. } (<2300) \\mid \\text{Trans.} \\mid \\text{Turb. } (\\ge 4000)',
    summary:
      'Determines whether viscous damping keeps streamlines smooth and parabolic (**laminar**, $f = 64/\\mathrm{Re}$, independent of [[roughness|param:material]]), whether chaotic eddies flatten the [[velocity profile|hud:entrance_length]] (**turbulent**, governed by [[Colebrook–White|param:friction_model]]), or whether flow sits in the uncertain [[transition zone|warning:transition]].',
    citation: '**[S&L]** Ch. 15.3 · **[T&S]** Fig. 20.5 & Ch. 19.8',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '3-flow-regime-classification-and-threshold-contrast',
    related: ['pill:reynolds', 'hud:friction_factor', 'hud:entrance_length', 'warning:transition']
  },
  'kpi:total_dp': {
    id: 'kpi:total_dp',
    eyebrow: 'Pipe Flow · Pressure Balance',
    title: 'Total Pressure Drop Decomposition',
    equation: '\\begin{aligned}\\Delta P_{\\text{total}} &= \\Delta P_f + \\Delta P_{\\text{fit}} + \\Delta P_{\\text{valve}} \\\\ &\\quad + \\Delta P_{\\text{accel}} + \\rho g\\Delta z - \\rho g H\\end{aligned}',
    summary:
      'Breaks $P_{\\text{in}} - P_{\\text{out}}$ into irreversible losses ([[wall friction|hud:friction_factor]], [[fittings|kpi:fittings]], [[valve|kpi:valve]]) versus reversible terms ([[mouth acceleration|param:entrance]], [[elevation $\\rho g\\Delta z$|param:elevation_m]], and [[pump rise $\\rho g H$|kpi:pump]]). Crucial distinction: total $\\Delta P$ does **not** equal [[irreversible head loss $h_L$|kpi:head_loss]] whenever $\\Delta z \\ne 0$ or a pump is active!',
    citation: '**[T&S]** Eqs. (20.16)–(20.17) · **[S&L]** Eq. (12.18)',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '1-the-core-pedagogical-distinction-pressure-drop-ne-head-loss',
    related: ['kpi:head_loss', 'pill:hydraulic_grade', 'param:elevation_m', 'kpi:pump']
  },
  'kpi:valve': {
    id: 'kpi:valve',
    eyebrow: 'Pipe Flow · Throttling Loss',
    title: 'In-Line Valve Loss ($K$ & $\\Delta P_{\\text{valve}}$)',
    equation: '\\Delta P_{\\text{valve}} = K(h)\\,\\frac{\\rho v^2}{2}, \\qquad \\Delta T = \\frac{(1 - \\beta T)\\,\\Delta P_{\\text{valve}}}{\\rho c_p}',
    summary:
      'Localized isenthalpic drop across the [[selected valve|param:valve_type]] at $x = 0.60\\,L$ computed from [[log–log $K(h)$|param:valve_opening_pct]]. Adiabatic throttling conserves enthalpy while destroying flow availability ([[Second-Law Lost Work|kpi:head_loss]]), warming the liquid slightly and risking [[valve cavitation|warning:valve-cavitation]] or [[flashing|warning:flashing]].',
    citation: '**[T&S]** Table 20.4 & Ch. 20.11 · **[S&L]** Fig. 10.14 & Ex. 10.3',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '43-thermodynamic-jump-and-relation-to-control-valve-cv-t-and-s-ch-2011',
    related: ['param:valve_opening_pct', 'param:valve_type', 'warning:valve-cavitation', 'kpi:thermal_trend']
  },
  'kpi:fittings': {
    id: 'kpi:fittings',
    eyebrow: 'Pipe Flow · Minor Losses',
    title: 'Fittings Sum ($\\Sigma K$) & Equivalent Length ($L_e$)',
    equation: '\\Delta P_{\\text{fittings}} = (\\Sigma K)\\frac{\\rho v^2}{2}, \\qquad L_e = \\frac{(\\Sigma K)\\,D}{f}',
    summary:
      'Sums velocity-head coefficients $K$ of all elbows, tees, [[entrances|param:entrance]], and [[tank exits|param:exit]]. Visualcheme marches exact $K$ jumps (which Towler identifies as more fundamental) and computes dynamic equivalent pipe length $L_e = (\\Sigma K)D/f$ using the actual local [[Darcy friction factor $f$|hud:friction_factor]].',
    citation: '**[T&S]** Ch. 20.4.2 Table 20.4 & Ex. 20.1',
    docSlug: 'pipe-flow/03-minor-losses-fittings-and-valves',
    anchor: '1-two-methods-for-minor-losses-velocity-heads-k-vs-equivalent-length-led',
    related: ['param:n_elbow_90', 'param:entrance', 'param:exit', 'hud:friction_factor']
  },
  'kpi:thermal_trend': {
    id: 'kpi:thermal_trend',
    eyebrow: 'Fundamentals · Thermal Balance',
    title: 'Discharge Temperature & Liquid Joule–Thomson',
    equation: '\\left.\\frac{dT}{dx}\\right|_{\\text{adiab. horiz.}} = \\frac{1 - \\beta T}{\\rho c_p}\\left(\\frac{dP}{dx}\\right)_{\\text{friction}}',
    summary:
      'Reports outlet [[bulk temperature $T(L)$|pill:temperature]] driven by [[ambient heat exchange|param:heat_transfer_mode]], frictional dissipation, [[isenthalpic valve throttling|kpi:valve]], and [[pump inefficiency|param:eta_bep]]. Because [[$\\beta T < 1$|hud:density]] for subcritical liquids, adiabatic pressure drops **warm** liquids — by $(1-\\beta T)\\Delta P/(\\rho c_p)$, about $30\\%$ less for organic solvents than naive $\\Delta P/(\\rho c_p)$.',
    citation: '**[S&L]** Ch. 10 & Ex. 14.1 · **[EXT]** Liquid enthalpy identity',
    docSlug: 'fundamentals/02-conservation-and-second-law',
    anchor: '24-steady-flow-first-law-and-liquid-enthalpy-identity',
    related: ['pill:temperature', 'param:heat_transfer_mode', 'hud:density', 'kpi:valve']
  },
  'kpi:head_loss': {
    id: 'kpi:head_loss',
    eyebrow: 'Pipe Flow · Irreversible Dissipation',
    title: 'Irreversible Head Loss $h_L$ & Lost Work',
    equation: 'h_L = \\int_0^L \\frac{f v^2}{2gD}\\,dx + \\sum K_i\\frac{v_i^2}{2g}, \\qquad \\dot{W}_{\\text{diss}} = \\dot{m} g h_L',
    summary:
      'Total mechanical head irreversibly lost to heat across [[pipe friction|hud:friction_factor]], [[fittings|kpi:fittings]], [[valve|kpi:valve]], and [[exit jet mixing|param:exit]] — unaffected by [[elevation $\\Delta z$|param:elevation_m]]. Links directly to Seider et al. Second-Law lost work ($d(L\\dot{W})/dx = (T_0/T)\\,\\dot{m}g\\,dh_L/dx$).',
    citation: '**[T&S]** Ch. 20.4 & 20.7.2 · **[S&L]** Ch. 10.8',
    docSlug: 'fundamentals/02-conservation-and-second-law',
    anchor: '5-dissipation-second-law-analysis-and-lost-work-s-and-l-ch-10',
    related: ['kpi:total_dp', 'pill:head_loss', 'pill:energy_grade', 'hud:friction_factor']
  },
  'kpi:pump': {
    id: 'kpi:pump',
    eyebrow: 'Pipe Flow · Pump Duty',
    title: 'Pump Head $H$, Efficiency $\\eta$ & Brake Power $P_B$',
    equation: 'P_{\\text{hyd}} = \\rho g Q H, \\qquad P_B = \\frac{\\rho g Q H}{\\eta}',
    summary:
      'Live head $H(Q)$ lifted onto [[HGL and EGL|pill:energy_grade]], [[hydraulic efficiency $\\eta(Q)$|param:eta_bep]], and required shaft brake power $P_B$ at the [[operating flow|param:drive_mode]]. Motor electrical draw is $P_B / \\eta_M$; inefficiency $(1/\\eta - 1)$ heats the discharged fluid.',
    citation: '**[T&S]** Eqs. (20.18)–(20.19) · **[S&L]** Eq. (14.1) & (16.16)',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '4-hydraulic-power-brake-power-and-pump-heating',
    related: ['chart:pump-system-npsh', 'param:eta_bep', 'kpi:npsh', 'param:drive_mode']
  },
  'kpi:npsh': {
    id: 'kpi:npsh',
    eyebrow: 'Pipe Flow · Cavitation Safety',
    title: 'Net Positive Suction Head Available ($NPSH_a$)',
    equation: 'NPSH_a = \\frac{P_1 - P_v(T)}{\\rho g} + z_1 - h_{fs} > NPSH_r',
    summary:
      'Suction stagnation head above [[saturation vapor pressure $P_v(T)$|param:temp_c]] at the pump inlet. Eroded by higher fluid temperature, [[uphill suction lift|param:pump_position_pct]], and suction [[friction|hud:friction_factor]]/[[fittings|kpi:fittings]]. Whenever $NPSH_a$ falls below [[$NPSH_r(Q)$|param:npshr_m]], [[impeller cavitation|warning:pump-cavitation]] pits the vanes and collapses pump head.',
    citation: '**[T&S]** Eq. (20.21) & Ch. 20.7.4 · **[S&L]** Ch. 14.1 & 16.5',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '5-net-positive-suction-head-npsh-and-cavitation',
    presetId: 'pipe_npsh',
    related: ['param:npshr_m', 'param:pump_position_pct', 'warning:pump-cavitation', 'param:temp_c']
  },

  // ── Bulk & Transport Bar (`hud:...`) ───────────────────────────────────────
  'hud:velocity': {
    id: 'hud:velocity',
    eyebrow: 'Pipe Flow · Continuity',
    title: 'Mean Velocity $v(x)$',
    equation: 'v(x) = \\frac{\\dot{m}}{\\rho(T(x))\\,A}',
    summary:
      'Area-averaged bulk velocity along the bore. Because steady mass flow $\\dot{m}$ is invariant, $v(x)$ shifts slightly from inlet to outlet only when [[heating or cooling|pill:temperature]] changes local [[liquid density $\\rho(T)$|hud:density]] by more than $0.5\\%$.',
    citation: '**[T&S]** Ch. 20.4.1 · **[S&L]** Ch. 12.3',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '1-mean-velocity-and-volumetric-mass-flow-rate',
    related: ['param:velocity', 'hud:density', 'hud:reynolds', 'warning:velocity-band']
  },
  'hud:reynolds': {
    id: 'hud:reynolds',
    eyebrow: 'Pipe Flow · Hydrodynamics',
    title: 'Reynolds Number $\\mathrm{Re}$',
    equation: '\\mathrm{Re} = \\frac{\\rho v D}{\\mu} = \\frac{4\\,\\dot{m}}{\\pi D\\,\\mu(T)}',
    summary:
      'Ratio of inertial to viscous forces governing [[flow regime|kpi:reynolds]], [[radial velocity profile|hud:entrance_length]], [[entrance length|hud:entrance_length]], and [[Darcy friction factor|hud:friction_factor]]. Displays `inlet → outlet` whenever non-isothermal [[viscosity $\\mu(T)$|hud:viscosity]] changes along the conduit.',
    citation: '**[T&S]** Eq. (20.2) · **[S&L]** Ch. 12.3 & 15.3',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '2-the-reynolds-number-re',
    related: ['kpi:reynolds', 'hud:viscosity', 'hud:friction_factor', 'chart:moody-diagram']
  },
  'hud:friction_factor': {
    id: 'hud:friction_factor',
    eyebrow: 'Pipe Flow · Moody Factor',
    title: 'Darcy–Weisbach Friction Factor $f$',
    equation: 'f = f_D = \\frac{8\\tau_w}{\\rho v^2} = 4\\,C_f = 8\\,f_{\\text{T\\&S}}',
    summary:
      'Dimensionless wall drag factor entering $\\Delta P_f = f(L/D)(\\rho v^2/2)$: exact $64/\\mathrm{Re}$ in laminar flow, or [[Colebrook / Swamee–Jain / Churchill|param:friction_model]] in turbulent flow depending on [[$\\mathrm{Re}$|hud:reynolds]] and [[$\\varepsilon/D$|param:material]]. Watch the [[factor-of-8 conversion|header:nomenclature]] when comparing against Towler Fig. 20.5!',
    citation: '**[T&S]** Eq. (20.1) & Fig. 20.5 · **[S&L]** Eq. (12.18)',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '1-the-darcy-weisbach-equation-and-friction-factor-conventions',
    related: ['header:nomenclature', 'param:friction_model', 'chart:moody-diagram', 'param:material']
  },
  'hud:density': {
    id: 'hud:density',
    eyebrow: 'Fundamentals · Volumetric Property',
    title: 'Liquid Mass Density $\\rho(T)$ & Expansivity $\\beta$',
    equation: '\\rho_{\\text{molar}}(T) = \\frac{A}{B^{1 + (1 - T/C)^D}}, \\qquad \\beta = -\\frac{1}{\\rho}\\left(\\frac{\\partial\\rho}{\\partial T}\\right)_P',
    summary:
      'Evaluated locally via DIPPR 105 (Rackett) for organic liquids and DIPPR 106 for water. Sets inertia ($\\frac{1}{2}\\rho v^2$), [[hydrostatic elevation pressure|param:elevation_m]] ($\\rho g\\Delta z$), and via its temperature slope gives **thermal expansivity $\\beta$**, controlling [[liquid Joule–Thomson throttling|kpi:thermal_trend]] and [[pump compression heating|param:eta_bep]].',
    citation: '**[S&L]** Table 7.14 · **[EXT]** DIPPR 105 / 106',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '36-dippr-105-rackett-liquid-molar-density-ext',
    related: ['header:dippr-core', 'kpi:thermal_trend', 'param:elevation_m', 'hud:velocity']
  },
  'hud:viscosity': {
    id: 'hud:viscosity',
    eyebrow: 'Fundamentals · Transport Property',
    title: 'Dynamic Shear Viscosity $\\mu(T)$',
    equation: '\\mu(T) = \\exp\\!\\left(A + \\frac{B}{T} + C\\ln T + D\\,T^E\\right)',
    summary:
      'Liquid shear viscosity from DIPPR 101 ($1\\text{ cP} = 10^{-3}\\text{ Pa}\\cdot\\text{s}$). Decreases steeply with [[temperature|pill:temperature]] via molecular activation energy (e.g., ethylene glycol drops $7\\times$ from $20\\,^\\circ\\text{C}$ to $80\\,^\\circ\\text{C}$), directly driving local [[$\\mathrm{Re}(x)$|hud:reynolds]] and [[laminar pressure drop|kpi:reynolds]].',
    citation: '**[S&L]** Table 7.14 · **[T&S]** Ch. 4.4 · **[EXT]** DIPPR 101',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '34-dippr-101-vapor-pressure-and-liquid-viscosity-ext',
    related: ['hud:reynolds', 'pill:temperature', 'param:fluid', 'hud:friction_factor']
  },
  'hud:entrance_length': {
    id: 'hud:entrance_length',
    eyebrow: 'Pipe Flow · Boundary Layer',
    title: 'Hydrodynamic Entrance Length $L_e$ & Profile',
    equation: 'L_e = \\begin{cases} 0.05\\,\\mathrm{Re}\\,D & \\text{Laminar} \\\\ 4.4\\,\\mathrm{Re}^{1/6}D & \\text{Turbulent} \\end{cases}',
    summary:
      'Axial distance needed for growing wall boundary layers to merge into a fully developed [[radial velocity profile|canvas:flow-physics]]: sharp Hagen–Poiseuille parabola ($u_{\\max} = 2\\bar{v}$) in [[laminar flow|kpi:reynolds]] or fuller $1/n$ power law ($n \\approx 1/\\sqrt{f}$) in turbulent flow. Long laminar entry regions trigger a [[developing-flow diagnostic|warning:entrance-length]].',
    citation: '**[S&L]** Eq. (15.8) & Ch. 24.1 (p. 649) · **[EXT]** White / Nikuradse',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '5-hydrodynamic-entrance-length-le',
    presetId: 'pipe_laminar',
    related: ['canvas:flow-physics', 'warning:entrance-length', 'kpi:reynolds', 'param:entrance']
  },

  // ── Charts & 2D Canvas ─────────────────────────────────────────────────────
  'chart:spatial-profile': {
    id: 'chart:spatial-profile',
    eyebrow: 'Pipe Flow · 1D Spatial Profile',
    title: '1D Axial Profile & RK4 Integration',
    equation: '\\mathbf{y}(x) = [P(x),\\; T(x),\\; h_L(x),\\; \\Delta P_f(x)]^T',
    summary:
      'Plots the active [[plotted variable|pill:header]] across 201 stations integrated by 4th-order Runge–Kutta with exact algebraic point jumps at gold [[fitting ticks|kpi:fittings]], the dashed [[valve line|kpi:valve]] ($0.60\\,L$), and any [[pump station|param:pump_position_pct]]. Switch to [[HGL|pill:hydraulic_grade]] or [[EGL|pill:energy_grade]] to see mechanical energy jumps clearly.',
    citation: '**[EXT]** Classical RK4 · **[T&S]** Ch. 20.4 & 20.7.2',
    docSlug: 'pipe-flow/04-grade-lines-and-elevation',
    anchor: '3-reading-the-1d-spatial-chart-heatmap-and-hover-probe',
    related: ['pill:pressure', 'pill:hydraulic_grade', 'pill:energy_grade', 'pill:temperature']
  },
  'chart:pump-system-npsh': {
    id: 'chart:pump-system-npsh',
    eyebrow: 'Pipe Flow · Pump Characteristics',
    title: 'Pump Head, System Curve & NPSH vs. Capacity',
    equation: 'H_{\\text{sys}}(Q) = H_{\\text{static}} + \\left(f\\frac{L}{D} + \\Sigma K + a_{\\text{out}} - a_{\\text{in}}\\right)\\frac{v^2}{2g}',
    summary:
      'Overlays [[pump head $H(Q)$|param:h_shutoff_m]], [[system resistance $H_{\\text{sys}}(Q)$|param:p_delivery_kpa]], [[$NPSH_a(Q)$|kpi:npsh]], and [[$NPSH_r(Q)$|param:npshr_m]]. The intersection $(Q^*, H^*)$ is the steady [[operating point|param:drive_mode]]; closing the [[valve|param:valve_opening_pct]] steepens the amber system curve, while [[cavitation|warning:pump-cavitation]] begins wherever dashed green $NPSH_a$ crosses below rose $NPSH_r$.',
    citation: '**[T&S]** Figs. 20.15–20.17 & Ex. 20.8 · **[S&L]** Ch. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '3-system-resistance-curve-and-operating-point',
    presetId: 'pipe_pump_duty',
    related: ['param:drive_mode', 'kpi:pump', 'kpi:npsh', 'warning:pump-dead-head']
  },
  'chart:moody-diagram': {
    id: 'chart:moody-diagram',
    eyebrow: 'Pipe Flow · Moody Chart',
    title: 'Moody Diagram ($\\log f_D$ vs. $\\log \\mathrm{Re}$)',
    equation: 'f_{\\text{lam}} = \\frac{64}{\\mathrm{Re}}, \\qquad \\frac{1}{\\sqrt{f}} = -2\\log_{10}\\!\\left(\\frac{\\varepsilon/D}{3.7} + \\frac{2.51}{\\mathrm{Re}\\sqrt{f}}\\right)',
    summary:
      'Maps [[Darcy friction factor $f_D$|hud:friction_factor]] against [[$\\mathrm{Re}$|hud:reynolds]] and [[relative roughness $\\varepsilon/D$|param:material]]: laminar diagonal ($64/\\mathrm{Re}$), dashed [[transition bridge|warning:transition]] ($2300\\text{–}4000$), sloping smooth/transitionally rough region, and flat fully rough tails. The gold curve tracks your active pipe and [[selected correlation|param:friction_model]].',
    citation: '**[T&S]** Fig. 20.5 (note $f_D = 8 f_{\\text{T\\&S}}$) · **[EXT]** Moody (1944)',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '6-anatomy-of-visualchemes-moody-chart-diagram-chart-wrapper',
    presetId: 'pipe_towler_20_1',
    related: ['hud:friction_factor', 'param:friction_model', 'param:material', 'header:nomenclature']
  },
  'canvas:flow-physics': {
    id: 'canvas:flow-physics',
    eyebrow: 'Pipe Flow · 2D Visualization',
    title: 'Velocity Profile, Tracers, Dean Drift & Bubbles',
    equation: '\\frac{u(r)}{\\bar{v}} = 2\\left[1 - \\left(\\frac{r}{R}\\right)^2\\right] \\;\\text{(lam.)}, \\qquad I \\approx 0.16\\,\\mathrm{Re}^{-1/8}',
    summary:
      'Didactic 60 FPS visualization driven directly by the solved 1D fields: tracers advect along the solved [[laminar or turbulent radial profile|hud:entrance_length]], mix at turbulence intensity $I$, drift outward through curved [[elbows|param:n_elbow_90]] (Dean secondary vortices), shed wakes past [[fittings & valves|kpi:fittings]], and spawn growing [[flashing|warning:flashing]] or collapsing [[cavitation|warning:pump-cavitation]] bubbles.',
    citation: '**[S&L]** Eq. (15.8) · **[EXT]** Dean flow & turbulence intensity',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '6-canvas-tracer-particle-physics-piperendererts',
    related: ['hud:entrance_length', 'param:n_elbow_90', 'warning:flashing', 'warning:pump-cavitation']
  },

  // ── Validity Diagnostics (`warning:...`) ───────────────────────────────────
  'warning:freezing': {
    id: 'warning:freezing',
    eyebrow: 'Model Validity · Phase Limit',
    title: 'Freezing / Solidification Alert ($T < T_f$)',
    equation: 'T(x) < T_f',
    summary:
      'Local [[fluid temperature|pill:temperature]] drops below the pure-component melting point $T_f$ from the [[DIPPR database|param:fluid]] (e.g., Benzene $5.5\\,^\\circ\\text{C}$) due to cold inlet or [[ambient heat loss|param:ambient_temp_c]]. Solidification plugs the pipe, invalidating single-phase liquid flow.',
    citation: '**[T&S]** Ch. 4.4.6 · DIPPR $T_f$',
    docSlug: 'pipe-flow/06-validity-phase-change-and-presets',
    anchor: '21-model-invalid-alerts-hard-physical-failures',
    related: ['param:fluid', 'param:ambient_temp_c', 'param:heat_transfer_mode']
  },
  'warning:boiling': {
    id: 'warning:boiling',
    eyebrow: 'Model Validity · Phase Limit',
    title: 'Inlet Boiling Alert ($P_{\\text{in}} \\le P^{\\text{sat}}$)',
    equation: 'P_{\\text{in}} \\le P^{\\text{sat}}(T_{\\text{in}})',
    summary:
      '[[Inlet absolute pressure|param:p_inlet_kpa]] is at or below saturation vapor pressure $P^{\\text{sat}}(T_{\\text{in}})$ for the chosen [[fluid and temperature|param:temp_c]], meaning the feed enters as vapor or a two-phase mixture rather than a subcooled liquid.',
    citation: '**[T&S]** Ch. 20.4.1 (p. 1216)',
    docSlug: 'pipe-flow/06-validity-phase-change-and-presets',
    anchor: '21-model-invalid-alerts-hard-physical-failures',
    related: ['param:p_inlet_kpa', 'param:temp_c', 'warning:flashing']
  },
  'warning:flashing': {
    id: 'warning:flashing',
    eyebrow: 'Model Validity · Phase Change',
    title: 'In-Line / Post-Valve Flashing ($P \\le P^{\\text{sat}}$)',
    equation: 'P(x) \\le P^{\\text{sat}}(T(x))',
    summary:
      '[[Static pressure|pill:pressure]] falls permanently below $P^{\\text{sat}}(T)$ — typically right downstream of a [[throttled valve|param:valve_opening_pct]]. Unlike transient [[cavitation|warning:valve-cavitation]], vapor bubbles survive and grow to the outlet, requiring two-phase Lockhart–Martinelli modeling past the flash point.',
    citation: '**[S&L]** Ex. 10.3 (p. 301) · **[T&S]** Ch. 20.4.1 & 20.11',
    docSlug: 'pipe-flow/06-validity-phase-change-and-presets',
    anchor: '21-model-invalid-alerts-hard-physical-failures',
    presetId: 'pipe_flashing',
    related: ['warning:valve-cavitation', 'param:valve_opening_pct', 'param:temp_c', 'param:p_inlet_kpa']
  },
  'warning:valve-cavitation': {
    id: 'warning:valve-cavitation',
    eyebrow: 'Model Validity · Valve Trim Risk',
    title: 'Valve Vena-Contracta Cavitation Risk',
    equation: 'P_{\\text{out}} - P^{\\text{sat}} < \\Delta P_{\\text{valve}}',
    summary:
      'Even when downstream pressure remains above $P^{\\text{sat}}$ (no permanent [[flashing|warning:flashing]]), high-speed flow inside the [[valve|kpi:valve]] tightest contraction ([[vena contracta|param:entrance]]) dips below $P^{\\text{sat}}$; bubbles nucleate and violently implode as pressure partially recovers, eroding valve trim.',
    citation: '**[T&S]** Ch. 20.11 (p. 1258) · **[EXT]** Vena-contracta recovery',
    docSlug: 'pipe-flow/06-validity-phase-change-and-presets',
    anchor: '22-caution-warnings-engineering-risk-or-model-strain',
    presetId: 'pipe_throttled',
    related: ['warning:flashing', 'kpi:valve', 'param:valve_opening_pct']
  },
  'warning:pump-cavitation': {
    id: 'warning:pump-cavitation',
    eyebrow: 'Model Validity · Pump Cavitation',
    title: 'Impeller Cavitation ($NPSH_a < NPSH_r$)',
    equation: 'NPSH_a - NPSH_r < 0',
    summary:
      'Local pressure at the impeller eye drops to $P^{\\text{sat}}(T)$ because [[$NPSH_a$|kpi:npsh]] falls below [[$NPSH_r(Q)$|param:npshr_m]]. Vapor bubbles form and collapse violently inside higher-pressure vane passages, pitting metal and collapsing head. Fix by raising [[$P_1$|param:p_inlet_kpa]], cooling [[$T$|param:temp_c]], lowering [[pump elevation|param:pump_position_pct]], or enlarging suction [[$D$|param:diameter_mm]].',
    citation: '**[T&S]** Ch. 20.7.4 & Eq. (20.21) · **[S&L]** Ch. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '53-cavitation-criterion-safety-margin-and-visual-status',
    presetId: 'pipe_npsh',
    related: ['kpi:npsh', 'param:npshr_m', 'param:pump_position_pct', 'warning:flashing']
  },
  'warning:npsh-tight': {
    id: 'warning:npsh-tight',
    eyebrow: 'Model Validity · Suction Margin',
    title: 'Tight NPSH Safety Margin',
    equation: '0 \\le NPSH_a - NPSH_r < 0.5\\text{ m}',
    summary:
      '[[$NPSH_a$|kpi:npsh]] sits dangerously close to [[$NPSH_r$|param:npshr_m]]: minor temperature spikes or flow surges will push the pump into [[cavitation|warning:pump-cavitation]]. Plant standards target $\\ge 0.5\\text{ m}$ margin for cold liquids and $\\ge 1.5\\text{ m}$ near the boiling point.',
    citation: '**[T&S]** Ch. 20.7.4 (p. 1236) · **[S&L]** Ch. 16.5',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '53-cavitation-criterion-safety-margin-and-visual-status',
    related: ['kpi:npsh', 'warning:pump-cavitation', 'param:pump_position_pct']
  },
  'warning:pump-dead-head': {
    id: 'warning:pump-dead-head',
    eyebrow: 'Model Validity · Pump Failure',
    title: 'Dead-Head Condition ($H_{\\text{shutoff}} \\le H_{\\text{static}}$)',
    equation: 'H_{\\text{shutoff}} \\le \\Delta z + \\frac{P_{\\text{delivery}} - P_{\\text{in}}}{\\rho g}',
    summary:
      'Even at zero flow, the pump [[shutoff head|param:h_shutoff_m]] cannot overcome [[elevation|param:elevation_m]] plus [[delivery pressure|param:p_delivery_kpa]], so the [[pump and system curves|chart:pump-system-npsh]] never intersect ($Q = 0$). In a real plant, churning trapped liquid rapidly overheats and damages seals.',
    citation: '**[T&S]** Ch. 20.7.5 · **[S&L]** Ch. 14.1',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '32-finding-the-operating-point-solveoperatingpoint',
    presetId: 'pipe_dead_head',
    related: ['param:h_shutoff_m', 'param:p_delivery_kpa', 'chart:pump-system-npsh']
  },
  'warning:pump-runout': {
    id: 'warning:pump-runout',
    eyebrow: 'Model Validity · Off-Design Pump',
    title: 'Pump Runout / Off-Curve Efficiency',
    equation: 'H_{\\text{pump}}(Q_{\\max}) > H_{\\text{sys}}(Q_{\\max})',
    summary:
      '[[System resistance|chart:pump-system-npsh]] is lower than the pump curve right endpoint [[$Q_{\\max}$|param:q_max_m3h]], or flow exceeds $2\\,Q_{\\text{BEP}}$ where the [[efficiency parabola|param:q_bep_m3h]] falls to zero — risking motor overload and [[cavitation|warning:pump-cavitation]].',
    citation: '**[T&S]** Ch. 20.7.5 · **[S&L]** Fig. 14.2',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '32-finding-the-operating-point-solveoperatingpoint',
    related: ['param:q_max_m3h', 'param:q_bep_m3h', 'chart:pump-system-npsh']
  },
  'warning:velocity-band': {
    id: 'warning:velocity-band',
    eyebrow: 'Pipe Flow · Design Heuristics',
    title: 'Liquid Suction & Discharge Velocity Bands',
    equation: 'v_{\\text{suction}} \\in [0.5,\\; 1.5]\\text{ m/s}, \\qquad v_{\\text{discharge}} \\in [1.5,\\; 3.0]\\text{ m/s}',
    summary:
      'Industrial sizing bands balancing erosion, excessive [[friction loss|hud:friction_factor]], and suction [[$NPSH_a$|kpi:npsh]] consumption (too fast) against high [[pipe diameter capital cost|param:diameter_mm]] and solids settling (too slow). Real plants often size the suction line one nominal pipe size larger than discharge.',
    citation: '**[T&S]** Section 20.10 (p. 1248) · **[S&L]** Heuristic 38',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '6-design-velocity-guidelines-and-economic-pipe-sizing',
    related: ['param:diameter_mm', 'param:velocity', 'kpi:npsh']
  },
  'warning:transition': {
    id: 'warning:transition',
    eyebrow: 'Model Validity · Critical Zone',
    title: 'Transitional Flow Zone ($2300 \\le \\mathrm{Re} < 4000$)',
    equation: '\\ln f = \\ln f_{\\text{lam}} + s\\,(\\ln f_{\\text{turb}} - \\ln f_{\\text{lam}})',
    summary:
      'Intermittent alternating laminar puffs and turbulent slugs make the [[Darcy friction factor|hud:friction_factor]] physically unpredictable (drawn dashed on the [[Moody chart|chart:moody-diagram]] for Colebrook & Swamee–Jain). Process engineers size [[diameter $D$|param:diameter_mm]] to stay cleanly below $2300$ or above $4000$.',
    citation: '**[T&S]** Fig. 20.5 & Ch. 19.8 · **[S&L]** Ch. 15.3',
    docSlug: 'pipe-flow/02-friction-and-moody-diagram',
    anchor: '4-transition-zone-bridging-2300-le-re-4000',
    related: ['kpi:reynolds', 'chart:moody-diagram', 'param:friction_model']
  },
  'warning:entrance-length': {
    id: 'warning:entrance-length',
    eyebrow: 'Model Validity · Developing Flow',
    title: 'Long Laminar Entrance Region ($L_e / L$)',
    equation: 'L_e \\approx 0.05\\,\\mathrm{Re}\\,D',
    summary:
      'Inside the [[hydrodynamic entrance length|hud:entrance_length]], thinner wall boundary layers produce higher shear stress and core acceleration than fully developed [[Hagen–Poiseuille flow|kpi:reynolds]] ($f = 64/\\mathrm{Re}$), so true pressure drop exceeds the fully developed model used here.',
    citation: '**[S&L]** Ch. 24.1 (p. 649)',
    docSlug: 'pipe-flow/01-flow-regimes-and-velocity-profiles',
    anchor: '5-hydrodynamic-entrance-length-le',
    related: ['hud:entrance_length', 'kpi:reynolds', 'param:length_m']
  },
  'warning:elevation-clip': {
    id: 'warning:elevation-clip',
    eyebrow: 'Pipe Flow · Geometry',
    title: 'Elevation Geometric Limit ($|\\Delta z| \\le L$)',
    equation: '|\\sin\\theta| = \\left|\\frac{\\Delta z}{L}\\right| \\le 1',
    summary:
      'A conduit of total [[length $L$|param:length_m]] cannot rise or descend vertically more than $L$; any requested [[elevation rise|param:elevation_m]] exceeding $\\pm L$ is clamped to vertical flow ($|\\sin\\theta| = 1$).',
    citation: '**[EXT]** Conduit geometry',
    docSlug: 'pipe-flow/06-validity-phase-change-and-presets',
    anchor: '23-note-advisories-informational-context',
    related: ['param:elevation_m', 'param:length_m']
  },
  'warning:property-range': {
    id: 'warning:property-range',
    eyebrow: 'Model Validity · Thermophysical Data',
    title: 'DIPPR Correlation Extrapolation Window',
    equation: 'T \\notin [T_{\\min},\\; T_{\\max}]',
    summary:
      'Local [[temperature|pill:temperature]] lies outside the experimental regression window $[T_{\\min}, T_{\\max}]$ stored in the [[DIPPR database|header:dippr-core]]. Rather than silently extrapolating, Visualcheme flags when property accuracy is no longer guaranteed.',
    citation: '**[T&S]** Ch. 4.4.6 · **[S&L]** Table 7.14',
    docSlug: 'fundamentals/01-thermophysical-properties',
    anchor: '5-key-assumptions-and-extrapolation-diagnostics',
    related: ['header:dippr-core', 'param:temp_c', 'param:fluid']
  },
  'warning:pump-mode': {
    id: 'warning:pump-mode',
    eyebrow: 'Pipe Flow · Drive Mode',
    title: 'Pump–System Balance vs. Imposed Flow',
    equation: 'H_{\\text{pump}}(Q^*) = H_{\\text{sys}}(Q^*)',
    summary:
      'Clarifies whether flow is solved automatically at the [[pump–system intersection|param:drive_mode]] (matching [[$P_{\\text{delivery}}$|param:p_delivery_kpa]]) or forced by the [[velocity slider|param:velocity]] so you can inspect off-balance markers on the [[pump chart|chart:pump-system-npsh]].',
    citation: '**[T&S]** Ch. 20.7.5 & Ex. 20.8',
    docSlug: 'pipe-flow/05-centrifugal-pumps-and-npsh',
    anchor: '33-drive-modes-and-the-pump-chart-pump-chart-wrapper',
    related: ['param:drive_mode', 'chart:pump-system-npsh', 'param:p_delivery_kpa']
  }
};

/**
 * Look up a concept preview by ID, falling back automatically to YAML `ui_elements`
 * indexing in `TheoryRepository` so future unit docs work automatically.
 */
export function getTheoryConcept(conceptId: string): TheoryConcept | undefined {
  const curated = THEORY_CONCEPTS[conceptId];
  if (curated) return curated;

  const fallbackDoc = TheoryRepository.findByUiElement(conceptId);
  if (!fallbackDoc) return undefined;

  return {
    id: conceptId,
    eyebrow: fallbackDoc.sectionLabel,
    title: fallbackDoc.title,
    equation: fallbackDoc.leadEquation,
    summary: fallbackDoc.excerpt || fallbackDoc.title,
    citation: fallbackDoc.frontmatter.references[0] ?? '',
    docSlug: fallbackDoc.slug
  };
}

/**
 * Find the best matching curated concept for a `(docSlug, anchor)` cross-link target,
 * enabling cross-links inside theory pages to inherit rich curated equations & connected concepts.
 */
export function findConceptByTarget(docSlug: string, anchor: string): TheoryConcept | undefined {
  // Prefer specific UI concepts (pill/kpi/hud/chart/param) over broad category headers
  let fallback: TheoryConcept | undefined;
  for (const concept of Object.values(THEORY_CONCEPTS)) {
    if (concept.docSlug === docSlug && concept.anchor === anchor) {
      if (!concept.id.startsWith('cat:')) return concept;
      if (!fallback) fallback = concept;
    }
  }
  return fallback;
}

/**
 * Return curated concepts from OTHER pages that are connected to the given document,
 * used to power the "Connected Concepts" discovery block in the Theory Reader right rail.
 */
export function getConnectedConceptsForDoc(docSlug: string, limit = 8): TheoryConcept[] {
  const seen = new Set<string>();
  const connected: TheoryConcept[] = [];

  for (const concept of Object.values(THEORY_CONCEPTS)) {
    if (concept.docSlug !== docSlug) continue;
    for (const relId of concept.related ?? []) {
      const rel = THEORY_CONCEPTS[relId];
      if (!rel || rel.docSlug === docSlug) continue;
      const key = `${rel.docSlug}#${rel.anchor ?? ''}`;
      if (seen.has(key)) continue;
      seen.add(key);
      connected.push(rel);
      if (connected.length >= limit) return connected;
    }
  }

  return connected;
}

/**
 * Build a hash route `#/theory/<slug>[#<anchor>]` for a concept ID.
 */
export function conceptHref(conceptId: string): string {
  const c = getTheoryConcept(conceptId);
  if (!c) return '#/theory';
  return c.anchor ? `#/theory/${c.docSlug}#${c.anchor}` : `#/theory/${c.docSlug}`;
}

/**
 * Classify a dynamic `SimulationWarning.message` into its exact theory concept ID.
 */
export function resolveWarningConceptId(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('freezing')) return 'warning:freezing';
  if (m.includes('would boil')) return 'warning:boiling';
  if (m.includes('would flash')) return 'warning:flashing';
  if (m.includes('valve cavitation')) return 'warning:valve-cavitation';
  if (m.includes('pump cavitates')) return 'warning:pump-cavitation';
  if (m.includes('npsh margin')) return 'warning:npsh-tight';
  if (m.includes('shutoff head')) return 'warning:pump-dead-head';
  if (m.includes('run out') || m.includes('past the efficiency curve') || m.includes('below the peak')) {
    return 'warning:pump-runout';
  }
  if (m.includes('suction band') || m.includes('discharge band')) return 'warning:velocity-band';
  if (m.includes('transitional flow')) return 'warning:transition';
  if (m.includes('entrance length')) return 'warning:entrance-length';
  if (m.includes('elevation rise limited')) return 'warning:elevation-clip';
  if (m.includes('pump–system intersection') || m.includes('imposed flow')) return 'warning:pump-mode';
  return 'warning:property-range';
}

/** Human-readable preset labels shared between simulator and theory pages. */
export const PRESET_LABELS: Record<string, string> = {
  pipe_default: 'Turbulent Water (Re ≈ 83,000)',
  pipe_laminar: 'Laminar Glycol (Re ≈ 330)',
  pipe_throttled: 'Severe Valve Throttling (85% Shut)',
  pipe_cast_iron: 'High-Roughness Cast Iron Pipe',
  pipe_towler_20_1: 'Towler Example 20.1 (25 mm, 120 m)',
  pipe_uphill: 'Uphill Line: Pressure Drop ≠ Head Loss',
  pipe_flashing: 'Hot Acetone Throttled: Flashing',
  pipe_fittings: 'Fittings: elbows, tees, entrance and exit',
  pipe_pump_duty: 'Centrifugal pump operating point',
  pipe_npsh: 'Suction line with a thin NPSH margin',
  pipe_dead_head: 'Pump cannot meet the static head'
};
