{
  const b=document.getElementById('menu'),n=document.getElementById('nav');
  const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};
  b.addEventListener('click',()=>set(!n.classList.contains('open')));
  n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
}
{
  // Videos load only when someone presses play, so pages stay fast.
  document.addEventListener('click',e=>{
    const a=e.target.closest('a.play'); if(!a||e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault();
    const f=document.createElement('iframe'), s=a.dataset.s!=='0'?'&start='+a.dataset.s:'';
    f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0'+s; f.title=a.dataset.t;
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.className='pf'; a.replaceWith(f); f.focus();
  });
  const form=document.getElementById('askform'), st=document.getElementById('askst');
  if(form) form.addEventListener('submit',async e=>{
    e.preventDefault(); const b=form.querySelector('button'); b.disabled=true; st.textContent='Sending…';
    try{
      const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
      if(!r.ok) throw 0; form.reset(); st.textContent='Your question was submitted. I review every question weekly.';
    }catch{ st.textContent='Your question was not submitted. The text has been kept, so please try again.'; }
    b.disabled=false;
  });
}
