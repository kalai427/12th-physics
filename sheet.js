const sheetNames = [
 ...examples.map(e=>e[0]),
 ...`Current density|Drift velocity and mobility|Microscopic Ohm’s law|Macroscopic Ohm’s law|Resistivity|Temperature coefficient|Power and energy|Electric power|Joule heating|Internal resistance|Potentiometer
Magnetic flux|Susceptibility|Permeability|Ampère’s law|Cyclotron resonance|Velocity selector|Magnetic needle torque|Straight conductor|Coil torque|Long solenoid|Parallel currents|Force on a conductor
Faraday’s law|Self-inductance|RMS current|Resonance|Power factor|Motional EMF|Solenoid inductance|Inductor energy|Rotating coil|Transformer|Phase angle|Average AC power
Displacement current|Electromagnetic waves
Spherical mirror|Optical path|Snell’s law|Critical angle|Lens equation|Lens magnification|Lens power|Lenses in contact|Mirror equation|Lens maker’s formula|Prism deviation
Phase and path difference|Fringe width|Fresnel distance|Malus’ law|Brewster’s law|Interference intensity|Single-slit minima|Grating maxima
Work function|de Broglie wavelength|Stopping potential|Planck’s energy quanta|Photoelectric equation|Electron wavelength
Bohr model|Nuclear density|Binding energy|Mean life|Half-life|Activity|Hydrogen energy levels|Radioactive decay
Barkhausen conditions|NPN transistor|Transmission bandwidth|Common emitter|De Morgan’s laws
Nanometre`.split(/[|\n]/)
]
const sheetTopics=new Map(bank.filter(x=>x.f).map((x,i)=>[x.id,sheetNames[i]]))
function sheetHead(name){
 return `<div class="sheetHead"><strong>Physics</strong><span>${name}</span><small>Class 12</small></div>`
}
function sheetGrid(list,unit=false,extraTiles=''){
 return '<div class="sheetGrid">'+list.map(x=>{
 const j=forms.indexOf(x)
 const body=unit?`<p class="worked"><b>Example</b> · ${examples[j][1]}</p><details class="sheetTools"><summary>Study tools</summary>${toolsU(x.id)}</details>`:
 `<details class="sheetTools" ${expanded.has(x.id)?'open':''}><summary>Question &amp; study tools</summary>${card(x,0,true)}</details>`
 return `<details open class="sheetTile ${unit?'fxU':''}"><summary>${sheetTopics.get(x.id)}</summary>${formulaBox(x)}${body}</details>`
 }).join('')+extraTiles+'</div>'
}
function referenceSheet(list,supplements=[]){
 return chapters.map((name,i)=>{
 const group=list.filter(x=>x.n===i+1)
 const extras=supplements.filter(x=>x.n===i+1)
 const tiles=extras.map(x=>`<details open class="sheetTile"><summary>${esc(x.title)}</summary><div class="formulaBox"><div class="waveEq">${waveMath(x.math)}</div><p>${esc(x.note)}</p></div></details>`).join('')
 return group.length||extras.length?`<section class="sheetSection">${sheetHead('Unit '+String(i+1).padStart(2,'0')+' · '+name)}${sheetGrid(group,false,tiles)}</section>`:''
 }).join('')+'<div class="sheetFoot">Pozhil Tuition Centre · Class 12 Physics</div>'
}
function electroSheet(){
 main.innerHTML=barU()+`<section class="electroSheet"><div class="row"><h2>Formula Sheet</h2>${printU}</div>
 <div class="actions"><input type="search" aria-label="Find a formula" placeholder="Find a formula" oninput="filterSheet(this.value)">
 <button onclick="showSheet(true)">Show all</button><button onclick="showSheet(false)">Hide all</button><button onclick="flashU()">Quiz me</button>
 <a download class="btn" href="Electrostatics-A4.pdf">Download A4 PDF ↓</a><a download class="btn" href="Unit1-Formulas.pdf">Large-print PDF ↓</a></div>
 <p class="muted">Use k = 1/(4πε₀) in vacuum. Hide the formulas to practise recall.</p>
 <p id="emptySheet" hidden>No matching formulas. Try another term.</p>
 ${sheetHead('Unit 01 · Electrostatics')}${sheetGrid(forms,true)}
 <div class="sheetFoot">Pozhil Tuition Centre · Class 12 Physics</div></section>`
}
function showSheet(open){document.querySelectorAll('.fxU').forEach(d=>d.open=open)}
function filterSheet(value){
 const term=value.toLowerCase().trim()
 let count=0
 document.querySelectorAll('.fxU').forEach((d,i)=>{
 d.hidden=!(d.textContent+' '+forms[i].f).toLowerCase().includes(term)
 if(!d.hidden)count++
 })
 $('#emptySheet').hidden=!!count
 $('[role=status]').textContent=count+' formulas'
}
