---
id: pipe-flow-regimes-velocity-profiles
title: Flow Regimes, Reynolds Number, Velocity Profiles & Particle Hydrodynamics
unit: pipe_flow
ui_elements:
  - param:velocity
  - param:diameter_mm
  - pill:reynolds
  - kpi:reynolds
  - hud:velocity
  - hud:reynolds
  - hud:entrance_length
  - canvas:velocity-profile-overlay
  - canvas:tracer-particles
  - canvas:overlay-regime
  - warnings:transitional-flow
  - warnings:laminar-entrance-length
code_files:
  - src/core/thermo/friction.ts
  - src/core/units/pipe/pipe_unit.ts
  - src/ui/components/fluid_state_bar.ts
  - src/ui/renderers/pipe_renderer.ts
references:
  - "[T&S] Ch. 20.4.1 Eq. (20.2) & Fig. 20.5, pp. 1214–1215; Ch. 19.8, pp. 1080–1082"
  - "[S&L] Ch. 12.3, p. 377; Ch. 15.3 Eq. (15.8), p. 407; Ch. 24.1, p. 649"
  - "[EXT] Turbulent 1/n power law (Nikuradse / Nunner n ≈ 1/√f); turbulent entrance length (White); turbulence intensity I ≈ 0.16 Re^(-1/8); Dean secondary flow"
---

# Flow Regimes, Reynolds Number, Velocity Profiles & Particle Hydrodynamics

## 1. Mean Velocity & Volumetric / Mass Flow Rate

In a full circular pipe of internal diameter $D$ and cross-sectional area $A = \pi D^2 / 4$, the **mean (bulk) velocity** $v$ (written $u$ in **[T&S]** and $V$ or $u_{\text{mean}}$ in **[S&L]**; see [Master Nomenclature](../nomenclature.md#2-complete-symbol-table)) is the area-averaged axial velocity — the uniform speed that carries the same volumetric flow $Q$ as the true radial velocity distribution $u(r)$:

$$v = \frac{Q}{A} = \frac{\dot{m}}{\rho A} = \frac{4\,\dot{m}}{\pi \rho D^2}$$

In Visualcheme (`pipe_unit.ts`):
- **Imposed-velocity mode**: the user sets $v_{\text{in}}$ via slider, which fixes the constant mass flow rate $\dot{m} = \rho(T_{\text{in}})\,v_{\text{in}}\,A$ via [steady continuity](../fundamentals/02-conservation-and-second-law.md#21-conservation-of-mass-continuity).
- **[Pump operating-point mode](05-centrifugal-pumps-and-npsh.md#32-finding-the-operating-point-solveoperatingpoint)**: the intersection of the pump $H\text{–}Q$ and system curves determines $Q^*$, setting $v_{\text{in}} = Q^* / A$.
- Along the pipe, thermal expansion/contraction modifies local [liquid density $\rho(T(x))$](../fundamentals/01-thermophysical-properties.md#36-dippr-105-rackett-liquid-molar-density-ext), so $v(x) = \dot{m}/(\rho(T(x)) A)$ varies slightly with temperature. The Bulk HUD (`fluid_state_bar.ts`) automatically switches from a single value to `inlet → outlet` whenever any property changes by more than $0.5\%$.
- For plant design bounds on liquid velocity ($0.5\text{–}1.5\text{ m/s}$ suction, $1.5\text{–}3.0\text{ m/s}$ discharge), see [Design Velocity Guidelines & Economic Pipe Sizing](05-centrifugal-pumps-and-npsh.md#6-design-velocity-guidelines-and-economic-pipe-sizing).

---

## 2. The Reynolds Number ($\mathrm{Re}$)

The dimensionless **Reynolds number** measures the ratio of **inertial forces** (momentum transport tending to amplify velocity fluctuations into eddies, scaling with $\rho v^2 / D$) to **viscous forces** (molecular shear tending to damp disturbances into smooth layers, scaling with $\mu v / D^2$):

$$\mathrm{Re} = \frac{\text{inertial force}}{\text{viscous force}} = \frac{\rho v D}{\mu} = \frac{v D}{\nu} = \frac{4\,\dot{m}}{\pi D \mu}$$

- **[T&S]** Eq. (20.2) (p. 1214): $\mathrm{Re} = (\rho \times u \times d_i)/\mu$; also written $4 m / (\pi \mu d)$ in Examples 20.10–20.11 (p. 1253).
- **[S&L]** Ch. 12.3 (p. 377): $N_{\text{Re}} = D_i G / \mu$ (using mass velocity $G = \dot{m}/A = \rho v$); Ch. 15.3 (p. 407): $\mathrm{Re} = \rho u_{\text{mean}} D / \mu$.
- **Why $\mathrm{Re}$ governs nearly everything in pipe flow**: It sets the flow regime below, controls the [Darcy friction factor $f$](02-friction-and-moody-diagram.md#1-the-darcy-weisbach-equation-and-friction-factor-conventions) on the [Moody chart](02-friction-and-moody-diagram.md#6-anatomy-of-visualchemes-moody-chart-diagram-chart-wrapper), determines the [radial velocity profile shape](#4-radial-velocity-profiles-ur-v), and scales the [hydrodynamic entrance length $L_e$](#5-hydrodynamic-entrance-length-le).
- **Temperature sensitivity**: Because $\dot{m}$ and $D$ are constant along a uniform conduit, $\mathrm{Re}(x) \propto 1/\mu(T(x))$. When a hot viscous liquid (e.g., ethylene glycol at $80\,^\circ\text{C}$) cools via [ambient wall heat loss](../fundamentals/02-conservation-and-second-law.md#3-wall-heat-transfer-model-heattransfermode-ambienttempc), [DIPPR 101 viscosity $\mu(T)$](../fundamentals/01-thermophysical-properties.md#34-dippr-101-vapor-pressure-and-liquid-viscosity-ext) rises steeply, driving $\mathrm{Re}(x)$ down along $x$ — which can even transition a pipe mid-length! Click the **`Re` Reynolds Number** or **`μ` Dynamic Viscosity** pill to watch this gradient directly.

---

## 3. Flow Regime Classification & Threshold Contrast

Visualcheme classifies every node via `classifyRegime(Re)` (`friction.ts`, lines 14–30):

| Regime | Visualcheme Range | Physical Character | Textbook Benchmarks & Contrast |
| :--- | :---: | :--- | :--- |
| **Laminar** | $\mathrm{Re} < 2300$ | Smooth, layered streamlines; viscous damping suppresses perturbations; [wall roughness $\varepsilon/D$](02-friction-and-moody-diagram.md#5-pipe-surface-roughness-epsilon-and-relative-roughness-epsilon-d) has **zero effect** on $f = 64/\mathrm{Re}$. | **[S&L]** Ch. 15.3 (p. 407) explicitly checks $\mathrm{Re} < 2300$. **[T&S]** Ch. 19 Eq. (19.19) (p. 1081) uses $\mathrm{Re} < 2100$, and Fig. 20.5 (p. 1215) ends the laminar line at $\mathrm{Re} \approx 2000\text{–}2100$. |
| **Transition** | $2300 \le \mathrm{Re} < 4000$ | Intermittent alternating puffs of laminar and turbulent flow; [friction factor is indeterminate](02-friction-and-moody-diagram.md#4-transition-zone-bridging-2300-le-re-4000) and sensitive to inlet vibrations or fittings. | **[T&S]** Fig. 20.5 labels $2000\text{–}4000$ the **"Critical zone"** and Ch. 19.8 (p. 1080) warns *"The transition region should be avoided in exchanger design."* Visualcheme raises a [Caution warning](06-validity-phase-change-and-presets.md#22-caution-warnings-engineering-risk-or-model-strain) across $[2300, 4000)$. |
| **Turbulent** | $\mathrm{Re} \ge 4000$ | Self-sustaining 3D chaotic eddies; strong radial momentum transport flattens the velocity profile; [relative roughness $\varepsilon/D$](02-friction-and-moody-diagram.md#5-pipe-surface-roughness-epsilon-and-relative-roughness-epsilon-d) governs high-$\mathrm{Re}$ resistance via [Colebrook–White](02-friction-and-moody-diagram.md#31-colebrook-white-1939-default-reference-implicit). | **[T&S]** Example 20.10 (p. 1253) checks $\mathrm{Re} > 4000$ for turbulent flow. **[S&L]** Ch. 12.3 (p. 377) notes Gnielinski extends down to $N_{\text{Re}} = 2300$, while Dittus–Boelter / Sieder–Tate require $N_{\text{Re}} > 10{,}000$ for fully turbulent heat transfer. |

> [!TIP]
> **Why Wall Roughness Disappears in Laminar Flow**: In laminar flow, viscous forces dominate right across the entire pipe diameter; fluid simply glides smoothly over microscopic roughness bumps without forming turbulent separation wakes. In turbulent flow, however, a thin viscous sublayer next to the wall shrinks as $\mathrm{Re}$ grows — once wall roughness elements $\varepsilon$ poke out above that sublayer, form drag on the roughness peaks dominates friction (see the [Moody chart rough limit](02-friction-and-moody-diagram.md#31-colebrook-white-1939-default-reference-implicit)).

---

## 4. Radial Velocity Profiles $u(r)/\bar{v}$

The golden curve drawn on the first straight pipe section on the canvas (`drawProfile` in `pipe_renderer.ts`) and the radial speed of every animated tracer particle come directly from `PipeUnit.radialProfile(Re, f)` (`pipe_unit.ts`, lines 1102–1115).

### 4.1 Laminar Regime: Exact Hagen–Poiseuille Parabola

Solving the steady, axisymmetric, fully developed Navier–Stokes momentum equation in cylindrical coordinates with no-slip boundary condition $u(R) = 0$ balances the axial pressure gradient against molecular shear $\tau(r) = -\mu\,du/dr$, yielding the exact parabolic velocity profile (**[S&L]** Eq. 15.8, p. 407) and [laminar friction law $f_D = 64/\mathrm{Re}$](02-friction-and-moody-diagram.md#2-laminar-friction-exact-hagen-poiseuille-solution):

$$\frac{u(r)}{\bar{v}} = 2 \left[1 - \left(\frac{r}{R}\right)^2\right]$$

- **Centerline maximum**: $u_{\max} = u(0) = 2\bar{v}$ (the fastest core fluid moves at **twice** the bulk mean velocity, while the wall layer is stationary — explaining why laminar chemical reactors experience severe residence-time dispersion compared to turbulent plug flow!).
- **Area-average check**: $\dfrac{1}{\pi R^2}\displaystyle\int_0^R 2\bar{v}\left(1 - \frac{r^2}{R^2}\right) 2\pi r\,dr = \bar{v}$.
- Shown in the Bulk HUD as `parabolic`. Try preset **Laminar Glycol ($\mathrm{Re} \approx 330$)** to see the tall, pointed parabola and parallel non-mixing streamlines!

### 4.2 Turbulent Regime: Empirical $1/n$ Power Law **[EXT]**

Intense turbulent eddy diffusivity transports high-momentum fluid from the core directly toward the pipe wall, creating a much fuller, blunter velocity profile with a very steep velocity gradient (and therefore high wall shear stress $\tau_w$) squeezed inside a thin viscous sublayer next to the wall:

$$\frac{u(r)}{u_{\max}} = \left(1 - \frac{|r|}{R}\right)^{1/n}$$

Integrating over the circular cross-section relates the mean velocity to the centerline maximum:

$$\frac{\bar{v}}{u_{\max}} = \frac{1}{\pi R^2}\int_0^R \left(1 - \frac{r}{R}\right)^{1/n} 2\pi r\,dr = \frac{2 n^2}{(n + 1)(2n + 1)}$$

Therefore:

$$\frac{u(r)}{\bar{v}} = \frac{(n + 1)(2n + 1)}{2 n^2}\left(1 - \frac{|r|}{R}\right)^{1/n}$$

Following Nunner's relation between power-law exponent and [Darcy friction factor $f$](02-friction-and-moody-diagram.md#1-the-darcy-weisbach-equation-and-friction-factor-conventions) **[EXT]**, Visualcheme sets:

$$n = \operatorname{clamp}\!\left(\frac{1}{\sqrt{f}},\; 4,\; 12\right)$$

- At $n = 6$ ($\mathrm{Re} \approx 10^4$, $f \approx 0.031$): $\bar{v}/u_{\max} = 0.791$, so $u_{\max}/\bar{v} = 1.26$.
- At $n = 7$ (classic $1/7$-th power law, $\mathrm{Re} \approx 10^5$, $f \approx 0.020$): $\bar{v}/u_{\max} = 49/60 = 0.817$, so $u_{\max}/\bar{v} = 1.22$.
- On the default water pipe ($\mathrm{Re} = 83{,}263$, $f = 0.02232$): $n = 6.69$, $u_{\max}/\bar{v} = 1.24$.
- As $\mathrm{Re}$ rises (and $f$ falls), $n$ rises toward $12$ and the profile becomes even flatter (`1/n power law` in the Bulk HUD).

### 4.3 Transition Regime Blending

For $2300 \le \mathrm{Re} < 4000$, Visualcheme linearly blends the laminar parabola and turbulent power law via intermittency weight $\gamma = (\mathrm{Re} - 2300) / (4000 - 2300) \in [0, 1]$:

$$\left.\frac{u(r)}{\bar{v}}\right|_{\text{trans}} = (1 - \gamma)\left.\frac{u(r)}{\bar{v}}\right|_{\text{lam}} + \gamma\left.\frac{u(r)}{\bar{v}}\right|_{\text{turb}}$$

---

## 5. Hydrodynamic Entrance Length ($L_e$)

When fluid enters a pipe from a [still vessel](03-minor-losses-fittings-and-valves.md#31-pipe-entrances-from-a-still-vessel-entrance) or header with a nearly uniform velocity profile, wall boundary layers grow inward from the wall until they merge at the centerline. Only downstream of this **hydrodynamic entrance length** $L_e$ (displayed in the Bulk HUD as `Entrance L_e`) does the velocity profile become invariant with axial coordinate $x$:

$$L_e = \begin{cases} 0.05\,\mathrm{Re}\,D & \text{Laminar } (\mathrm{Re} < 2300) \\[6pt] 4.4\,\mathrm{Re}^{1/6}\,D & \text{Turbulent } (\mathrm{Re} \ge 2300) \end{cases}$$

- **Laminar formula ($0.05\,\mathrm{Re}\,D$)**: Directly confirmed in **[S&L]** Ch. 24.1 (p. 649: *"Because the fully developed parabolic velocity profile for laminar flow is obtained by a fiber length, $L = 0.05 D_i N_{\text{Re}b}$"*). At $\mathrm{Re} = 2000$, $L_e = 100 D$ — for a $50\text{ mm}$ pipe that is $5\text{ m}$!
- **Turbulent formula ($4.4\,\mathrm{Re}^{1/6}\,D$)**: Standard classical fluid-mechanics correlation (White **[EXT]**); because turbulent eddies mix momentum rapidly across the bore, $L_e$ is much shorter ($\sim 25\text{–}40 D$; e.g., at $\mathrm{Re} = 83{,}263$ and $D = 50\text{ mm}$, $L_e = 1.45\text{ m}$).
- **Developing-flow validity diagnostic**: In the entrance region, thinner boundary layers produce higher wall shear stress (and fluid core acceleration) than fully developed flow, so true $\Delta P$ exceeds the fully developed [$f = 64/\mathrm{Re}$](02-friction-and-moody-diagram.md#2-laminar-friction-exact-hagen-poiseuille-solution) prediction. Visualcheme therefore raises a `Note` when laminar $L_e/L > 5\%$ and a [Caution warning](06-validity-phase-change-and-presets.md#22-caution-warnings-engineering-risk-or-model-strain) when $L_e/L > 25\%$ (`pipe_unit.ts`, lines 1186–1194).

---

## 6. Canvas Tracer Particle Physics (`pipe_renderer.ts`)

The animated white tracer streaks inside the pipe are a **didactic visualization** driven by the solved 1D fields — they do not feed back into $P(x)$ or $T(x)$, which remain exact solutions of the [1D conservation ODEs](../fundamentals/02-conservation-and-second-law.md#2-governing-continuous-differential-equations-straight-pipe). Four physical effects govern their motion:

1. **Advection & Time-Scale Compression**: Each particle advances along $x/L$ at speed proportional to $(v(x)/v_{\text{in}}) \cdot (u(r)/\bar{v}) \cdot (\text{valve throat speedup})$. Real transit time $\tau_{\text{real}} = L / v_{\text{in}}$ is mapped smoothly into a $3\text{–}16\text{ s}$ display window ($\tau_{\text{shown}} = \operatorname{clamp}(2.6\,\tau_{\text{real}}^{0.42}, 3, 16)$), with the exact playback multiplier (`transit 13.3 s, played ×1.7`) shown in the top-right corner of the canvas.
2. **Background Turbulent Eddy Diffusion**: Radial random-walk mixing scales with the standard pipe-core **turbulence intensity** correlation **[EXT]**:
   $$I \approx 0.16\,\mathrm{Re}^{-1/8}$$
   In laminar flow, background radial diffusivity is zero, so tracers remain strictly on parallel streamlines!
3. **Fitting & Valve Wake Turbulence**: Every [entrance, elbow, tee, valve](03-minor-losses-fittings-and-valves.md#2-line-fittings-catalog-fittingsts-piperoutets), and [pump](05-centrifugal-pumps-and-npsh.md#1-operating-principle-and-total-pump-head) injects localized cross-stream turbulence scaled by $\sqrt{K}$ that decays exponentially over a $4D$ downstream recovery length ($e^{-\Delta s / (4D)}$).
4. **Dean Secondary Flow in Bends**: Inside curved [elbows](03-minor-losses-fittings-and-valves.md#2-line-fittings-catalog-fittingsts-piperoutets) (where curvature $\kappa = 1/r_{\text{bend}} \ne 0$), centrifugal imbalance ($\rho u^2 / r_{\text{bend}}$) is strongest in the fast core ($u/\bar{v} > 0.9$), pushing core fluid toward the outer wall while slower near-wall fluid circulates back along the inner wall — forming counter-rotating **Dean vortices** **[EXT]** that explain why curved elbows dissipate $K = 0.45\text{–}0.80$ velocity heads!
5. **Phase-Change Bubbles**: When pressure falls below $P^{\text{sat}}(T)$ downstream of a valve ([flashing](06-validity-phase-change-and-presets.md#21-model-invalid-alerts-hard-physical-failures)), growing vapor bubbles stream to the outlet; when [$NPSH_a < NPSH_r$](05-centrifugal-pumps-and-npsh.md#53-cavitation-criterion-safety-margin-and-visual-status) at a pump impeller, collapsing cavitation bubbles animate at the suction eye.
