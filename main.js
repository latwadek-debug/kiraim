const $=s=>document.querySelector(s);
const projects=[
 ['krrk','KRRK!','Loud by nature','12','How do you hear a crunch with the sound off? I turned the sound into a waveform, a split chip and letters that hit on the beat.'],
 ['melo','Melo','One scoop?','12','Five strawberries swing like a Newton’s cradle. One drops, three scoops appear and the circular shapes carry through to the tub.'],
 ['zest','Zest','Citrus soda concept','08','A short product spot for a fictional citrus soda.'],
 ['drip','Drip Coffee Club','Packaging in motion','08','A packaging study for a fictional coffee brand.'],
 ['studio','KIRAIM','Studio identity','08','A motion study for my independent studio in Mumbai.']
];
let start=0;
function render(){
  $('#cards').innerHTML=projects.slice(0,3).map((_,i)=>{
    const [id,brand,name,duration]=projects[(start+i)%projects.length];
    return '<button class="card" data-film="'+id+'" aria-label="Play '+name+' by KIRAIM"><div class="poster"><img src="'+id+'.jpg" alt=""><span class="play"></span></div><div class="caption"><div><strong>'+brand+'</strong><span>'+name+'</span></div><small>00:'+duration+'</small></div></button>'
  }).join('');
}
render();
function shift(n){start=(start+projects.length+n)%projects.length;render()}
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);
let tx,ty;$('#cards').addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
$('#cards').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-ty))shift(dx<0?1:-1)},{passive:true});
const dialog=$('dialog'), player=$('dialog video');
document.addEventListener('click',e=>{
  let trigger=e.target.closest('[data-film]');
  if(trigger){
    let id=trigger.dataset.film,p=projects.find(a=>a[0]===id);
    $('#title').textContent=p?p[1]+' · '+p[2]:'KIRAIM Showreel';
    $('#idea').textContent=p?p[4]:'Selected concept films by Kiran Latwade.';
    $('#brief').href='https://wa.me/918080868115?text='+encodeURIComponent('Hi Kiran, I saw '+(p?p[1]:'your showreel')+' on KIRAIM. I’d like to discuss a project for ');
    player.loop=!!p;player.poster=(p?id:'zest')+'.jpg';player.src=id+'.mp4';
    dialog.showModal();player.play().catch(()=>{if(dialog.open && player.error)$('#idea').textContent='Playback failed. Please try again.'});
  }
  if(!e.target.closest('#toggle'))menu(false)
});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
function menu(open){$('#toggle').setAttribute('aria-expanded',open);$('#menu').classList.toggle('open',open)}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let hovering,delay;
function stopPreview(){
  clearTimeout(delay);
  if(hovering){hovering.pause();hovering.removeAttribute('src');hovering.load();hovering.remove();hovering=null}
}
$('#cards').addEventListener('pointerover',e=>{
  const card=e.target.closest('.card');
  if(!fine.matches||navigator.connection?.saveData||!card||card.contains(e.relatedTarget)||!['krrk','melo'].includes(card.dataset.film))return;
  stopPreview();
  delay=setTimeout(()=>{
    const v=document.createElement('video');hovering=v;
    v.muted=true;v.playsInline=true;v.loop=true;v.setAttribute('aria-hidden','true');
    v.src=card.dataset.film+'.mp4';v.onplaying=()=>v.classList.add('ready');
    card.querySelector('.poster').insertBefore(v,card.querySelector('.play'));
    v.play().catch(stopPreview);
  },240)
});
$('#cards').addEventListener('pointerout',e=>{
  const card=e.target.closest('.card');
  if(card&&!card.contains(e.relatedTarget))stopPreview()
});
document.addEventListener('click',stopPreview,true);
