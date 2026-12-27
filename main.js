const $=s=>document.querySelector(s);
const projects=[['zest','Zest','Citrus soda concept'],['drip','Drip Coffee Club','Packaging in motion'],['studio','KIRAIM','Studio identity']];
let start=0;
function render(){
  $('#cards').innerHTML=projects.map((_,i)=>{
    const [id,brand,name]=projects[(start+i)%projects.length];
    return '<button class="card" data-film="'+id+'" aria-label="Play '+name+' by KIRAIM"><div class="poster"><img src="'+id+'.jpg" alt=""><span class="play"></span></div><div class="caption"><div><strong>'+brand+'</strong><span>'+name+'</span></div><small>00:08</small></div></button>'
  }).join('');
}
render();
function shift(n){start=(start+projects.length+n)%projects.length;render()}
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);
let tx,ty;$('#cards').addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
$('#cards').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-ty))shift(dx<0?1:-1)},{passive:true});
const dialog=$('dialog'), player=$('video');
document.addEventListener('click',e=>{
  let trigger=e.target.closest('[data-film]');
  if(trigger){
    let id=trigger.dataset.film,p=projects.find(a=>a[0]===id);
    $('#title').textContent=p?p[1]+' · '+p[2]:'KIRAIM Showreel';
    player.loop=!!p;player.poster=(p?id:'zest')+'.jpg';player.src=id+'.mp4';
    dialog.showModal();player.play().catch(()=>{});
  }
  if(!e.target.closest('#toggle'))menu(false)
});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
function menu(open){$('#toggle').setAttribute('aria-expanded',open);$('#menu').classList.toggle('open',open)}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
