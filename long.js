const extraPot={id:'2-Pot',n:2,num:9,kind:'Long',q:'Explain how to measure the internal resistance of a cell using a potentiometer.'}
function longArt(id){
 const blue='#2056ad',red='#b03133',green='#087259'
 const line=(d,c=blue,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const text=(x,y,t,c='#122848')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="15">${t}</text>`
 const circ=(x,y,r,c=blue,fill='white')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" fill="${fill}" stroke-width="2"/>`
 const arrow=(x,y,X,Y,c=green)=>line('M'+x+' '+y+'L'+X+' '+Y,c,2.6)+`<path d="M0 0L-10 -5V5Z" fill="${c}" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})"/>`
 const box=(x,y,s)=>`<rect x="${x-21}" y="${y-12}" width="42" height="24" fill="white" stroke="${blue}" stroke-width="2"/>`+text(x,y+5,s)
 const meter=(x,y,t)=>circ(x,y,15)+text(x,y+5,t)
 const cell=(x,y)=>line(`M${x} ${y-15}v30M${x+8} ${y-8}v16`)+text(x-12,y-10,'+')
 const mag=line('M114 122H200',blue,32)+line('M200 122H286',red,32)+text(133,127,'S','white')+text(267,127,'N','white')+arrow(151,158,249,158)+text(200,179,'Moment m')
 const dot=(x,y)=>circ(x,y,10)+circ(x,y,2,blue,blue)
 let s='',alt=''
 switch(id){
 case '2-Long-1':case '2-Long-2':
 alt='Uniform conductor with conventional current to the right and electron drift to the left'
 s=line('M65 65H335V127H65Z')+arrow(85,36,315,36)+text(200,26,'Field E and current I')+arrow(245,95,145,95,red)+text(195,117,'Electron drift',red)+text(200,153,'Length L')+text(357,102,'A')+line('M65 137v10m0 -5H335m0 -5v10');break
 case '2-Long-3':
 alt='Three series resistors above and three parallel resistors below'
 s=line('M55 38H345M55 133H110V86H290V178H110V133H290M290 133H345')+[100,200,300].map((x,i)=>box(x,38,'R'+(i+1))).join('')+[86,133,178].map((y,i)=>box(200,y,'R'+(i+1))).join('')+text(200,18,'Series')+text(55,118,'Parallel');break
 case '2-Long-4':
 alt='Voltmeter across a cell with a switched load in parallel'
 s=line('M65 165V43H142M150 43H335V165H65M65 103H335')+cell(142,43)+text(145,19,'ε')+box(232,43,'r')+meter(200,103,'V')+box(227,165,'R')+line('M120 165H165','white',6)+line('M117 165L162 145')+text(142,140,'K');break
 case '2-Long-5':
 alt='One current splits into two outgoing currents at a junction'
 s=arrow(55,96,191,96)+arrow(200,96,326,32)+arrow(200,96,326,160)+circ(200,96,4,blue,blue)+text(121,80,'I₁')+text(277,42,'I₂')+text(277,163,'I₃')+text(200,124,'Junction');break
 case '2-Long-6':
 alt='Wheatstone bridge with supply across A and C and galvanometer between B and D'
 s=line('M65 95L200 25L335 95L200 165ZM65 95H335')+meter(200,95,'G')+box(132,60,'P')+box(132,130,'Q')+box(268,60,'R')+box(268,130,'S')+text(200,18,'A +')+text(46,100,'B')+text(355,100,'D')+text(200,184,'C −');break
 case '2-Long-7':
 alt='Metre bridge with unknown X at the left and standard R at the right'
 s=line('M38 114V29H362V114M200 29V64L153 114M38 114V172H194M202 172H362V114')+line('M38 114H362',green,4)+cell(194,172)+meter(199,64,'G')+box(115,29,'X')+box(285,29,'R')+text(22,119,'A')+text(378,119,'B')+text(137,104,'J')+text(96,137,'ℓ')+text(253,137,'100 − ℓ');break
 case '2-Long-8':case '2-Pot':{
 const two=id==='2-Long-8'
 alt=two?'Potentiometer primary circuit and two-way selector for two test cells':'Potentiometer with a switched load across the test cell'
 s=line('M39 85V31H127M135 31H360V85M39 85V175H102M110 175H162M39 127H102M110 127H162M211 150H283V85')+line('M39 85H360',green,4)+cell(127,31)+box(247,31,'Rh')+cell(102,127)+text(109,109,two?'ε₁':'ε')+meter(249,150,'G')+text(22,89,'A')+text(377,89,'B')+text(284,77,'J')
 s+=two?cell(102,175)+text(107,156,'ε₂')+line('M211 150L162 127')+circ(162,127,3)+circ(162,175,3)+text(196,180,'Key'):line('M162 127H211V175H181M162 175L180 161')+box(106,175,'R')+text(169,155,'K')
 break}
 case '3-Long-1':
 alt='Earth’s field resolved into horizontal and downward components'
 s=arrow(64,30,320,30)+arrow(64,30,64,158)+arrow(64,30,320,158,blue)+line('M320 30V158H64','#94a3b8')+line('M121 30Q121 46 115 55',red)+text(140,54,'δ',red)+text(323,22,'Bₕ')+text(38,162,'Bᵥ')+text(209,121,'B');break
 case '3-Long-2':
 alt='Perpendicular distance a and displacement r from the current element to P'
 s=arrow(33,146,367,146)+line('M195 146V27L299 146')+line('M288 146H310',red,6)+text(195,21,'P')+text(178,91,'a')+text(195,169,'O')+text(268,79,'r')+text(295,169,'dx')+text(242,137,'x')+text(357,131,'I')+text(208,68,'θ');break
 case '3-Long-3':
 alt='Axial point P, radius R and element distance r for a circular coil'
 s='<ellipse cx="116" cy="96" rx="40" ry="74" fill="none" stroke="#2056ad" stroke-width="3"/>'+line('M116 22V96H333Z')+text(100,65,'R')+text(116,118,'O')+text(349,102,'P')+text(225,116,'x')+text(224,48,'r')+circ(116,22,4)+text(151,24,'dℓ');break
 case '3-Long-4':
 alt='The two magnetic poles experience equal and opposite forces in the uniform field'
 s=arrow(50,28,350,28)+text(200,21,'B')+line('M122 143L278 65',blue,13)+arrow(122,143,43,143,red)+arrow(278,65,357,65,red)+text(116,166,'S')+text(277,52,'N')+text(64,128,'pB')+text(341,90,'pB')+line('M200 104H285','#64748b')+text(257,99,'θ');break
 case '3-Long-5':case '3-Long-6':
 alt=id.endsWith('-5')?'Axial observation point beyond the north pole':'Equatorial point above the centre of the magnet'
 s=mag+(id.endsWith('-5')?line('M200 99V58H357V122M286 122H357')+text(280,47,'r')+text(356,142,'P')+arrow(335,95,387,95):line('M114 105L200 32L286 105M200 32V106')+text(200,23,'P')+text(189,76,'r')+text(135,65,'d')+arrow(167,32,100,32));break
 case '3-Long-7':
 alt='Anticlockwise magnetic field around current coming out of the page'
 s=circ(194,96,72)+dot(194,96)+line('M204 96H266')+arrow(266,96,266,48)+text(236,115,'r')+text(293,96,'P')+text(281,43,'B')+text(167,100,'I');break
 case '3-Long-8':
 alt='Two semicircular dees separated by a narrow gap with perpendicular magnetic field'
 s=line('M192 16A72 72 0 0 0 192 160ZM208 16A72 72 0 0 1 208 160Z')+text(154,96,'D₁')+text(246,96,'D₂')+text(200,186,'Gap')+dot(323,75)+text(322,109,'B out')+line('M120 88H60V166H340V88H280')+meter(85,166,'~');break
 case '3-Long-9':
 alt='Needle along the resultant of two perpendicular magnetic fields'
 s=arrow(75,156,315,156)+arrow(75,156,75,28)+arrow(75,156,315,28,blue)+line('M75 28H315V156','#94a3b8')+text(50,37,'B')+text(332,161,'Bₕ')+text(248,51,'Resultant')+text(150,141,'θ');break
 case '3-Long-10':
 alt='End view of the coil with opposite currents and a pair of forces'
 s=arrow(47,27,354,27)+text(200,20,'B')+line('M142 150L258 56')+dot(142,150)+circ(258,56,10)+text(258,61,'×')+arrow(142,139,142,70,red)+arrow(258,67,258,136,red)+arrow(200,103,250,165)+text(277,175,'Normal')+text(120,83,'F')+text(278,120,'F');break
 case '3-Long-11':
 alt='Ammeter shunt in parallel and voltmeter resistance in series'
 s=line('M43 56H357M110 56V99H290V56M43 159H357')+meter(200,56,'G')+box(200,99,'S')+meter(142,159,'G')+box(246,159,'R')+text(200,24,'Ammeter')+text(200,135,'Voltmeter');break
 case '3-Long-12':
 alt='Long solenoid in cross section with rectangular integration path'
 for(let x=40;x<=360;x+=32)s+=dot(x,62)+circ(x,144,10)+text(x,149,'×')
 s+=line('M87 20H311V102H87Z',red)+arrow(110,102,285,102)+text(200,94,'B')+text(202,42,'Outside')+text(200,178,'⊙ out of page      × into page');break
 case '3-Long-13':
 alt='Two upward currents and their mutually attractive forces'
 s=arrow(110,158,110,28)+arrow(290,158,290,28)+arrow(110,98,177,98,red)+arrow(290,98,223,98,red)+text(90,36,'I₁')+text(310,36,'I₂')+text(146,86,'F')+text(255,86,'F')+line('M110 167H290')+text(200,183,'d');break
 case '3-Long-14':case '3-Long-16':
 alt='Field into the page, motion or conventional current rightward, force upwards'
 for(let x=60;x<=340;x+=40)for(let y of [35,83,131])if(x!==180&&x!==220)s+=text(x,y,'×','#68809c')
 s+=arrow(121,111,291,111)+arrow(201,111,201,28,red)+text(210,20,'F')+text(306,115,id.endsWith('14')?'v (+q)':'I')+text(200,175,'×   Magnetic field into the page');break
 case '3-Long-15':
 alt='Schematic broad and narrow magnetic hysteresis loops'
 s=arrow(35,98,365,98)+arrow(200,176,200,12)+line('M65 154C235 154 205 42 335 42C165 42 195 154 65 154',red,3)+line('M65 154C274 154 126 42 335 42C144 42 256 154 65 154',green,3)+text(378,102,'H')+text(184,18,'B')+text(87,35,'Hard',red)+text(302,160,'Soft',green);break
 case '3-Long-17':
 alt='Moving coil around a soft iron core between curved pole pieces'
 s=line('M55 42H135Q96 103 135 164H55ZM345 42H265Q304 103 265 164H345Z')+circ(200,103,40,blue,'#dce7fb')+line('M144 48H256V158H144ZM200 48V20L245 9',red,3)+text(84,109,'N')+text(316,109,'S')+text(200,99,'Soft iron')+text(200,117,'core')+text(200,180,'Moving coil',red)+text(293,19,'Pointer');break
 }
 return `<svg viewBox="0 0 400 192" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`
}
function fiveData(x){
 const v=extended[x.id]
 return {...v,art:modernPanels[x.id]||atlasGroup(longPlates[x.id])||longArt(x.id)}
}
function fiveAnswer(x){
 const v=fiveData(x)
 return '<div class="answer fiveBody">'+noteBody(v)+(x.f&&page!=='formulas'?'<details><summary>Formula sheet</summary>'+formulaBox(x)+'</details>':'')+'</div>'
}
function fiveList(longs){
 const all=chapter===2?[...longs,extraPot]:longs
 return all.map(x=>{
 const v=fiveData(x)
 return `<article class="panel fiveBody"><h3>${x.num}. ${esc(x.q)}</h3><div class="studyArt">${v.art}</div>
 <div class="actions"><button onclick="this.closest('article').querySelectorAll('.stage').forEach(d=>d.open=true)">Show all steps</button><button onclick="this.closest('article').querySelectorAll('.stage').forEach(d=>d.open=false)">Hide steps</button></div>
 ${v.steps.map((s,j)=>`<details class="examQ stage"><summary>${j+1} · ${s.title}</summary><div>${workedSteps({steps:[s]})}</div></details>`).join('')}
 <p class="guideTip"><b>Check</b> · ${v.tip}</p>${x===extraPot?'':toolsU(x.id)}</article>`
 }).join('')
}
function fiveCard(){
 return `<details class="examQ"><summary><span>5 marks · Q9</span> ${extraPot.q}</summary><div>${fiveAnswer(extraPot)}<div class="actions"><button onclick="this.closest('.examQ').classList.add('printMe');window.print()">Print</button></div></div></details>`
}
