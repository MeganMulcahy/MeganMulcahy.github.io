// Collapse long project descriptions behind a "Read more" toggle.
document.querySelectorAll('.row .desc').forEach(desc=>{
 const row=desc.closest('.row');
 if(desc.scrollHeight<=desc.clientHeight+2)return;
 row.classList.add('clamped');
 const b=document.createElement('button');b.type='button';b.className='more';b.textContent='Read more';
 b.setAttribute('aria-expanded','false');
 const foot=desc.parentElement.querySelector('.foot-row');
 foot?foot.before(b):desc.after(b);
 b.onclick=()=>{const o=row.classList.toggle('open');b.textContent=o?'Show less':'Read more';b.setAttribute('aria-expanded',String(o))};
});
