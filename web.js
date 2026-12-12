let p
function el(tag,x,y,w,h){let o=document.createElement(tag);Object.assign(o.style,{position:'absolute',left:x+'px',top:y+'px',width:w?w+'px':'auto',height:h?h+'px':'auto'});p.append(o);return o}
function P(id,name){p=document.createElement('section');p.id=id;p.title=name;document.body.append(p)}
function R(x,y,w,h,c,r){Object.assign(el('div',x,y,w,h).style,{background:'#'+c,borderRadius:r+'px'})}
function T(t,x,y,s,c,b=0,w){let o=el('div',x,y,w);o.textContent=t;Object.assign(o.style,{color:'#'+c,fontSize:s+'px',fontWeight:b?600:400,fontFamily:b===2?'Georgia,serif':'Arial,sans-serif',whiteSpace:w?'normal':'nowrap',lineHeight:Math.ceil(s*1.32)+'px'})}
function S(i,x,y,w){let o=el('div',x,y,w,w*190/350);o.innerHTML=scene(i);o.style.borderRadius=Math.min(16,w/9)+'px';o.style.overflow='hidden'}
function A(x,y,w,h,id){let o=el('a',x,y,w,h);o.href='#'+id;o.ariaLabel=id}
draw()
function show(){let current=document.getElementById(location.hash.slice(1))||document.querySelector('section');document.querySelectorAll('section').forEach(o=>o.hidden=o!==current);window.scrollTo(0,0)}
onhashchange=show;show()
