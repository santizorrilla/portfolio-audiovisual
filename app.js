const works=[
{id:'hidehere',duration:'0:13'},
{id:'nic',duration:'0:33'},
{id:'7045',duration:'0:34'},
{id:'7047',duration:'0:19'},
{id:'7048',duration:'0:21'},
{id:'7049',duration:'0:27'},
{id:'7050',duration:'0:30'},
{id:'7051',duration:'0:21'},
{id:'7052',duration:'0:29'},
{id:'7043',duration:'0:28'},
{id:'YcAZQ8nXdmQ',duration:'2:10',type:'youtube'},
{id:'YlfFZgKvoEQ',duration:'3:41',type:'youtube'},
{id:'uJPeAl3XGLU',duration:'1:57',type:'youtube'},
{id:'ml-SpwjKDPU',duration:'2:41',type:'youtube'},
{id:'r8DEUaXlRSI',type:'stream'},
{id:'c-8CNmYG334',type:'stream'},
{id:'1646301038',type:'stream',platform:'Twitch',poster:'stream3.png'},
{id:'eQeYgjvJq6s',type:'stream'},
{id:'ArUvAt8Sow0',type:'stream'}];
const labels={stream:'Streaming',vertical:'Vertical',youtube:'Videoclip'};
const category=w=>labels[w.type].toUpperCase();
const gallery=document.querySelector('#gallery'),player=document.querySelector('#player'),screen=document.querySelector('#screen'),menuButton=document.querySelector('#menuButton'),nav=document.querySelector('#navigation'),page=document.querySelector('#page');
const tabs=Array.from(document.querySelectorAll('.filters button'));
function filter(type){
  const list=works.filter(w=>(w.type||'vertical')===type);
  gallery.replaceChildren();
  gallery.setAttribute('aria-labelledby','tab-'+type);
  tabs.forEach(b=>{
    const active=b.dataset.filter===type;
    b.classList.toggle('active',active);
    b.setAttribute('aria-selected',String(active));
    b.tabIndex=active?0:-1;
    const total=b.querySelector('sup');
    if(total) total.textContent=String(works.filter(w=>(w.type||'vertical')===b.dataset.filter).length).padStart(2,'0');
  });
  const about=type==='about';
  document.querySelector('.section-heading h2').textContent=about?'Sobre mí':'Trabajos';
  document.querySelector('.section-heading>p').hidden=about;
  document.querySelector('#count').textContent=about?'':list.length+' TRABAJOS';
  if(about){
    gallery.append(document.querySelector('#bio').content.cloneNode(true));
    return;
  }
  list.forEach((work,i)=>{
    const w={...work,type,title:labels[type]+' '+(i+1)};
const card=document.createElement('article');card.className='card '+w.type;card.dataset.type=w.type;const thumb=w.poster?w.poster:w.type!=='vertical'?`https://i.ytimg.com/vi/${w.id}/hqdefault.jpg`:`${w.id}.jpg`;card.innerHTML=`<button aria-label="Reproducir ${w.title}"><div class="thumb"><img src="${thumb}" alt="${w.title}" loading="${i<4?'eager':'lazy'}"><span class="play" aria-hidden="true">▷</span><span class="badge">${w.duration || w.platform || 'YouTube'}</span></div></button><div class="caption"><h3>${w.title}</h3></div>`;card.querySelector('button').addEventListener('click',()=>openVideo(w));gallery.append(card)});
}
function selectTab(type){
  filter(type);
  if(type==='about'||location.hash==='#sobre-mi')history.replaceState(null,'',type==='about'?'#sobre-mi':'#trabajos');
}
filter(location.hash==='#sobre-mi'?'about':'stream');
window.addEventListener('hashchange',()=>{
  if(location.hash==='#sobre-mi')filter('about');
  else if(location.hash==='#trabajos'&&gallery.getAttribute('aria-labelledby')==='tab-about')filter('stream');
});
tabs.forEach((tab,index)=>tab.addEventListener('keydown',event=>{
  const next={ArrowRight:(index+1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
  if(next===undefined)return;
  event.preventDefault();
  selectTab(tabs[next].dataset.filter);
  tabs[next].focus();
}));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>b.tagName==='A'?filter(b.dataset.filter):selectTab(b.dataset.filter)));
function toggleMenu(open){document.body.classList.toggle('menu-open',open);nav.inert=!open;page.inert=open;menuButton.setAttribute('aria-expanded',open);menuButton.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');if(open)nav.querySelector('a').focus();else menuButton.focus()}
menuButton.addEventListener('click',()=>toggleMenu(!document.body.classList.contains('menu-open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open'))toggleMenu(false);if(e.key==='Tab'&&document.body.classList.contains('menu-open')){const items=[menuButton,...nav.querySelectorAll('a')],index=items.indexOf(document.activeElement);if(e.shiftKey&&index===0){e.preventDefault();items.at(-1).focus()}else if(!e.shiftKey&&index===items.length-1){e.preventDefault();items[0].focus()}}});
function openVideo(w){document.querySelector('#playerTitle').textContent=w.title;document.querySelector('#playerCategory').textContent=category(w);const external=document.querySelector('#external');external.hidden=w.type==='vertical';if(w.type!=='vertical'){const twitch=w.platform==='Twitch';external.textContent=twitch?'Ver en Twitch ↗':'Ver en YouTube ↗';external.href=twitch?'https://www.twitch.tv/videos/'+w.id:`https://www.youtube.com/watch?v=${w.id}`;const iframe=document.createElement('iframe');iframe.src=twitch?'https://player.twitch.tv/?video=v'+w.id+'&parent='+encodeURIComponent(location.hostname)+'&autoplay=true':`https://www.youtube.com/embed/${w.id}?autoplay=1&rel=0`;iframe.title=w.title;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;screen.replaceChildren(iframe)}else{const video=document.createElement('video');video.src=`${w.id}.mp4`;video.controls=true;video.autoplay=true;video.playsInline=true;video.poster=`${w.id}.jpg`;screen.replaceChildren(video)}player.showModal();document.body.style.overflow='hidden'}
function closeVideo(){player.close()}document.querySelector('#closePlayer').addEventListener('click',closeVideo);player.addEventListener('close',()=>{screen.replaceChildren();document.body.style.overflow=''});player.addEventListener('click',e=>{if(e.target===player){const r=player.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeVideo()}});
