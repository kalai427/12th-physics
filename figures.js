function sketch(id){
 const path=(d,c='#183968')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
 const t=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="#162c51" text-anchor="middle" font-size="15" font-family="Arial,sans-serif">'+s+'</text>'
 const circle=(x,y,r=4,fill='#245ada')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="#245ada" stroke-width="2"/>'
 const curve=d=>path(d,'#175ae3'),axis=()=>path('M45 12V148H398M39 20L45 12L51 20M388 142L398 148L388 154')
 let s=''
 switch(id){
 case '1-MCQ-1': s=path('M60 87H360M210 30V144M202 39L210 30L218 39M202 135L210 144L218 135M130 79L119 87L130 95M290 79L301 87L290 95')+circle(60,87,10)+circle(360,87,10)+circle(210,87,10,'#ff815f')+t(60,64,'−q')+t(360,64,'−q')+t(170,66,'+q at P')+t(118,116,'A₁')+t(302,116,'A₂')+t(210,19,'B₁')+t(210,163,'B₂');break
 case '1-MCQ-14':s=path('M75 140L133 82M148 67L210 20L272 67M287 82L345 140H220M200 140H75M123 72L143 92M138 57L158 77M262 77L282 57M277 92L297 72M200 125V155M220 125V155')+t(55,146,'A')+t(230,21,'B')+t(366,146,'C')+t(91,57,'2 μF')+t(329,57,'2 μF')+t(210,116,'1 μF');break
 case '1-Problem-3':s=curve('M210 16A69 69 0 0 0 210 154')+path('M103 85H321M312 78L321 85L312 92')+circle(210,85,5,'#fe845c')+t(225,76,'q')+t(330,89,'x')+t(175,105,'R');for(let j=0;j<5;j++){let a=(2+j)*Math.PI/4;s+=circle(210+69*Math.cos(a),85-69*Math.sin(a),5)+t(228+103*Math.cos(a),89-70*Math.sin(a),'Q')}break
 case '1-Problem-8':s=path('M33 15V135H190M243 15V154M243 85H405')+curve('M33 23L70 65H107L144 37L181 121M243 85L274 25L305 85H336L367 145L398 85')+t(17,21,'V')+t(225,21,'V')+t(50,32,'A')+t(89,84,'B')+t(115,40,'C')+t(174,67,'D')+t(119,158,'(i) x in m')+t(326,166,'(ii) x in cm');break
 case '1-Problem-10':s=path('M55 126H355M130 126V51')+circle(55,126,7)+circle(355,126,7)+circle(130,126)+circle(130,51)+t(130,34,'B')+t(130,151,'A')+t(90,114,'5 cm')+t(240,114,'15 cm')+t(158,90,'5 cm')+t(55,151,'+10 μC')+t(357,151,'+10 μC');break
 case '2-MCQ-1':s=axis()+curve('M45 148L345 28')+t(23,20,'V')+t(370,166,'I (A)')+circle(345,28)+t(294,22,'(2, 4)');break
 case '2-MCQ-2':s=circle(210,85,64,'none')+path('M69 85H146M274 85H351M210 85H274')+circle(146,85)+circle(274,85)+t(117,72,'A')+t(300,72,'B')+t(240,72,'1 m');break
 case '2-Problem-1':s='';for(let j of [0,1]){let a=30+210*j;s+='<g transform="translate('+a+' 0)">'+path('M0 14V144H170')+curve('M0 144L128 96M0 144L128 48M0 144L64 24')+t(145,96,j?'D':'A')+t(145,48,j?'E':'B')+t(72,20,j?'F':'C')+t(-13,20,j?'I':'V')+t(162,163,j?'V':'I')+'</g>'}break
 case '2-Problem-11':s=path('M39 85H79L210 18L341 85L210 152L79 85M341 85H381M210 18V152')+circle(210,85,18,'white')+t(210,90,'G')+t(247,90,'10 Ω')+t(69,76,'P')+t(232,17,'Q')+t(352,76,'R')+t(231,161,'S')+t(129,36,'5 Ω')+t(296,36,'10 Ω')+t(129,144,'15 Ω')+t(296,144,'20 Ω')+t(34,108,'2 A')+t(386,108,'2 A');break
 case '3-MCQ-1':s=curve('M33 127H115A95 95 0 0 1 305 127H387M65 119L75 127L65 135M345 119L355 127L345 135')+path('M210 127L277 60')+circle(210,127)+t(210,150,'O')+t(226,87,'r')+t(67,106,'I');break
 case '4-MCQ-1':s=circle(210,75,48,'none')+path('M32 150H389M114 142L124 150L114 158')+circle(92,150)+t(207,19,'a')+t(147,79,'b')+t(210,141,'c')+t(273,79,'d')+t(19,155,'X')+t(401,155,'Y')+t(92,134,'electron');break
 case '4-MCQ-5':s=axis()+curve('M45 148L128 39H211L294 148H377')+t(23,23,'i')+t(395,166,'t')+['T/4','T/2','3T/4','T'].map((v,i)=>t(128+83*i,166,v)).join('');break
 case '4-Concept-1':s=axis()+curve('M45 148L85 33H190L250 99L380 148')+t(21,25,'Φ')+t(365,166,'Time')+t(48,82,'a')+t(139,23,'b')+t(239,60,'c')+t(320,112,'d');break
 case '4-Concept-2':s=path('M32 85H388M116 76L103 85L116 94')+circle(215,42,31,'none')+circle(215,128,31,'none')+t(215,47,'1')+t(215,133,'2')+t(108,67,'I');break
 case '4-Concept-4':s=curve('M272 74A63 63 0 1 0 272 96')+path('M251 74H293M251 96H293')+t(313,77,'A')+t(313,100,'B')+t(210,90,'Loop')+t(210,166,'View from the right');break
 case '6-Concept-4':s=curve('M110 17Q48 85 110 153Q172 85 110 17M310 17Q248 85 310 153Q372 85 310 17')+path('M110 10V160M245 85H375','#cc4b3a')+t(48,26,'(i)')+t(249,26,'(ii)');break
 case '6-Problem-3':s=path('M110 20V150H240Z')+curve('M32 85H175V163M80 78L90 85L80 92M167 125L175 135L183 125')+t(192,63,'45°')+t(64,69,'Light');break
 case '7-MCQ-8':s=path('M90 12V48M90 56V113M90 121V163M355 12V163')+curve('M90 52L355 85L90 117')+'<rect x="98" y="30" width="10" height="44" fill="#17abbd"/>'+t(165,27,'Glass slide')+t(378,30,'Screen');break
 case '10-MCQ-12':case '10-MCQ-13':case '10-Problem-9':{
 const block=(x,y,name)=>'<rect x="'+x+'" y="'+y+'" width="69" height="38" rx="7" fill="#d9eaff" stroke="#2256ba"/>'+t(x+34,y+25,name)
 s=t(24,36,'A')+t(24,60,'B')+path('M36 31H92M36 55H92')+block(92,24,id==='10-MCQ-12'?'NOR':id==='10-MCQ-13'?'OR':'AND')
 if(id==='10-MCQ-12')s+=path('M161 43H184V31H205M184 43V55H205M274 43H305M374 43H393')+block(205,24,'NOR')+block(305,24,'NOT')+t(404,48,'Y')
 else s+=path('M161 43H224V74H264M333 84H373')+block(264,65,id==='10-MCQ-13'?'AND':'OR')+t(390,89,'Y')+(id==='10-MCQ-13'?t(24,130,'C')+path('M36 125H224V94H264'):path('M48 31V112H92M70 55V136H92M161 124H224V94H264')+circle(48,31,2)+circle(70,55,2)+block(92,105,'NOR'))
 break}
 default:return ''
 }
 return '<svg class="redrawn" viewBox="0 0 420 174" role="img" aria-label="Diagram for '+id+'">'+s+'</svg>'
}
