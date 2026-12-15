const plates={
'2.2':'Charges crossing a section of area A',
'2.3':'Conventional current and electron flow',
'2.4':'Electron collisions and net drift',
'2.5':'Drift through a cylindrical conductor',
'2.7':'Electric field and current in a uniform wire',
'2.8':'Ohmic and non-ohmic characteristics',
'2.9':'Resistors in series','2.10':'Resistors in parallel',
'2.14':'Semiconductor resistivity versus temperature',
'2.15':'Current through a load resistor',
'2.20':'Cell voltage with and without a load',
'2.21':'Cells in series','2.22':'Cells in parallel',
'2.23':'Current entering and leaving a junction',
'2.24':'Voltage changes across resistors and cells',
'2.25':'Wheatstone bridge','2.26':'Metre bridge and jockey',
'2.27':'Potentiometer at balance','2.28':'Comparing two cell emfs',
'2.29':'Measuring internal resistance with a potentiometer',
'2.31':'Fuse wire and carrier','2.35':'Seebeck effect in a thermocouple',
'2.36':'Peltier heating and cooling','2.37':'Positive and negative Thomson effects',
'3.4':'Geographic and magnetic meridians','3.5':'Magnetic dip below the horizontal',
'3.6':'Pole separation of a bar magnet','3.8':'Magnetic flux through a tilted surface',
'3.9':'Uniform magnetic field','3.11':'Attraction and repulsion of magnets',
'3.12':'Separation between magnetic poles','3.13':'Field on the axial line',
'3.14':'Field on the equatorial line','3.15':'Resolving the two pole fields',
'3.16':'Torque on a magnet in a uniform field','3.18':'Flux expulsion below the critical temperature',
'3.19':'Curie law for paramagnets','3.20':'Domain alignment in an external field',
'3.21':'Magnetisation of iron','3.22':'Curie–Weiss susceptibility',
'3.23':'Hysteresis, retentivity and coercivity','3.24':'Soft and hard steel hysteresis loops',
'3.30':'Field due to a current element','3.32':'Geometry of a long straight wire',
'3.33':'Magnetic field on the axis of a circular coil','3.35':'Compass deflection in perpendicular fields',
'3.37':'Amperian path around a wire','3.41':'Amperian path through a solenoid',
'3.44':'Magnetic force on positive and negative charges','3.46':'Helical motion in a uniform field',
'3.48':'Crossed fields in a velocity selector','3.50':'Cyclotron and spiral path of protons',
'3.51':'Force on a current-carrying conductor','3.52':'Fleming’s left-hand rule',
'3.53':'Fields around parallel wires','3.54':'Attraction between parallel currents',
'3.57':'Torque on a rectangular coil','3.59':'Moving-coil galvanometer',
'3.61':'Ammeter with a parallel shunt','3.62':'Voltmeter with series resistance'
}
const plateHints={'2.8':'Here I is vertical, so the straight line has slope 1/R. With V vertical, the slope is R.','2.23':'For the five branches shown, I₁ + I₂ = I₃ + I₄ + I₅.','2.25':'At balance, P/Q = R/S. The galvanometer connects B and D.','2.26':'P and Q are the left and right gap resistances.','3.5':'I denotes the angle of dip.','3.35':'θ is measured from the horizontal component of Earth’s field.'}
const briefPlates={current:'2.3',area:'2.2',drift:'2.4',ohm:'2.8',nonohm:'2.8',wire:'2.7',power:'2.15',cell:'2.20',thermo:'2.35',thomson:'2.37',peltier:'2.36',ntc:'2.14',bridge:'2.26',fuse:'2.31',branches:'2.10',network:'2.9 2.10',cells:'2.21 2.22',pot:'2.27',force:'3.44',flux:'3.8',magnet:'3.6',poles:'3.12',element:'3.30',ampere:'3.37',loop:'3.23',earth:'3.4 3.5',cyclo:'3.50',wires:'3.54',conductor:'3.52',helix:'3.46',domains:'3.20',meters:'3.61 3.62',meissner:'3.18',curie:'3.19',weiss:'3.22',remanence:'3.23',coercive:'3.23',tangent:'3.35',galv:'3.59',solenoid:'3.41',selector:'3.48',dipole:'3.16',shunt:'3.61',voltmeter:'3.62',coil:'3.57','2-2-4':'2.7','2-3-1':'2.23 2.24','2-3-5':'2.5','3-2-1':'3.9','3-3-8':'3.24','3-3-9':'3.51'}
const longPlates={'2-Pot':'2.29'}
;['2.5','2.7','2.9 2.10','2.20','2.23 2.24','2.25','2.26','2.28'].forEach((s,i)=>longPlates['2-Long-'+(i+1)]=s)
;['3.4 3.5','3.32','3.33','3.16','3.13','3.14 3.15','3.37','3.50','3.35','3.57','3.61 3.62','3.41','3.53 3.54','3.44','3.24','3.51','3.59'].forEach((s,i)=>longPlates['3-Long-'+(i+1)]=s)
function unitPlates(n){return Object.keys(plates).filter(k=>k.startsWith(n+'.'))}
function atlasGroup(ids){
 return ids?ids.split(' ').map(k=>`<figure class="bookPlate"><img loading="lazy" src="plates/${k}.png" alt="${plates[k]}" onclick="openPlate('${k}')"><figcaption><strong>${k.startsWith('11.')?'Unit 11':k==='6.rainbow'?'Unit 6':'Fig. '+k}</strong> ${plates[k]}<small>Tamil Nadu Class 12 Physics · Vol. ${parseInt(k,10)>5?'II':'I'}</small>${plateHints[k]?'<small>'+plateHints[k]+'</small>':''}<button type="button" onclick="openPlate('${k}')" aria-label="Enlarge figure ${k}">Enlarge</button></figcaption></figure>`).join(''):''
}
function openPlate(k){
 dialog.className='plateView'
 dialog.innerHTML=`<div class="actions"><button onclick="dialog.close()">Close</button><label>Zoom <input type="range" min="100" max="300" step="25" value="100" oninput="dialog.querySelector('img').style.width=this.value+'%'"></label></div><h3>${k.startsWith('11.')?'Unit 11':k==='6.rainbow'?'Unit 6':'Fig. '+k} · ${plates[k]}</h3><div class="plateScroll"><img src="plates/${k}.png" alt="${plates[k]}"></div>`
 dialog.showModal()
}
