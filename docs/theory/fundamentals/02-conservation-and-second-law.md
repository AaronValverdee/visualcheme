---
id: fundamentals-conservation-and-second-law
title: Conservation Laws, Non-Isothermal Liquid Energy Balance & Second-Law Context
unit: shared
ui_elements:
  - pill:temperature
  - pill:pressure
  - pill:head_loss
  - param:heat_transfer_mode
  - param:ambient_temp_c
  - param:temp_c
  - kpi:thermal_trend
  - kpi:total_dp
  - kpi:head_loss
code_files:
  - src/core/units/pipe/pipe_unit.ts
  - tests/pipe_unit.test.ts
references:
  - "[T&S] Ch. 20.7.2 Eq. (20.16), p. 1232; Ch. 19.2–19.3, pp. 1048–1052"
  - "[S&L] Ch. 10.3–10.8 (Second-Law Analysis & Lost Work), Eqs. (10.1)–(10.32), pp. 289–301; Ch. 12.3 Eqs. (12.8)–(12.10), p. 375; Ch. 14.1, p. 400"
  - "[EXT] First Law for steady 1D liquid flow; thermodynamic identity dh = cp dT + (1 - βT)dP/ρ; classical RK4"
---

# Conservation Laws, Non-Isothermal Liquid Energy Balance & Second-Law Context

## 1. Why a Coupled Momentum + Thermal Balance?

Most introductory pipe-flow calculators assume **strictly isothermal, constant-property flow**. Visualcheme instead integrates the coupled **1D steady-state mass, momentum, and enthalpy balances** with temperature-dependent [DIPPR liquid properties](01-thermophysical-properties.md#2-the-local-liquid-state-vector) along $x \in [0, L]$ via [4th-order Runge–Kutta (RK4)](../pipe-flow/06-validity-phase-change-and-presets.md#32-classical-4th-order-runge-kutta-rk4-with-point-jumps) (`pipe_unit.ts`, lines 537–654). This reveals three real process-engineering phenomena invisible in isothermal black boxes:

1. **Ambient Heat Exchange ($U$, $T_{\text{amb}}$)**: A hot or cold line exchanges heat with the surroundings; for viscous liquids (e.g., hot ethylene glycol cooling in a bare pipe), [dynamic viscosity $\mu(T)$](01-thermophysical-properties.md#34-dippr-101-vapor-pressure-and-liquid-viscosity-ext) can more than double along the pipe, driving [$\mathrm{Re}(x)$](../pipe-flow/01-flow-regimes-and-velocity-profiles.md#2-the-reynolds-number-re) down and shifting the [Darcy friction factor $f(x)$](../pipe-flow/02-friction-and-moody-diagram.md#1-the-darcy-weisbach-equation-and-friction-factor-conventions) continuously!
2. **Viscous Heating & Liquid Joule–Thomson Throttling**: Even in a perfectly adiabatic pipe ($U = 0$), irreversible friction and [valve throttling](../pipe-flow/03-minor-losses-fittings-and-valves.md#4-industrial-valves-and-partial-opening-throttling-valvetype-valveopeningpct) raise the liquid temperature — but by $(1 - \beta T)\,\Delta P / (\rho c_p)$, **not** simply $\Delta P / (\rho c_p)$, due to [isobaric thermal expansivity $\beta$](01-thermophysical-properties.md#38-isobaric-thermal-expansivity-beta).
3. **Pump Efficiency Heating**: Shaft inefficiency $(1/\eta - 1)$ plus reversible liquid compression $(\beta T)$ heat the pumped fluid across a [centrifugal pump](../pipe-flow/05-centrifugal-pumps-and-npsh.md#4-hydraulic-power-brake-power-and-pump-heating), reproducing the exact behavior described for commercial simulators in **[S&L]** Ch. 14.1 (p. 400, Example 14.1).

---

## 2. Governing Continuous Differential Equations (Straight Pipe)

Consider a differential slice $dx$ of a circular conduit of constant internal diameter $D$, cross-sectional area $A = \pi D^2/4$, inclined at angle $\theta$ ($\sin\theta = \Delta z / L$) with no shaft work inside the straight run.

### 2.1 Conservation of Mass (Continuity)

At steady state, mass cannot accumulate inside the pipe, so the mass flow rate $\dot{m}$ is strictly invariant along the conduit:

$$\dot{m} = \rho_{\text{in}} v_{\text{in}} A = \rho(T(x))\,v(x)\,A = \text{const.}$$

Therefore local [mean velocity](../pipe-flow/01-flow-regimes-and-velocity-profiles.md#1-mean-velocity-and-volumetric-mass-flow-rate) and local [Reynolds number](../pipe-flow/01-flow-regimes-and-velocity-profiles.md#2-the-reynolds-number-re) adapt automatically to local temperature $T(x)$:

$$v(x) = \frac{\dot{m}}{\rho(T(x))\,A}, \qquad \mathrm{Re}(x) = \frac{\rho(x)\,v(x)\,D}{\mu(x)} = \frac{4\,\dot{m}}{\pi D\,\mu(T(x))}$$

> [!NOTE]
> Notice that $\mathrm{Re}(x)$ depends on temperature **solely through $\mu(T)$** because the mass flux $G = \rho v = \dot{m}/A$ is constant in a uniform-diameter pipe! Density changes shift $v(x)$ slightly (typically $< 2\%$ over $40\,^\circ\text{C}$), while $\rho v$ cancels out of $\mathrm{Re}$.

### 2.2 Axial Momentum Balance (Mechanical Energy Differential)

Performing a force balance on the fluid cylinder of length $dx$ and cross-section $A = \pi D^2/4$ balances net pressure push $-A\,dP$, opposing wall shear drag $-\tau_w\,\pi D\,dx$ (with $\tau_w = (f/8)\rho v^2$ from the [Darcy friction definition](../nomenclature.md#11-the-friction-factor-triad-factor-of-4-and-factor-of-8)), and the axial component of gravity $-\rho g A \sin\theta\,dx$. Dividing by $A\,dx$ (and neglecting thermal-expansion acceleration $\rho v\,dv/dx$, which is $\mathcal{O}(10^{-4})$ for liquids) gives:

$$\frac{dP}{dx} = -\underbrace{\frac{f\,\rho v^2}{2 D}}_{\left(\frac{dP}{dx}\right)_{\text{friction}} \ge 0} - \underbrace{\rho g \sin\theta}_{\text{hydrostatic gravity}}$$

Notice the two physically distinct terms on the right-hand side (visualized separately on the [Hydraulic Grade Line](../pipe-flow/04-grade-lines-and-elevation.md#1-the-core-pedagogical-distinction-pressure-drop-ne-head-loss)):
- The **frictional gradient** $(dP/dx)_{\text{friction}}$ is **always positive** (pressure always falls in the flow direction due to shear dissipation, regardless of whether the pipe goes uphill or downhill).
- The **hydrostatic term** $-\rho g \sin\theta$ is **reversible**: uphill ($\sin\theta > 0$) lowers static pressure while storing gravitational potential energy; downhill ($\sin\theta < 0$) raises static pressure and can even make $dP/dx > 0$ (outlet pressure higher than inlet pressure!).

Comparing with the integrated textbook mechanical energy balance:
- **[T&S]** Eq. (20.16) (p. 1232): $g(z_1 - z_2) + (P_1 - P_2)/\rho - \Delta P_f/\rho - W = 0$. Rearranging for a straight pipe without shaft work ($W = 0$) and $\Delta z = z_2 - z_1$ (watching **[T&S]**'s [sign convention](../nomenclature.md#12-sign-conventions-for-differences-delta-p-delta-z-and-work-w)) recovers $P_1 - P_2 = \Delta P_f + \rho g \Delta z$, the exact integral of the momentum ODE above for constant $\rho$.
- **[S&L]** Eq. (12.18) (p. 378) gives the isothermal horizontal frictional term $-\Delta P = f_D G^2 L / (2 g_c \rho D_i) = f_D (L/D_i)(\rho v^2/2)$, noting on the same page that vertical flow shifts outlet pressure by $\pm \rho g \Delta z$.

### 2.3 Irreversible Head Loss Differential

Head loss $h_L(x)$ accumulates **strictly irreversible mechanical dissipation** — never reversible gravity ($\rho g \Delta z$) and never [pump energy input](../pipe-flow/05-centrifugal-pumps-and-npsh.md#11-total-head-developed-by-a-pump):

$$\frac{dh_L}{dx} = \frac{1}{\rho g}\left(\frac{dP}{dx}\right)_{\text{friction}} = \frac{f\,v^2}{2 g D} \ge 0$$

Geometrically, $dh_L/dx$ is the exact downward slope $S_f$ of both the [Hydraulic Grade Line (HGL) and Energy Grade Line (EGL)](../pipe-flow/04-grade-lines-and-elevation.md#23-behavior-of-hgl-and-egl-across-every-pipeline-element) along any uniform straight pipe.

### 2.4 Steady-Flow First Law & Liquid Enthalpy Identity

For steady 1D flow with wall heat input $q'$ ($\text{W/m}$) and zero shaft work inside the straight run, neglecting $\mathcal{O}(10^{-4})$ kinetic-energy change from thermal expansion **[EXT]**:

$$\frac{dh}{dx} + g\sin\theta = \frac{q'}{\dot{m}}$$

Now apply the exact thermodynamic differential of specific enthalpy $h = h(T, P)$ for any single-phase substance (derived via Maxwell's relation $(\partial s/\partial P)_T = -(\partial v/\partial T)_P = -\beta/\rho$) **[EXT]**:

$$dh = \left(\frac{\partial h}{\partial T}\right)_P dT + \left(\frac{\partial h}{\partial P}\right)_T dP = c_p\,dT + \frac{1 - \beta T}{\rho}\,dP$$

where $\beta = -\frac{1}{\rho}\left(\frac{\partial \rho}{\partial T}\right)_P$ is the [isobaric thermal expansivity](01-thermophysical-properties.md#38-isobaric-thermal-expansivity-beta). Substituting $dh/dx$ into the steady-flow energy balance gives:

$$c_p \frac{dT}{dx} + \frac{1 - \beta T}{\rho}\frac{dP}{dx} + g\sin\theta = \frac{q'}{\dot{m}}$$

Now substitute the [momentum equation](#22-axial-momentum-balance-mechanical-energy-differential) $\frac{dP}{dx} = -\left(\frac{dP}{dx}\right)_{\text{friction}} - \rho g \sin\theta$. The reversible pressure–elevation exchange $\left(-\frac{1}{\rho}\rho g\sin\theta + g\sin\theta\right)$ **cancels identically** — proving that lifting a liquid adiabatically without friction changes potential energy at the expense of static pressure rather than temperature (except for the tiny $\beta T$ adiabatic decompression effect!). This leaves:

$$\boxed{\frac{dT}{dx} = \frac{1}{c_p}\left[\,\underbrace{\frac{q'}{\dot{m}}}_{\text{wall heat transfer}} + \underbrace{\frac{1}{\rho}\left(\frac{dP}{dx}\right)_{\text{friction}}}_{\text{viscous dissipation} \; (+)} + \underbrace{\frac{\beta T}{\rho}\frac{dP}{dx}}_{\text{reversible } P\text{–}T \text{ coupling}}\,\right]}$$

Check the **horizontal adiabatic limit** ($q' = 0$, $\sin\theta = 0$, so $dP/dx = -(dP/dx)_{\text{friction}}$):

$$\frac{dT}{dx} = \frac{1 - \beta T}{\rho c_p}\left(\frac{dP}{dx}\right)_{\text{friction}} = -\frac{1 - \beta T}{\rho c_p}\frac{dP}{dx}$$

Because $\beta T < 1$ for normal subcritical liquids ($\sim 0.08$ for water, $\sim 0.30\text{–}0.43$ for organics), the **liquid Joule–Thomson coefficient** $\mu_{\text{JT}} = (\partial T / \partial P)_h = -(1 - \beta T)/(\rho c_p)$ is **negative**: dropping pressure **warms** a liquid! (In contrast, a cold real gas below its inversion temperature has $\beta T > 1$ and cools on throttling — the basis of Joule–Thomson liquefaction.)

> [!TIP]
> **Physical Intuition & Order of Magnitude**: Dropping $100\text{ kPa}$ ($1\text{ bar}$) adiabatically across a valve or pipe warms water by only $\Delta T \approx (1 - 0.077)\times 10^5 / (997 \times 4181) \approx +0.022\,^\circ\text{C}$ ($+22\text{ mK}$), whereas the same $100\text{ kPa}$ drop in toluene ($c_p = 1710$, $\rho = 862$, $\beta T \approx 0.32$) warms it by $+46\text{ mK}$. Switch `Conduit Insulation` to **Adiabatic** in the simulator and throttle the valve to watch this exact millikelvin warming on the `Discharge Temperature` KPI card!

---

## 3. Wall Heat Transfer Model (`heat_transfer_mode`, `ambient_temp_c`)

Heat entering the fluid per unit pipe length is modeled by Newton's law of cooling referenced to the inner pipe surface area $\pi D$:

$$q'(x) = -U\,\pi D\,\big(T(x) - T_{\text{amb}}\big)$$

| UI Mode (`heat_transfer_mode`) | $U$ ($\text{W/(m}^2\cdot\text{K)}$) | Physical Interpretation |
| :--- | :---: | :--- |
| **Bare Conduit (`uninsulated`)** | $15.0$ | Uninsulated metal pipe in still/lightly moving ambient air; external air natural/mild-forced convection ($h_o \approx 10\text{–}25\text{ W/(m}^2\cdot\text{K)}$) dominates the overall thermal resistance $1/U_i \approx (D_i/D_o)/h_o$ (**[S&L]** Eq. 12.10, p. 375). |
| **Thermal Insulation (`insulated`)** | $0.5$ | Standard mineral-wool / fiberglass jacketed process line (e.g., $\sim 50\text{–}75\text{ mm}$ insulation with $k_{\text{ins}} \approx 0.04\text{ W/(m}\cdot\text{K)}$). |
| **Adiabatic (`adiabatic`)** | $0.0$ | Perfectly insulated boundary; isolates viscous dissipation, liquid Joule–Thomson throttling, and pump heating in `Discharge Temperature` KPI. |

### Exponential Cooling / NTU Analytical Limit

When viscous heating is small relative to ambient heat loss and properties are nearly constant, the thermal ODE integrates analytically to exponential relaxation toward $T_{\text{amb}}$:

$$T(L) = T_{\text{amb}} + (T_{\text{in}} - T_{\text{amb}})\,\exp(-\mathrm{NTU}), \qquad \mathrm{NTU} = \frac{U\,\pi D\,L}{\dot{m}\,c_p}$$

This exact limit is directly verified in `tests/pipe_unit.test.ts` (bare hot pipe cooling test) and ties into the **effectiveness–NTU** heat-transfer theory in **[T&S]** Ch. 19.2 (p. 1049).

---

## 4. Point Discontinuities (Jumps at Fittings, Valves, Vessels & Pumps)

Discrete components act over lengths negligible compared to $L$ and are applied as exact algebraic jumps between [RK4 integration steps](../pipe-flow/06-validity-phase-change-and-presets.md#32-classical-4th-order-runge-kutta-rk4-with-point-jumps) rather than smeared into $dP/dx$:

| Event | Pressure Jump $\Delta P$ | Head-Loss Jump $\Delta h_L$ | Temperature Jump $\Delta T$ | Thermodynamic Path |
| :--- | :--- | :--- | :--- | :--- |
| **[Fittings & In-Line Valve](../pipe-flow/03-minor-losses-fittings-and-valves.md#1-two-methods-for-minor-losses-velocity-heads-k-vs-equivalent-length-led)** (`irreversibleDrop`) | $-\Delta P_m = -K\dfrac{\rho v^2}{2}$ | $+\dfrac{\Delta P_m}{\rho g} = K\dfrac{v^2}{2g}$ | $+\dfrac{(1 - \beta T)\,\Delta P_m}{\rho c_p}$ | **Isenthalpic** ($\Delta h = 0$, adiabatic throttling; **[S&L]** Fig. 10.14 p. 294) |
| **[Still-Vessel Entrance Acceleration](../pipe-flow/03-minor-losses-fittings-and-valves.md#31-pipe-entrances-from-a-still-vessel-entrance)** (`vesselAcceleration`) | $-\dfrac{\rho v^2}{2}$ | $0$ (reversible!) | $-\dfrac{\beta T\,v^2}{2 c_p}$ | **Isentropic / Constant Stagnation Enthalpy** ($\Delta h + v^2/2 = 0$, $ds = 0$) |
| **[Sudden Exit into Receiving Tank](../pipe-flow/03-minor-losses-fittings-and-valves.md#32-sudden-exit-into-a-receiving-tank-exit-sudden-kout-10)** (`intoTank`) | $0$ (jet enters at tank $P$) | $+K_{\text{exit}}\dfrac{v^2}{2g}$ ($K_{\text{exit}} = 1$) | $+K_{\text{exit}}\dfrac{v^2}{2 c_p}$ | **Constant-$P$ Stagnation Dissipation** ($\Delta h = v^2/2$) |
| **[Centrifugal Pump](../pipe-flow/05-centrifugal-pumps-and-npsh.md#4-hydraulic-power-brake-power-and-pump-heating)** (`pumpJump`) | $+\rho g H$ | $0$ (pump adds head; inefficiency heats fluid) | $+\dfrac{g H}{c_p}\!\left(\dfrac{1}{\eta} - 1 + \beta T\right)$ | **Adiabatic Shaft Work** ($\Delta h = g H / \eta$; **[S&L]** Ch. 14.1 p. 400) |

> [!NOTE]
> **Deriving the Pump Temperature Rise**: Shaft work per unit mass raises fluid enthalpy by $\Delta h = w_s = g H / \eta$. Substituting into $\Delta h = c_p \Delta T + (1 - \beta T)\Delta P / \rho$ with $\Delta P = \rho g H$ yields:
> $$c_p \Delta T = \frac{g H}{\eta} - (1 - \beta T)\,g H = g H \left(\frac{1}{\eta} - 1\right) + \beta T\,g H$$
> Even at $\eta = 100\%$ (reversible adiabatic/isentropic pumping), $\Delta T = \beta T g H / c_p > 0$ — exactly matching **[S&L]** Example 14.1 (p. 400), where isentropic toluene pumping ($\eta = 100\%$) warms from $75.00\,^\circ\text{F}$ to $75.78\,^\circ\text{F}$, and $\eta = 75\%$ warms further to $77.37\,^\circ\text{F}$!

---

## 5. Dissipation, Second-Law Analysis & Lost Work (**[S&L]** Ch. 10)

### 5.1 Mechanical Dissipation Rate in Visualcheme

Visualcheme computes the total rate of mechanical energy irreversibly dissipated into thermal energy across straight-pipe friction, fittings, entrance/exit losses, and the valve (`summary.dissipation_W`):

$$\dot{W}_{\text{diss}} = \dot{m}\,g\,h_L$$

### 5.2 Connection to Seider et al. Second-Law Lost Work

**[S&L]** Chapter 10 (*Second-Law Analysis*, pp. 287–306) emphasizes that the First Law tracks energy conservation while the **Second Law** identifies *where useful work potential is destroyed*. Combining the steady-flow energy and entropy balances around a control volume exchanging heat with surroundings at dead-state temperature $T_0$ (**[S&L]** Eqs. 10.24–10.25, 10.32, pp. 295–296):

$$B = H - T_0 S, \qquad L\dot{W} = T_0\,\Delta \dot{S}_{\text{irr}} = \sum (\dot{m} B)_{\text{in}} - \sum (\dot{m} B)_{\text{out}} + \sum \dot{W}_{\text{in}} - \sum \dot{W}_{\text{out}} + \sum \dot{Q}_{\text{in}}\!\left(1 - \frac{T_0}{T}\right)$$

For adiabatic incompressible pipe friction and throttling at local fluid temperature $T$:
- Local entropy generation per unit length is $\dot{S}'_{\text{gen}} = \dfrac{\dot{V}}{T}\left(\dfrac{dP}{dx}\right)_{\text{friction}} = \dfrac{\dot{m} g}{T}\dfrac{dh_L}{dx}$.
- Therefore local **lost work (exergy destruction)** is:

$$\frac{d(L\dot{W})}{dx} = T_0\,\dot{S}'_{\text{gen}} = \frac{T_0}{T}\,\dot{m} g\,\frac{dh_L}{dx}$$

**[S&L]** Section 10.8 (p. 300) explicitly lists **fluid friction/drag** (Cause #3), **throttling valves** (Fig. 10.14 p. 294 & Example 10.3 p. 301, where isenthalpic throttling with $H_1 = H_2$ yields $L\dot{W} = \dot{m} T_0 (S_2 - S_1)$), and **mechanical/fluid inefficiency in pumps** (Cause #6 & Fig. 10.6 p. 290) among the six primary industrial sources of lost work.

> [!NOTE]
> **Platform Scope**: As documented in `README.md`, Visualcheme's current Pipe Flow UI focuses on First-Law balances, head loss $h_L$, and mechanical dissipation $\dot{W}_{\text{diss}}$; dedicated exergy-destruction / lost-work spatial heatmaps ($d(L\dot{W})/dx$) are reserved for a future Second-Law learning module built directly on **[S&L]** Ch. 10.
