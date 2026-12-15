// Original revision answers organised by textbook ID. Guide: 2026–27, Units 2–3.
const courseText={
'2-Short':`Current is the signed rate of flow of charge, I = dQ/dt. At a junction we add currents algebraically, without resolving them into spatial components. Current density is a vector.
Current density is the current per unit area normal to the flow. For uniform flow, J = I/A in A m⁻². Its direction is that of conventional current.
Drift velocity is the mean directed velocity of carriers in an electric field, measured in m/s. Electron drift opposes the field.|Mobility μ = |vᵈ|/E measures drift speed per unit field, in m² V⁻¹ s⁻¹.
At a fixed temperature in an isotropic ohmic conductor, current density is proportional to the local electric field. J = σE, where σ is conductivity.
For a conductor at fixed temperature and unchanged physical conditions, V ∝ I. The constant ratio V/I is resistance R, so V = IR.
An ohmic device has a straight V–I line through the origin at fixed temperature, as for a metal resistor.|A non-ohmic device has a varying V/I ratio, as in a semiconductor diode.
Resistivity ρ is a material property relating electric field to current density. For a uniform wire, ρ = RA/L in Ω m.
The temperature coefficient α is the fractional change in resistance per unit temperature rise at a reference temperature. Over a small interval, α ≈ (R − R₀)/(R₀ ΔT) in K⁻¹.
Below its critical temperature a superconductor has zero DC resistance under suitable field and current limits.|It expels magnetic flux in the Meissner state. Superconducting coils produce strong fields in MRI machines.
Power is the rate of electrical energy transfer, P = dW/dt in watts. For constant voltage and current, energy W = VIt in joules. One kWh equals 3.6 × 10⁶ J.
Moving charge ΔQ through potential difference V transfers energy ΔW = V ΔQ.|Divide by Δt to get P = V(ΔQ/Δt).|Since I = ΔQ/Δt, P = VI.
Start with P = VI.|For a resistor substitute V = IR to obtain P = I²R.|Alternatively substitute I = V/R to obtain P = V²/R.
Charge does not accumulate at a steady junction. The sum of currents entering equals the sum leaving, for example I₁ + I₂ = I₃.
The algebraic sum of potential changes around a closed circuit with no changing linked magnetic flux is zero. This expresses conservation of energy.
A uniform wire carrying a constant current has a constant potential drop per unit length k. At balance the test cell draws no current, so its emf ε = kℓ.
Internal resistance r is the opposition to current inside a cell. During discharge the terminal voltage is V = ε − Ir.
In a resistor carrying steady current I for time t, heat produced H = I²Rt joules. Doubling I gives four times the heat for fixed R and t.
Two dissimilar conductors with junctions at different temperatures develop a thermoelectric emf. A current flows if the circuit is closed.
When current flows along a single conductor with a temperature gradient, reversible absorption or release of heat occurs in addition to Joule heating.
Current crossing the junction of two different conductors causes reversible heating or cooling. Reversing the current interchanges the hot and cold junctions.
A thermocouple uses the emf to measure temperature differences. A thermopile combines several junctions to detect radiation or generate electrical power from waste heat.`,
'2-Long':`In a metal, random electron velocities average to zero without a field. Let n be the electron number density and τ the mean relaxation time.|An electron accelerates at a = −eE/m, so its mean drift velocity is vᵈ = −eEτ/m.|In time Δt the carriers swept through area A occupy volume A × drift speed × Δt. The current magnitude is neA times the drift speed.|J = −ne vᵈ = (ne²τ/m)E.|Thus J = σE with σ = ne²τ/m. Conventional current is along the field.
Take a uniform wire of length L and area A at constant temperature.|Use J = σE with J = I/A and E = V/L.|I/A = σV/L gives V = I L/(σA).|Write ρ = 1/σ and R = ρL/A. Then V = IR.|Doubling length doubles resistance. Doubling area halves it. This linear relation requires constant resistivity.
In series every resistor carries I. The potential drops add.|V = IR₁ + IR₂ + … = I(R₁ + R₂ + …). Therefore Rₛ = ΣRᵢ.|In parallel every branch has the same voltage V. Branch currents add.|I = V/R₁ + V/R₂ + …, giving 1/Rₚ = Σ(1/Rᵢ).|For two branches Rₚ = R₁R₂/(R₁ + R₂), smaller than either positive resistance.
Connect a high-resistance voltmeter across the cell. With the load disconnected, record ε.|Connect a known resistance R and measure the terminal voltage V under load.|The load current is I = V/R. The internal drop is ε − V = Ir.|Hence r = (ε − V)/I = R(ε/V − 1). Neglect voltmeter loading.
At a junction, charge conservation requires ΣI entering = ΣI leaving.|Assign branch directions. A negative solution means the actual direction is opposite.|Around a closed loop the sum of voltage changes is zero. A cell crossed from − to + gives +ε. Travelling with the current through R gives −IR.|For two series resistors, ε − IR₁ − IR₂ = 0, so I = ε/(R₁ + R₂).
Take two parallel branches with series arms P,Q and R,S. Join their midpoints by a galvanometer.|At balance no galvanometer current flows, so the midpoint potentials agree.|For branch currents I₁ and I₂ the upper drops give I₁P = I₂R.|The lower drops give I₁Q = I₂S.|Divide to obtain P/Q = R/S, independent of supply voltage.
Place unknown X in the left gap and standard R in the right gap. Connect the supply across the uniform metre wire.|Move the jockey until the galvanometer reads zero. Measure balance length ℓ in cm from the left.|Wire resistance is proportional to length, so the arms are proportional to ℓ and 100 − ℓ.|At balance X/R = ℓ/(100 − ℓ). Hence X = Rℓ/(100 − ℓ).|Choose R for a balance near 50 cm. Interchange the gaps and average the two estimates to reduce end error.
Maintain a constant current in a uniform potentiometer wire. Connect the two positive terminals to the high-potential end.|Select the first cell and find the null length ℓ₁. No current is drawn from it at balance, so ε₁ = kℓ₁.|Select the second cell without changing the wire current. Then ε₂ = kℓ₂.|Divide to get ε₁/ε₂ = ℓ₁/ℓ₂. The wire drop must exceed both emfs.`,
'3-Short':`A magnetic field B describes the magnetic influence of currents and magnets. A charge q moving with velocity v experiences F = q(v × B). The SI unit is tesla.
Magnetic flux is the surface integral of the normal component of B. For a plane area A in uniform B, Φ = BA cos θ, where θ is measured from the area normal. Unit weber.
For a bar magnet the dipole moment is pole strength times magnetic length, directed from south to north inside the magnet. A coil has moment NIA along its right-hand normal, in A m².
In the pole model, two point poles in vacuum exert force F = μ₀m₁m₂/(4πr²) in magnitude for positive pole strengths. Like poles repel and unlike poles attract.
Magnetic susceptibility χ is magnetisation per unit magnetising field in a linear isotropic medium. χ = M/H is dimensionless.
A steady current element produces dB = (μ₀/4π) I dℓ × r̂ /r² in vacuum. Here r̂ points from the element towards the observation point.
Permeability measures the magnetic response of a medium. For a linear isotropic material μ = B/H in H/m, and μᵣ = μ/μ₀.
In magnetostatics in vacuum, the circulation of B around a closed path equals μ₀ times the net current through it. The right-hand rule fixes the positive current direction.
Diamagnets have small negative susceptibility and are weakly repelled, for example bismuth.|Paramagnets have small positive susceptibility and are weakly attracted, for example aluminium.|Ferromagnets such as iron have strongly interacting domains and can retain magnetisation.
Hysteresis is the lag of magnetisation behind a changing applied field. The area of the B–H loop measures energy dissipated per unit volume per cycle.
Declination is the horizontal angle between geographic and magnetic north. Inclination or dip is the angle made by Earth’s field with the horizontal.
The alternating voltage must reverse each half orbit. Its frequency must equal f = |q|B/(2πm) for a non-relativistic particle.
One ampere is one coulomb of charge passing a cross-section each second. In the classical parallel-wire description, equal currents of 1 A separated by 1 m in vacuum give approximately 2 × 10⁻⁷ N per metre.
Hold the thumb, forefinger and middle finger of the left hand mutually perpendicular. The forefinger indicates field, the middle finger conventional current and the thumb force.
An ammeter goes in series so the full branch current passes through it. Its resistance must be very small to minimise changes in current.
Arrange mutually perpendicular electric and magnetic fields so the forces oppose for the incident beam.|For no deflection, |q|E = |q|vB. The selected speed is E/B.
Resolve velocity into components parallel and perpendicular to B. Only the perpendicular component gives circular motion.|The unchanged parallel velocity carries the orbit forward into a helix. Purely parallel motion is straight.
Diamagnets oppose the applied field and have μᵣ slightly below one.|Paramagnets align weakly with it and have μᵣ slightly above one.|Ferromagnets show domain alignment, saturation and hysteresis. Above the Curie temperature they become paramagnetic.
Domains favourably aligned with the field grow as domain walls shift. Further alignment occurs by rotation, approaching saturation in a strong field.
For an ammeter, put a small shunt resistance in parallel to bypass excess current.|For a voltmeter, add a large series resistance to limit the current through the coil.`
}
courseText['3-Long']=`Earth’s main field approximately resembles a tilted dipole. A freely suspended compass aligns with the horizontal component.|Declination D gives the direction of magnetic north relative to geographic north. Dip δ gives the angle below the horizontal.|Resolve B into horizontal H = B cos δ and vertical V = B sin δ, with H here denoting horizontal flux density.|Hence tan δ = V/H and B = √(H² + V²). Dip is zero at the magnetic equator and ±90° at the magnetic poles.
Let the point be distance a from the wire. An element dx at axial coordinate x is distance √(a² + x²) away.|From Biot–Savart, dB = μ₀Ia dx/[4π(a² + x²)³ᐟ²]. All contributions circulate in the same direction.|Set x = a tan θ. Then dB = μ₀I cos θ dθ/(4πa).|Integrate from −π/2 to π/2 to get B = μ₀I/(2πa). Curl the right fingers around the current to find direction.
For a circular loop of radius R, every element is distance r = √(R² + x²) from an axial point x.|The element is perpendicular to its displacement, so dB = μ₀I dℓ/(4πr²). Transverse components cancel in pairs.|The axial part is dB times R/r. Integrate dℓ around the circumference 2πR.|For N turns B = μ₀NIR²/[2(R² + x²)³ᐟ²]. At the centre B = μ₀NI/(2R).
Let the poles have strength p and separation 2ℓ. In uniform B they experience equal opposite forces pB.|The forces form a couple with arm 2ℓ sin θ, where θ is between moment and field.|τ = pB × 2ℓ sin θ = mB sin θ. In vector form τ = m × B.|The torque tends to align the needle. Parallel alignment is stable and antiparallel alignment is unstable.
For poles separated by 2ℓ take an axial point r > ℓ from the centre. Set m = 2ℓp.|Opposing contributions give B = μ₀p[(r − ℓ)⁻² − (r + ℓ)⁻²]/(4π).|Combine fractions to obtain B = (μ₀/4π) 2mr/(r² − ℓ²)², along the moment.|For r much greater than ℓ, B ≈ μ₀·2m/(4πr³).
At equatorial distance r both poles are distance d = √(r² + ℓ²) away. Each contributes μ₀p/(4πd²).|Components perpendicular to the axis cancel. Axial components add opposite to the moment.|B = 2[μ₀p/(4πd²)]ℓ/d = μ₀m/[4π(r² + ℓ²)³ᐟ²].|Far from the magnet B ≈ μ₀m/(4πr³), half the axial magnitude at equal distance.
Choose a circular path of radius r around an infinite straight current I.|Symmetry makes B tangential and constant in magnitude. Its circulation is B × 2πr.|Ampère’s law gives 2πrB = μ₀I. Thus B = μ₀I/(2πr).|The right thumb points along current and curled fingers show the field.
Two hollow D-shaped electrodes lie in a vacuum with a uniform field normal to their plane. An alternating voltage acts across the gap.|Inside a dee the magnetic force bends the particle without changing its speed. Equating forces gives r = mv/(|q|B).|Each half orbit takes πm/(|q|B), independent of speed. Reverse voltage every half orbit so the particle gains energy on each crossing.|As speed increases the radius grows. At extraction radius R, K = q²B²R²/(2m).|Neutral particles cannot be accelerated this way. At relativistic speeds the fixed frequency loses synchronism.
A magnetic needle is acted on by perpendicular uniform fields B₁ and B₂. It makes angle θ with B₁.|At equilibrium opposing torques balance, mB₁ sin θ = mB₂ cos θ.|Hence B₂ = B₁ tan θ. A tangent galvanometer compares the coil field with Earth’s horizontal field.
Take a rectangular N-turn coil of length l and breadth b. Its normal makes angle θ with a uniform field.|The active sides perpendicular to B experience opposite forces NILB, with L = l. Their separation perpendicular to the forces is b sin θ.|The forces form a couple, τ = NIlBb sin θ = NIAB sin θ.|Since m = NIA, τ = mB sin θ. Torque is greatest when the plane is parallel to the field.
Let G be galvanometer resistance and Iɢ the full-scale coil current.|For ammeter range I, connect a parallel shunt S carrying I − Iɢ. Equal voltages give IɢG = (I − Iɢ)S.|Hence S = IɢG/(I − Iɢ). Use the instrument in series.|For voltmeter range V, put R in series. V = Iɢ(G + R), so R = V/Iɢ − G. Connect across the component.
For an ideal long air-core solenoid let n be turns per metre. Choose a rectangular loop of length L with one long side inside and one outside.|Transverse sides contribute zero. The external field vanishes in the infinite-length limit by symmetry and the far-field boundary condition.|The enclosed current is nLI. Ampère’s law gives BL = μ₀nLI.|B = μ₀nI inside, directed along the right-hand thumb when fingers follow the winding. A real finite coil has a weak external field.
Two long wires carry currents I₁ and I₂ a distance d apart. At wire 2, B₁ = μ₀I₁/(2πd).|The field is perpendicular to wire 2, so F₂ = I₂LB₁.|Divide by L to obtain F/L = μ₀I₁I₂/(2πd).|The cross product gives attraction for parallel currents and repulsion for opposite currents.
The magnetic force on a moving charge is F = q(v × B). Its magnitude is |q|vB sin θ.|Use the right-hand rule for positive charge and reverse for negative charge. The force vanishes for parallel motion.|It is perpendicular to velocity, so it does no work. In perpendicular motion it provides centripetal force with radius mv/(|q|B).|Oblique motion with both components nonzero gives a helix. An electric field adds the force qE.
Soft magnetic materials are easy to magnetise and demagnetise. Low coercivity and a narrow hysteresis loop reduce cyclic loss.|Soft iron and electrical steel suit electromagnets and transformer cores.|Hard materials resist demagnetisation, with high coercivity, strong retention and a wider hysteresis loop. They suit permanent magnets.
A wire segment of area A and length L contains nAL mobile carriers. Each has magnetic force q(vᵈ × B).|Total force is nALq(vᵈ × B). Use J = nqvᵈ and I = JA for uniform flow.|With length vector L along conventional current, F = I(L × B).|Magnitude is ILB sin θ. A conductor parallel to B experiences no force.
A light coil of N turns and area A pivots between curved pole pieces around a soft iron core. A spring provides restoring torque.|The radial field keeps the coil plane parallel to the field, giving magnetic torque NIAB.|At equilibrium κθ = NIAB, where κ is torque per radian. Thus I = κθ/(NAB).|Current sensitivity θ/I = NAB/κ increases with turns, area or field, or by reducing κ. Damping helps the pointer settle.`
courseText['2-Problem']=`For V against I, R = ΔV/ΔI.|A, B, C give 2/4, 4/4 and 5/2 Ω.|For I against V take reciprocals. D, E, F give 2, 1 and 0.4 Ω.
Q = W/V = 10⁹/(5 × 10⁷) C|I = Q/t = 20/0.2 A|P = W/t = 10⁹/0.2 W
J = I/A = 2/10⁻⁶ A/m²|J = nevᵈ in magnitude.|vᵈ = 2 × 10⁶/(8 × 10²⁸ × 1.6 × 10⁻¹⁹) m/s
ΔT = 100 − 20 = 80 °C|R = R₀(1 + αΔT)|R = 10(1 + 0.004 × 80) Ω
A = (3 × 10⁻³)² = 9 × 10⁻⁶ m²|R₁ = 0.004 × 0.25/A ≈ 111.11 Ω|R₂ = 0.005 × 0.70/A ≈ 388.89 Ω
Open switch gives Rₜ = 3R. Closed switch shorts C, giving Rₜ = 2R.|Use I = ε/Rₜ. Current increases by 3/2.|Power per active lamp is I²R, so A and B each become 9/4 as powerful.
The series resistor 92 Ω leaves a target of 58 Ω.|Rₚ = (220 × 79)/(220 + 79) Ω|Rₚ ≈ 58.13 Ω. Add the series resistance.
ε = I(R + r) for either load.|1.8 + 0.9r = 2.1 + 0.3r|0.6r = 0.3
Set the bottom node to 0 V. Apply I₁ = I₂ + I₃.|15 − V = V − 9 + V|3V = 24. Substitute V = 8 V into each branch.
Total resistance = 2980 + 20 = 3000 Ω|Wire voltage = 4 × 20/3000 V|Divide by the 4 m length. Use the calculated value below.
Let a and b flow from P to Q and S, with g from Q to S. Then b = 2 − a.|Upper loop gives 5a + 10g = 15b. Lower loop gives 10(a − g) = 20(b + g) + 10g.|Thus 2a + g = 3 and 3a − 4g = 4. Eliminate a to get 11g = 1.
1/Rₚ = 1/4 + 1/6 + 1/12 = 1/2 Ω⁻¹|Rₜ = 8 + 2 = 10 Ω. I = (5 + 5)/10 = 1 A.|Parallel voltage = 1 × 2 = 2 V. Divide by each resistance.
R must be common to every conducting path.|Q and S must share a path because removing either extinguishes both.|P must have a separate path in parallel with that pair.
At null, ε = kℓ.|k = 1.25/35 V/cm|ε₂ = k × 63 cm`
courseText['3-Problem']=`Each lengthwise cut halves the area but leaves length unchanged.|After two cuts each piece has area A/4.|Pole strength scales with area for unchanged magnetisation. Use moment = pole strength × length.
Mass per metre = 0.2 × 10⁻³ kg/m|At zero tension, IBL = λLg.|I = λg/B = 0.0002 × 10/1 A. Apply the cross product for upward force.
A = 0.1 × 10⁻⁴ = 10⁻⁵ m². Moment is parallel or antiparallel to the field.|Opposite elements have cancelling forces. Drift speed = I/(neA).|Mean magnetic force magnitude from drift = IB/(nA) = 3 × 0.2/(10²⁸ × 10⁻⁵) N.
τ = mB sin θ, so m = 0.2/(0.8 × 0.5) A m².|U = −mB cos θ. The energy change is mB − (−mB).|W external = 2 × 0.5 × 0.8 J. Field work has opposite sign.
For incline angle θ, gravity produces torque mgr sin θ about the contact.|The opposing magnetic torque is NIπr²B sin θ. Cancel r sin θ for a nonzero incline.|I = mg/(NπrB) = 0.1 × 10/(5π × 0.2 × 0.5) A, assuming sufficient static friction.
The perpendicular distance to each side is d = a/2 = 0.25 m. The end angles are both 45°.|B₁ = μ₀I(sin 45° + sin 45°)/(4πd)|All four fields add along the normal. B = 4 × 10⁻⁷ × 1.5 × √2/0.25 T`
const lessons={}
for(const [type,text] of Object.entries(courseText))text.split('\n').forEach((line,i)=>lessons[type+'-'+(i+1)]=line.replaceAll('|q|','‖q‖').split('|').map(s=>s.replaceAll('‖q‖','|q|')))
const courseLinks=['notes','book','priority','papers','numbers','derive','visual','formula','test','quick']
const repeatTopics={
 2:[['Kirchhoff’s rules','Long-5','2021:8 2023:8 2025:8'],['Drift velocity · calculations','Problem-3','2021:11 2024:8'],['Metre bridge','Long-7','2024:10 2026:9']],
 3:[['Ampère’s circuital law','Short-8','2021:7 2023:7'],['Current sensitivity','Long-17','2022:7 2024:9 2026:8'],['Magnetic Lorentz force','Long-14','2022:9 2025:8'],['Cyclotron · working','Long-8','2023:10 2026:10']]
}
function courseUrl(i){return i===1?'unit/'+chapter:'lab/'+chapter+'/'+courseLinks[i]}
function courseBar(){
 return `<div class="row barU"><a href="#lab/${chapter}">← Unit ${String(chapter).padStart(2,'0')}</a><select aria-label="Chapter section" onchange="location.hash=this.value"><option value="lab/${chapter}">Chapter menu</option>${sections.map((t,i)=>`<option value="${courseUrl(i)}" ${location.hash==='#'+courseUrl(i)||location.hash.startsWith('#'+courseUrl(i)+'/')?'selected':''}>${t}</option>`).join('')}</select></div>`
}
function lessonAnswer(x){
 if(['2-Short-13','2-Short-14'].includes(x.id))return briefAnswer(briefIndex.get('note-u2-3-1'))
 if(briefIndex.has(x.id))return briefAnswer(briefIndex.get(x.id))
 if(x.id==='3-Short-18')return briefAnswer(briefIndex.get('3-Short-9'))
 if(extended[x.id])return fiveAnswer(x)
 const steps=lessons[x.id]
 if(/^4-Concept-[12]$/.test(x.id))return `<div class="answer"><img style="max-width:100%" alt="${x.num===1?'Flux rises steeply, stays level, falls rapidly then slowly':'Two rings above and below a wire carrying current to the left'}" src="concept${x.num}.png">${steps.map(t=>'<p>'+esc(t)+'</p>').join('')}</div>`
 return `<div class="answer lesson">${x.f&&page!=='formulas'?formulaBox(x):''}${steps.length===1?'<p>'+esc(steps[0])+'</p>':'<ol>'+steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'}${x.answer?'<p class="guideTip">'+esc(x.answer)+'</p>':''}${circuitSketch(x.id)}</div>`
}
function circuitSketch(id){
 if(!['2-Problem-12','2-Problem-13'].includes(id))return ''
 const cells=id==='2-Problem-12'
 const labels=cells?['5 V + 5 V','8 Ω','4 Ω','6 Ω','12 Ω']:['Supply','R','P','Q','S']
 const box=(x,y,i)=>`<rect x="${x-23}" y="${y-12}" width="46" height="24" fill="var(--paper)" stroke="currentColor"/><text x="${x}" y="${y+5}">${labels[i]}</text>`
 return `<svg class="courseSvg" viewBox="0 0 340 190" role="img" aria-label="${cells?'Two series cells and 8 ohms feeding three parallel resistors':'R feeding P in parallel with series Q and S'}"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M20 35H44M51 35H${cells?'65M72 35H':''}305V160H20V35 M44 19V51M51 26V44 ${cells?'M65 19V51M72 26V44':''} M100 160V85H305 ${cells?'M100 122H305':''}"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="57" y="68">${labels[0]}</text>${box(190,35,1)+box(200,85,2)+box(cells?200:155,cells?122:160,3)+box(cells?200:245,160,4)}</g></svg>`
}
function lessonCard(x){
 if(x===extraPot)return fiveCard()
 if(x.m&&x.steps)return briefCard(x)
 return `<details class="examQ"><summary><span>${x.kind==='Long'?'5 marks':names[x.kind]} · Q${x.num}</span> ${esc(x.q)}</summary><div>${x.kind==='MCQ'?promptFor(x):''}${solution(x)}${toolsU(x.id)}</div></details>`
}
function courseScreen(i,desc,body){
 main.innerHTML=courseBar()+`<div class="course ${i===7?'':'uBody'}"><div class="row"><h2>${sections[i]}</h2>${printU}</div><p class="muted">${desc}</p>${body}</div>`
}
function course(){
 const n=chapter, xs=bank.filter(x=>x.n===n), i=courseLinks.indexOf(location.hash.split('/')[2]),title=chapters[n-1]
 const by=k=>xs.filter(x=>x.kind===k), get=id=>xs.find(x=>x.id===n+'-'+id),cards=list=>list.map(lessonCard).join('')
 const shorts=by('Short'),longs=by('Long'),nums=n===11?practice11:by('Problem'),fs=xs.filter(x=>x.f)
 const topics=repeatTopics[n], important=n>=10?[...topics.map(t=>get(t[1])),...(n===10?[longs[1],longs[3],longs[10],nums[2]]:[longs[0],longs[2],shorts[5]])].filter((x,i,a)=>a.indexOf(x)===i):n>=8?[...topics.map(t=>get(t[1])),...(n===8?['Long-13','Long-12','Short-14','Problem-1','Problem-8']:['Long-2','Long-3','Long-5','Short-2','Problem-5']).map(get)]:n>=6?[...topics.map(t=>get(t[1])),...((n===6?['Long-4','Long-6','Problem-7','Short-26']:['Long-4','Long-14','Long-17','Problem-7']).map(get))]:n>3?[...topics.map(t=>get(t[1])),longs[2],longs[6+(n===4?4:0)],nums[3],shorts[0]]:[...topics.map(t=>get(t[1])),...(n===2?[longs[0],longs[2],longs[5],longs[7],nums[7]]:[longs[2],longs[10],longs[11],longs[12],nums[3]])]
 const unitBriefs=briefs.filter(v=>v.n===n)
 const saved=xs.concat(n===11?practice11:[],unitBriefs.filter(v=>v.id.startsWith("note-"))).filter(x=>state.saved.includes(x.id)||state.rev.includes(x.id)||state.notes?.[x.id])
 if(i<0){
 const counts=[(unitBriefs.length+longs.length+(n===2?1:0))+' written answers',xs.length+' textbook questions',important.length+' revision priorities',topics.length+' exam topics',nums.length+' worked solutions',(longs.length+(n===2?1:0))+' detailed answers',unitPlates(n).length+' textbook figures + 2 interactive diagrams',(fs.length+(extraSheets[n]?.length||0))+' formula cards',by('MCQ').length+' MCQs · practice or test',saved.length+' personal items']
 main.innerHTML=`<a class="muted" href="#chapters">← Chapters</a><section class="hero model"><div class="tag">CLASS 12 PHYSICS · UNIT ${String(n).padStart(2,'0')}</div><h1>${title}</h1><div class="actions"><a class="btn primary" href="#${courseUrl(0)}">Study notes →</a><a class="btn ghost" href="#${courseUrl(8)}">Practice test</a></div></section><div class="row"><h2>Chapter sections</h2><span>${xs.filter(x=>state.done.includes(x.id)).length} of ${xs.length} questions completed</span></div><div class="grid unitTiles">${sections.map((name,j)=>`<a class="panel" href="#${courseUrl(j)}"><div class="meta">${icon(['book','list','star','book','formula','formula','play','formula','play','save'][j])} ${String(n).padStart(2,'0')} / ${String(j+1).padStart(2,'0')}</div><h3>${name}</h3><span class="muted">${counts[j]}</span></a>`).join('')}</div>`
 return
 }
 if(i===0){
 const groups=[unitBriefs.filter(v=>v.m===2),unitBriefs.filter(v=>v.m===3),n===2?[...longs,extraPot]:longs]
 courseScreen(i,`Textbook exercises and 2026–27 guide topics · pages ${({2:'21–25',3:'31–37',4:'47–64',5:'65–71',6:'72–85',7:'86–106',8:'107–117',9:'118–131',10:'132–147',11:'148–151'})[n]}. Choose a mark group and open a question.`,`<div class="actions">${groups.map((g,j)=>`<button onclick="markLink(${j})" aria-pressed="${j===0}" class="${j?'':'primary'}">${[2,3,5][j]} marks · ${g.length}</button>`).join('')}<button onclick="document.querySelectorAll('.markGroup:not([hidden]) details').forEach(d=>d.open=true)">Show answers</button></div>${groups.map((g,j)=>`<section class="markGroup" ${j?'hidden':''}>${cards(g)}</section>`).join('')}`)
 }
 if(i===0)briefRoute()
 if(i===2)courseScreen(i,'Selected for recurring exam topics and core concepts. These are revision priorities, not predictions.',cards(important))
 if(i===3)courseScreen(i,'Related questions across 2021–2026. Open the original papers to compare wording. Set A is used for 2021 and 2022.',topics.map(([name,id,refs])=>`<section class="panel"><h3>${name}</h3><div class="actions">${refs.split(' ').map(r=>{
 const [y,p]=r.split(':'),file=y==='2021'?'2021-A':y==='2022'?'May-2022-A':'March-'+y
 return `<a class="btn" href="Physics-${file}.pdf#page=${p}" target="_blank" rel="noopener">${y} · p. ${p} ↗</a>`
 }).join('')}</div>${lessonCard(get(id))}</section>`).join(''))
 if(i===5)courseScreen(i,'Open each step to follow the reasoning, then check the result.',fiveList(longs))
 if(i===4)courseScreen(i,n===11?'Supplementary practice · Original examples beyond the textbook exercises.':'Attempt each problem first. Open it to check the calculation.',nums.map(x=>`<article class="panel"><h3>${x.num}. ${esc(x.q)}</h3>${lessons[x.id].map((t,j)=>`<details class="examQ"><summary>Step ${j+1}</summary><div>${esc(t)}</div></details>`).join('')}${x.answer?'<details class="examQ"><summary>Final answer</summary><div>'+esc(x.answer)+circuitSketch(x.id)+'</div></details>':''}${toolsU(x.id)}</article>`).join(''))
 if(i===6)courseDiagrams(n)
 if(i===7)courseScreen(i,title,`<div class="actions"><button onclick="document.querySelectorAll('.sheetTile').forEach(d=>d.open=true)">Show all</button><button onclick="document.querySelectorAll('.sheetTile').forEach(d=>d.open=false)">Hide all</button><a class="btn" href="#formulas">Search all units</a></div>${sheetHead('Unit '+String(n).padStart(2,'0'))}<div class="sheetGrid">${fs.map(x=>`<details class="sheetTile" open><summary>${sheetTopics.get(x.id)}</summary>${formulaBox(x)}<details class="sheetTools"><summary>Study tools</summary>${toolsU(x.id)}</details></details>`).join('')}</div>`)
 if(i===7&&extraSheets[n])document.querySelector('.sheetGrid').insertAdjacentHTML('beforeend',extraSheets[n].map(([name,math,note])=>`<details open class="sheetTile"><summary>${name}</summary><div class="formulaBox"><div class="waveEq">${waveMath(math)}</div><p>${note}</p></div></details>`).join(''))
 if(i===8)lab()
 if(i===9)courseScreen(i,'Start with the key ideas. Revisit your bookmarks, missed questions and notes below.',`<article class="panel"><h3>Five-minute recall</h3>${cards(important.slice(0,3))}<a class="btn" href="#${courseUrl(7)}">Review formulas →</a></article><h3>My revision list</h3>${saved.map(x=>lessonCard(x)+'<p>'+esc(state.notes?.[x.id]||'')+'</p>').join('')||'<p>Bookmark a question or add a note to see it here.</p>'}`)
}
function showMarks(j){
 document.querySelectorAll('.markGroup').forEach((s,k)=>{s.hidden=k!==j})
 document.querySelectorAll('.course button[aria-pressed]').forEach((b,k)=>{b.classList.toggle('primary',j===k);b.setAttribute('aria-pressed',String(j===k))})
}
function courseDiagrams(n){
 if(n>=4)return waveLab(n)
 const models=n===2?[['Ohm’s law','Resistance (Ω)',1,12,4,'Voltage is fixed at 6 V. Read current from the slope of the I–V line.'],['Metre bridge','Balance length (cm)',10,90,50,'The standard resistance is 10 Ω. The unknown is on the left.']]:[['Magnetic force','Angle to field (°)',0,180,60,'A positive charge of 1 μC moves at 10⁶ m/s in a 1 T field.'],['Field around a wire','Distance (cm)',1,10,5,'The current is 5 A out of the page. The field circles anticlockwise.']]
 courseScreen(6,'Adjust each slider to explore the relationship.',models.map(([title,label,min,max,v,desc],j)=>`<article class="panel"><h3>${title}</h3><p>${desc}</p><label>${label}<input type="range" min="${min}" max="${max}" value="${v}" oninput="updateModel(${j},+this.value)"></label><div id="model${j}"></div></article>`).join(''))
 main.insertAdjacentHTML('beforeend','<h2>Textbook figures</h2><div class="plateGrid">'+atlasGroup(unitPlates(n).join(' '))+'</div>')
 models.forEach((m,j)=>updateModel(j,m[4]))
}
function updateModel(j,v){
 const id=chapter*2+j, angle=v*Math.PI/180
 const line=(a,b,c,d,col='#1851b4')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${col}" stroke-width="3"/>`, label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="#152845">${t}</text>`
 let svg,msg
 if(id===4){
 const y=175-144/v
 svg=line(45,175,315,175)+line(45,175,45,15)+line(45,175,285,y,'#007956')+label(23,25,'I (A)')+label(277,196,'6 V')+label(35,193,'0')+`<circle cx="285" cy="${y}" r="5" fill="#007956"/>`
 msg=`R = ${v} Ω · I = 6 / ${v} = ${(6/v).toFixed(2)} A`
 }else if(id===5){
 const x=20+3*v
 svg=line(20,135,320,135)+line(20,135,20,40)+line(20,40,320,40)+line(320,40,320,135)+line(170,40,170,80)+line(170,80,x,135)+label(93,29,'X')+label(246,29,'10 Ω')+label(185,75,'G')+label(x,158,'J')+label(95,184,v+' cm')+label(247,184,(100-v)+' cm')+`<circle cx="${x}" cy="135" r="5" fill="#bb4819"/>`
 msg=`X = 10 × ${v} / ${100-v} = ${(10*v/(100-v)).toFixed(2)} Ω`
 }else if(id===6){
 const x=155+110*Math.cos(angle),y=145-110*Math.sin(angle)
 svg=line(155,145,312,145)+label(307,167,'B →')+line(155,145,x,y,'#007956')+label(x,y-10,'v')+label(155,190,'θ = '+v+'°')+`<path d="M302 139L312 145L302 151" fill="none" stroke="#1851b4" stroke-width="2"/><path transform="translate(${x} ${y}) rotate(${-v})" d="M-10 -5L0 0L-10 5" fill="none" stroke="#007956" stroke-width="2"/>`
 msg=`F = qvB sin θ = ${Math.sin(angle).toFixed(3)} N${v%180?' · into the page':''}`
 }else{
 const r=8*v
 svg=`<circle cx="155" cy="100" r="${r}" fill="none" stroke="#007956" stroke-width="2"/><circle cx="155" cy="100" r="4" fill="#142954"/>`+line(155,100,155+r,100)+line(155+r,100,155+r,48)+label(155+r,40,'↑ B')+label(270,121,v+' cm')+label(65,101,'I ⊙')
 msg=`B = μ₀I/(2πr) = ${(100/v).toFixed(1)} μT`
 }
 $('#model'+j).innerHTML=`<svg class="courseSvg modelSvg" viewBox="0 0 340 205" role="img" aria-label="${msg}">${svg}</svg><output>${msg}</output>`
}
