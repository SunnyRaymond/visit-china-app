const ink='143E39',red='B94128',paper='FAF7EF',muted='506B64',light='E8EDE4',white='FFFFFF'
const titles=['Imperial courtyards','Along the Silk Road','Tea & spice','Lakeside walks','Dim sum mornings','Riverfront nights','Karst & water','Mountain lanes','Island rhythms','Highland heritage']
function scene(i){
let [sky,mid,dark]=['F5CB95 D78A62 773D31','F8D7AE D89656 853C2F','CAE3C9 77A785 215747','BDE1DC 65A8A0 23565B','F5CEAA D88A75 673A45','CECEE9 878CBA 333F6B','C9E6DB 76B2AA 195E60','C8DEEE 7797AE 354D66','FAD2B4 DC9270 28646C','E8C69B BC7554 643D38'][i].split(' ')
let s='<svg width="350" height="190" viewBox="0 0 350 190" xmlns="http://www.w3.org/2000/svg"><rect width="350" height="190" fill="#'+sky+'"/><circle cx="'+(i%2?80:263)+'" cy="56" r="34" fill="#FFF2C8"/>'
function path(d,c){s+='<path d="'+d+'" fill="#'+c+'"/>'}
function box(x,y,w,h,c){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#'+c+'"/>'}
for(let j=0;j<6;j++){let x=j*76-60,y=40+(i*47+j*29)%77;path('M'+x+' 160 q50 -'+y*2+' 115 0Z',mid)}
if([4,5].includes(i)){
for(let j=0;j<12;j++)box(j*31,75+j*37%55,26,95,dark)
path('M185 154L205 12L225 154Z',dark)
for(let y of [55,103])s+='<circle cx="205" cy="'+y+'" r="'+(y==55?12:22)+'" fill="#'+dark+'"/>'
}else if([6,7,9].includes(i)){
for(let x of [15,112,198]){let h=i===6?32:12;path('M'+(x-70)+' 160 L'+(x+50)+' '+h+' l110 '+(160-h)+'Z',dark);if(i!==6)path('M'+(x+20)+' 49l30 -37 28 38 -25 -13 -9 11 -6 -9Z','FFF6DF')}
if(i===9)for(let k=0;k<3;k++)box(68+k*23,124-k*24,214-k*46,25,k===2?'AB4731':'FFF6DF')
}else{
let n=[1,4,2,5,0,0,0,0,2][i]
for(let j=0;j<n;j++){let w=(n===1?105:60)-j*6,y=126-j*21
box(147-w*.68,y,w*1.36,28,dark)
for(let k=-2;k<=2;k++)box(144+k*w*.24,y+2,5,14,sky)
path('M'+(147-w)+' '+(y-9)+' q'+w*.4+' 8 '+w+' -22 q'+w*.6+' 30 '+w+' 22 l-10 10 h-'+(2*w-20)+'Z',dark)}
box(146,84-(n-1)*21,2,20,dark)}
box(0,149,350,41,dark)
for(let j=0;j<17;j++)box(j*71%330,154+j*13%34,12+j*7%45,1,sky)
path('M245 163h47l-9 5h-30Z M265 159v-28l-16 28Z','FFF2D9')
return s+'</svg>'}
function draw(){
function top(label,to='home'){T('‹   '+label,22,22,16,ink,1);T('ELSEWHERE',280,26,11,red,1);A(0,0,175,56,to)}
function btn(t,y,id){R(20,y,350,54,ink,27);T(t,42,y+15,16,white,1);T('→',326,y+10,23,white);A(20,y,350,54,id)}
function nav(a,route='day0'){R(0,768,390,76,white,0);['Discover','Cities','My day','Phrases'].forEach((t,j)=>{let x=12+j*96;if(a===j)R(x,781,80,40,light,20);T(t,x+12,793,13,a===j?ink:muted,1);A(x,775,86,55,['home','cities',route,'talk'][j])})}
P('home','01 Discover')
T('ELSEWHERE    /    中国',20,26,14,red,1);T('VOL. 01',308,28,11,ink,1)
T('Meet China',20,64,46,ink,2)
T('Ten cities, one pocket guide.',22,130,16,muted)
S(6,20,176,350);T('FIELD NOTE    /    07',20,386,11,red,1)
T('Guilin   桂林',20,408,32,ink,2);T('›',328,410,26,ink)
T('Follow the Li River between limestone peaks.',21,456,15,muted);A(18,170,354,320,'c6')
T('Choose a city',20,510,24,ink,2);T('All 10  →',302,519,14,red,1);A(270,498,110,50,'cities')
;[0,5].forEach((i,j)=>{let x=20+j*180;S(i,x,560,170);T(D[i][1],x,663,19,ink,1);T(titles[i],x,694,14,muted);A(x,555,170,170,'c'+i)});nav(0)
P('cities','02 Directory');top('Discover');T('City index',20,65,36,ink,2)
D.forEach(([z,e],i)=>{let y=128+i*62;S(i,20,y,85);T(e,120,y+9,18,ink,1);T(z,250,y+10,16,muted);T('›',350,y+4,24,red);A(12,y-5,364,60,'c'+i)});nav(1)
P('talk','03 Phrasebook');top('Discover');T('Show a local',20,66,36,ink,2)
;[['Excuse me, where is the metro?','请问，地铁站在哪里？'],['Can I pay by card?','可以刷卡吗？'],['Does this contain peanuts?','这里面有花生吗？'],['Less spicy, please.','请少放辣椒。'],['Thank you for your help!','谢谢您的帮助！']].forEach(([e,z],j)=>{let y=136+j*121;R(20,y,350,108,light,16);T(e,38,y+15,15,muted);T(z,38,y+44,24,ink)});nav(3)
D.forEach(([z,e,list,desc],i)=>{
let id='c'+i,day='day'+i
P(id,e+' / guide');top('All cities','cities');S(i,20,66,350)
T(e,20,268,34,ink,2);T(z,302,280,22,red)
T(desc,21,322,14,muted,0,348)
;[3,0].forEach((k,j)=>{let y=462+j*116;T(j?'LOCAL FLAVOURS':'PLACES TO SEE',20,y,11,red,1)
for(let q=0;q<3;q++){let [cn,en]=list[k+q];T(en,20,y+23+q*29,15,ink,1);T('›',350,y+19+q*29,20,ink);A(15,y+21+q*29,355,29,id+'-'+(k+q))}})
btn('View a sample day',699,day);nav(1,day)
P(day,e+' / itinerary');top(e,id);T('A day in '+e,20,66,29,ink,2);T('SUGGESTED PLAN    /    01',21,122,11,red,1);S(i,20,154,350)
;[3,0,1].forEach((k,j)=>{let y=374+j*86;R(20,y,350,76,light,14);T(['AM','Lunch','PM'][j],32,y+26,12,red,1);T(list[k][1],88,y+12,15,ink,1);T(list[k][0],88,y+37,14,muted);A(20,y,350,76,id+'-'+k)})
T('Check opening hours and entry rules before you go.',21,643,13,muted,0,346);btn('Explore '+e,698,id);nav(2,day)
list.forEach(([cn,en],k)=>{P(id+'-'+k,e+' / '+en);top(e,id);R(20,72,350,512,light,22);T(k<3?'AT THE TABLE':'GETTING THERE',40,100,12,red,1);T(e+'   /   '+z,40,140,16,muted)
T(en,39,188,31,ink,2,310);T(k<3?'I’d like to try this, please.':'Please take me here.',40,304,16,ink)
T(k<3?'我想尝尝这道美食':'请带我去',40,356,19,muted);T(cn,39,397,cn.length>7?32:40,ink,0,308)
T('SHOW THIS CARD TO '+(k<3?'STAFF':'YOUR DRIVER'),40,539,11,red,1)
T(k<3?'Ask about ingredients and allergens before ordering.':'Confirm the entrance and fare with your driver before setting off.',21,612,16,muted,0,345);btn('Back to '+e,705,id);nav(1,day)})
})}
