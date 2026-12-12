const fonts=['Inter','Inter','DM Serif Display','Noto Sans SC'].map((family,i)=>({family,style:i===1?'Semi Bold':'Regular'}))
for(let f of fonts)await figma.loadFontAsync(f)
const page=figma.currentPage;page.name='Elsewhere • Pocket Atlas'
let frames={},links=[],p,n=0
function paint(c){return [{type:'SOLID',color:{r:parseInt(c.slice(0,2),16)/255,g:parseInt(c.slice(2,4),16)/255,b:parseInt(c.slice(4),16)/255}}]}
function P(id,name){p=figma.createFrame();frames[id]=p;p.name=name;p.resize(390,844);p.x=n<3?n*450:(n-3)%8*450;p.y=n<3?0:Math.floor((n-3)/8+1)*930;p.fills=paint(paper);n++}
function put(o,x,y){p.appendChild(o);o.x=x;o.y=y;return o}
function R(x,y,w,h,c,r){let o=put(figma.createRectangle(),x,y);o.resize(w,h);o.fills=paint(c);o.cornerRadius=r;return o}
function T(t,x,y,s,c,b=0,w){let o=put(figma.createText(),x,y);o.fontName=/[一-龥]/.test(t)?fonts[3]:fonts[b];o.fontSize=s;o.characters=t;o.fills=paint(c);o.lineHeight={unit:'PIXELS',value:Math.ceil(s*1.32)};if(w){o.resize(w,24);o.textAutoResize='HEIGHT'}}
function S(i,x,y,w){let o=put(figma.createNodeFromSvg(scene(i)),x,y);o.name=D[i][1]+' • landscape';o.rescale(w/350);o.cornerRadius=Math.min(16,w/9);o.clipsContent=true}
function A(x,y,w,h,id){let o=R(x,y,w,h,white,0);o.name='Open '+id;o.opacity=0.001;links.push([o,id])}
draw()
await Promise.all(links.filter(([o,id])=>o.parent.id!==frames[id].id).map(([o,id])=>o.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:frames[id].id,navigation:'NAVIGATE',transition:null}]}])))
return [n,links.length,frames.home.id,page.findAll(o=>o.type==='TEXT'&&(o.x+o.width>389||o.y===322&&o.height>139)).map(o=>o.characters.slice(0,20)).slice(0,10)]
