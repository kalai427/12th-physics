const briefIndex=new Map(briefs.map(x=>[x.id,x]))
// Reuse the same labelled apparatus when a short question leads into a full derivation.
const apparatus={
 current:['2-Long-5','At the junction I₁ = I₂ + I₃.'],drift:['2-Long-1','The negative electron charge reverses the drift direction.'],wire:['2-Long-2','A is the area of the end face. L is the wire length.'],cell:['2-Long-4','ε is the emf. The internal resistance r is in series with the cell.'],bridge:['2-Long-7','Measure ℓ from A to J. Interchange X and R for a second reading.'],network:['2-Long-3','Series has one path. Parallel branches share both endpoints.'],ampere:['3-Long-7','The dot shows current out of the page. The field circulates anticlockwise.'],cyclo:['3-Long-8','The voltage reverses as the ion returns to the gap between D₁ and D₂.'],wires:['3-Long-13','Equal upward currents attract. The separation is d.'],conductor:['3-Long-16','Field into the page and current to the right give an upward force.'],meters:['3-Long-11','Shunt S bypasses the coil. Series resistor R limits the coil current.'],tangent:['3-Long-9','Measure θ from the horizontal field Bₕ to the resultant.'],galv:['3-Long-17','The coil turns in a radial field between the shaped poles.'],solenoid:['3-Long-12','Inside a long coil the field is nearly uniform.'],dipole:['3-Long-4','The two opposite forces form a couple.'],force:['3-Long-14','For a positive charge moving right, a field into the page gives an upward force.'],coil:['3-Long-3','P lies on the axis, distance x from the centre O.']
}
function quickFigure(k){
 const navy='#152c50',blue='#1556ad',red='#ae3034',green='#006753'
 const txt=(x,y,t,c=navy)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="15" font-weight="500">${t}</text>`
 const line=(d,c=blue,w=2.3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`
 const arr=(x,y,X,Y,c=green)=>line(`M${x} ${y}L${X} ${Y}`,c,2.7)+`<path d="M0 0L-10 -5V5Z" fill="${c}" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})"/>`
 const dot=(x,y,r=4,c=blue,b=c)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" fill="${b}" stroke-width="2"/>`
 const box=(x,y,t,w=56,c=blue)=>`<rect x="${x-w/2}" y="${y-14}" width="${w}" height="28" fill="white" stroke="${c}" stroke-width="2"/>`+txt(x,y+5,t)
 const meter=(x,y,t)=>dot(x,y,17,navy,'white')+txt(x,y+5,t)
 const cell=(x,y)=>line(`M${x} ${y-16}v32M${x+8} ${y-8}v16`,navy)+txt(x-11,y-10,'+')
 const ring=(x,y)=>line(`M${x-5} ${y-5}l10 10m-10 0l10 -10`,navy)
 const cross=Array.from({length:6},(_,i)=>ring(50+i*60,65)+ring(50+i*60,117)).join('')
 let s='',cap=''
 if(apparatus[k]){const [id,t]=apparatus[k];return [longArt(id),t]}
 const plots={
 ohm:['I','V','M54 147L330 29','Slope = R','V against I for an ohmic resistor at fixed temperature.'],
 nonohm:['I','V','M54 147L316 26','Ohmic','Compare the straight line with a curved non-ohmic characteristic.'],
 temp:['T','R','M54 129L330 36','Positive slope','A metal’s resistance rises approximately linearly over a small temperature range.'],
 ntc:['T','R','M69 25C95 120 193 132 339 138','Negative slope','In an NTC thermistor, rising temperature lowers resistance.'],
 super:['T','R','M54 147H182V85L326 33','Normal state','Below the transition temperature the DC resistance falls to zero.'],
 curie:['T','χ','M88 22C110 101 170 120 337 132','χ = C / T','Susceptibility decreases as absolute temperature increases.'],
 weiss:['T','1/χ','M149 147L311 27','Slope = 1/C','The extrapolated intercept gives the Curie temperature.'],
 gradient:['ℓ','V','M54 147L331 32','Slope = k','The drop per metre is constant along a uniform potentiometer wire.'],
 power:['t','W','M54 147L337 29','Slope = P','For constant power, the slope of energy against time gives the power.'],
 heat:['I','H','M54 147Q190 147 317 22','H ∝ I²','For fixed R and t, twice the current produces four times the heat.']
 }
 if(plots[k]){
 const [x,y,d,t,c]=plots[k];cap=c
 s=arr(54,147,355,147,navy)+arr(54,147,54,15,navy)+txt(374,153,x)+txt(27,25,y)+line(d,blue,3)+txt(['ntc','curie','super'].includes(k)?263:133,k==='super'?23:46,t,blue)
 if(k==='nonohm')s+=line('M54 147Q94 56 337 54',red,3)+txt(254,83,'Non-ohmic',red)
 if(['super','weiss'].includes(k))s+=txt(k==='super'?182:149,169,'T꜀')
 }else switch(k){
 case 'area':
 s=line('M78 46H302V136H78Z')+'<ellipse cx="302" cy="91" rx="24" ry="45" fill="#d3e9ff" stroke="#1859ac" stroke-width="2"/>'+txt(302,96,'A')+arr(111,92,245,92)+txt(176,77,'Current I')+line('M78 143v15m0 -7H302m0 -8v15')+txt(188,171,'Drift distance = vᵈ Δt')
 cap='The shaded face is perpendicular to the flow. Count carriers in the swept volume.';break
 case 'thermo':case 'peltier':
 s=line('M55 96V41H345M345 41V96',red,3)+line('M55 96V146H345M345 146V96',blue,3)+txt(200,26,'Metal A')+txt(283,171,'Metal B')+dot(55,96,6,red)+dot(345,96,6,blue)+txt(100,87,'Hot',red)+txt(295,87,'Cold',blue)+(k==='thermo'?meter(200,146,'V'):cell(196,146)+line('M196 146H204','#f3f7ff',5)+cell(196,146))
 cap=k==='thermo'?'Two junction temperatures produce a voltage measured by V.':'A supply drives the current. Reverse it to interchange the hot and cold junctions.';break
 case 'thomson':
 s=arr(62,35,335,35)+txt(194,21,'Conventional current')+line('M48 85H200',blue,12)+line('M200 85H352',red,12)+txt(47,116,'Cold',blue)+txt(351,116,'Hot',red)+txt(200,145,'Positive coefficient · heat absorbed')
 cap='One conductor has a temperature gradient. A negative coefficient reverses the indicated heat exchange.';break
 case 'branches':case 'fuse':
 s=line('M65 32V145H335V32H65')+box(65,89,'V')+box(335,90,'Load',64)
 if(k==='branches')s+=line('M200 32V145')+box(200,89,'Load 1',72)+box(335,90,'Load 2',72)
 else s+=box(196,32,'Fuse',76,red)+arr(244,32,307,32)
 cap=k==='branches'?'Both loads share the supply voltage V.':'The fuse and load carry the same current.';break
 case 'pot':
 s=line('M42 85V27H131M139 27H356V85M42 85V147H125M133 147H264V85')+line('M42 85H356',green,4)+cell(131,27)+cell(125,147)+meter(202,147,'G')+box(245,27,'Rh')+txt(25,90,'A')+txt(374,90,'B')+txt(264,74,'J')+txt(145,108,'ℓ = AJ')+txt(76,174,'Test cell')
 cap='Rh sets the primary current. At balance the galvanometer G reads zero.';break
 case 'cells':
 s=line('M31 96H74M82 96H125M133 96H174M220 96H246V61H288M296 61H344V131H296M288 131H246V96M344 96H374')+cell(74,96)+cell(125,96)+cell(288,61)+cell(288,131)+txt(106,28,'Series')+txt(295,28,'Parallel')+txt(106,162,'2ε, 2r')+txt(295,162,'ε, r/2')
 cap='Two identical cells. Series adds emfs, while parallel reduces internal resistance.';break
 case 'flux':
 s=line('M57 136H291L354 92H120Z')+arr(197,114,197,18)+arr(197,114,311,28,red)+txt(153,26,'Normal')+txt(325,29,'B',red)+line('M197 62Q222 62 239 82')+txt(220,60,'θ')+txt(195,159,'Surface area A')
 cap='Measure θ from the normal. A field along the normal gives maximum flux.';break
 case 'magnet':case 'poles':
 for(let x of k==='magnet'?[200]:[102,298])s+=box(x-34,83,'S',68)+box(x+34,83,'N',68,red)
 if(k==='magnet')s+=arr(132,123,268,123)+txt(200,146,'Moment m')+txt(200,53,'Magnetic length 2ℓ')
 else s+=arr(151,47,191,47)+arr(249,47,209,47)+txt(200,126,'Unlike poles attract')
 cap=k==='magnet'?'The internal moment points from south to north.':'For two ideal poles, doubling separation reduces the force to one quarter.';break
 case 'element':
 s=arr(40,143,350,143)+line('M102 143H151',red,7)+arr(125,143,271,35)+txt(128,170,'I dℓ')+txt(177,79,'r')+txt(277,24,'P')+txt(188,134,'α')+dot(296,59,10,blue,'white')+dot(296,59,2)
 cap='The field at P points out of the page. The angle α is measured from the current element.';break
 case 'helix':
 s=arr(26,94,373,94)+txt(334,74,'B')+line('M'+Array.from({length:241},(_,i)=>[36+1.27*i+21*Math.sin(i*Math.PI/40),91-48*Math.cos(i*Math.PI/40)].join(' ')).join('L'),blue,2.5)+txt(200,175,'Advance along the field')
 cap='The parallel velocity advances the centre of the circular motion along B.';break
 case 'domains':case 'material':case 'classes':
 if(k==='classes'){
 s=arr(109,23,287,23)+txt(312,28,'B')
 ;['Dia','Para','Ferro'].forEach((t,i)=>{let x=76+123*i;s+=box(x,89,'',103)+txt(x,136,t);s+=i===0?arr(x+18,89,x-18,89,red):arr(x-17,89,x+17+17*(i-1),89)})
 cap='Net induced or aligned moments relative to the applied field. Arrow lengths are schematic.'
 }else{
 for(let i=0;i<6;i++){let x=49+i%3*48,y=70+Math.floor(i/3)*42,a=i*1.9;s+=arr(x-14*Math.cos(a),y-14*Math.sin(a),x+14*Math.cos(a),y+14*Math.sin(a),blue)+arr(x+189,y,x+222,y)}
 s+=txt(95,148,'Before')+txt(302,148,'In a strong field')+arr(238,25,351,25)+txt(218,30,'H')
 cap='In this ferromagnet, alignment produces a large net magnetic moment.'
 }break
 case 'earth':
 s=arr(70,146,70,23)+arr(70,146,149,45,blue)+txt(70,17,'True north')+txt(148,33,'Magnetic N')+txt(89,92,'D')+arr(219,49,359,49)+arr(219,49,352,133,blue)+txt(297,32,'Horizontal')+txt(274,67,'δ')+txt(369,146,'B')+txt(94,172,'Top view')+txt(292,172,'Side view')
 cap='Declination is measured horizontally. Dip is measured in the magnetic meridian.';break
 case 'ammeter':case 'shunt':case 'voltmeter':
 s=line('M38 89H362')+meter(146,89,k==='ammeter'?'A':'G')+arr(48,89,97,89)+txt(69,75,'I')
 if(k==='shunt')s+=line('M110 89V143H289M289 143V89')+box(199,143,'S')+txt(203,124,'I − Iɢ')+txt(146,58,'Iɢ')
 else s+=box(257,89,k==='ammeter'?'Load':'R')+txt(203,140,k==='ammeter'?'One series path':'Series multiplier')
 cap=k==='shunt'?'The shunt shares the same voltage as the galvanometer.':k==='ammeter'?'The meter reads the current through the load.':'G and R carry the same full-scale current.';break
 case 'meissner':
 for(let y of [49,90,131])s+=arr(25,y,160,y,blue)
 s+=dot(94,90,32,green,'none')+dot(293,90,32,green,'#e0f6ed')+line('M207 77C245 77 233 34 293 34S340 77 380 77M207 103C245 103 233 146 293 146S340 103 380 103')+txt(293,95,'B ≈ 0')+txt(94,171,'Normal')+txt(293,171,'Meissner state')
 cap='Below the transition, a weak field is excluded from the bulk.';break
 case 'orbit':
 s='<ellipse cx="195" cy="92" rx="99" ry="30" stroke="#1556ad" stroke-width="2" fill="none"/>'+dot(262,70,6,red)+txt(281,64,'e⁻')+arr(195,92,195,15)+arr(195,92,195,167,red)+txt(218,24,'L')+txt(218,158,'μ',red)
 cap='For an electron the orbital magnetic moment and angular momentum are antiparallel.';break
 case 'loop':case 'remanence':case 'coercive':
 s=arr(26,91,367,91,navy)+arr(199,164,199,15,navy)+txt(379,96,'H')+txt(181,22,'B')+line('M49 149C119 149 129 149 149 91S209 33 349 33C279 33 269 33 249 91S189 149 49 149Z',blue,3)
 if(k==='loop')s+=line('M49 149C166 149 177 144 188 91S259 33 349 33C232 33 221 38 210 91S139 149 49 149Z',red,2)+txt(96,36,'Hard',blue)+txt(284,151,'Soft',red)
 else if(k==='remanence')s+=dot(199,40,5,red)+txt(224,60,'Bᵣ',red)
 else s+=dot(149,91,5,red)+txt(126,78,'−Hc',red)
 cap=k==='loop'?'A wider loop means greater energy loss per cycle at comparable peak flux density.':k==='remanence'?'Read the B intercept at zero applied field.':'Read the magnitude of the reverse field where B reaches zero.';break
 case 'scale':
 s=line('M80 77Q200 9 320 77')+arr(200,151,200,47,red)+txt(200,173,'Deflection = 10 divisions')
 for(let i=0;i<=20;i++){let x=80+i*12,y=77-136*i/20*(1-i/20);s+=line('M'+x+' '+y+'v'+(i%5?6:12));if(!(i%5))s+=txt(x,y-9,i)}cap='Divide the applied current by the number of divisions.';break
 case 'selector':
 s=cross+line('M35 31H363',red,5)+line('M35 151H363',blue,5)+txt(196,20,'+     +     +     +     +',red)+txt(196,172,'−     −     −     −     −',blue)+arr(49,91,334,91)+dot(196,91,5)+arr(196,91,196,39,blue)+arr(196,91,196,143,red)+txt(138,53,'qvB',blue)+txt(140,140,'qE',red)+txt(313,82,'v')
 cap='For a positive charge moving right, B points into the page (×). The two forces cancel at v = E/B.';break
 }
 return [`<svg viewBox="0 0 400 182" role="img" aria-label="${esc(cap)}">${s}</svg>`,cap]
}
function briefAnswer(v){
 const figures=modernPanels[v.id]||atlasGroup(briefPlates[[v.n,v.m,v.num].join("-")]||briefPlates[v.fig])
 if(figures)return `<div class="answer fiveBody briefBody">${figures}${workedSteps(v)}</div>`
 const [art,cap]=quickFigure(v.fig)
 return `<div class="answer fiveBody briefBody"><figure class="studyArt">${art}<figcaption>${cap}</figcaption></figure>${workedSteps(v)}</div>`
}
function briefCard(v){
 return `<details class="examQ" id="short-${v.m}-${v.num}"><summary><span class="topicLabel">${v.m} MARKS · Q${v.num}</span> ${esc(v.q)}</summary><div>${briefAnswer(v)}${toolsU(v.id)}</div></details>`
}
function briefRoute(){
 const [, , ,mark,num]=location.hash.split('/'), j=[2,3,5].indexOf(+mark)
 showMarks(j<0?0:j)
 if(num){
 const d=document.getElementById('short-'+mark+'-'+num)
 if(d){d.open=true;requestAnimationFrame(()=>d.scrollIntoView({block:'start'}))}
 }
}
function markLink(j){
 const hash='#lab/'+chapter+'/notes/'+[2,3,5][j]
 history.replaceState(null,'',hash)
 showMarks(j)
}
function briefSaved(key){
 if(!key||chapter||page==='formulas')return
 const items=briefs.filter(v=>v.id.startsWith('note-')&&state[key].includes(v.id)&&v.q.toLowerCase().includes(search))
 if(items.length)$('#collection').insertAdjacentHTML('beforeend','<section class="panel"><h3>Study notes · Units 2–11</h3>'+items.map(v=>`<a class="noteLink" href="#lab/${v.n}/notes/${v.m}/${v.num}">Unit ${v.n} · ${v.m} marks · Q${v.num} · ${esc(v.q)} →</a>`).join('')+'</section>')
}
