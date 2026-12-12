const menu=document.querySelector('#menu');
const toggle=document.querySelector('.toggle');
toggle.addEventListener('click',()=>{
  menu.showModal();
  toggle.setAttribute('aria-expanded','true');
  document.body.classList.add('locked');
});
menu.querySelector('button').onclick=()=>menu.close();
menu.addEventListener('close',()=>{
  document.body.classList.remove('locked');
  toggle.setAttribute('aria-expanded','false');
  toggle.focus({preventScroll:true});
});
const controls=[...menu.querySelectorAll('button,a')];
menu.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  if(event.shiftKey && document.activeElement===controls[0]){
    event.preventDefault();controls.at(-1).focus();
  }else if(!event.shiftKey && document.activeElement===controls.at(-1)){
    event.preventDefault();controls[0].focus();
  }
});
const hero=document.querySelector('.hero');
const primary=document.querySelector('.closing .primary');
const floating=document.querySelector('.float');
const header=document.querySelector('header');
function update(){
  const button=primary.getBoundingClientRect();
  header.classList.toggle('past-hero',hero.getBoundingClientRect().bottom<=0);
  const show=hero.getBoundingClientRect().bottom<=0 && !(button.top<innerHeight && button.bottom>0);
  floating.hidden=!show;floating.inert=!show;
}
new IntersectionObserver(update).observe(hero);
new IntersectionObserver(update).observe(primary);
const responsive=document.querySelector('[data-wide-alt]');
if(responsive){
  const wide=matchMedia('(min-width:800px)');
  function describe(){responsive.alt=wide.matches?responsive.dataset.wideAlt:responsive.dataset.mobileAlt}
  describe();wide.addEventListener('change',describe);
}
const stepObserver=new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting){
    entry.target.classList.add('reached');
    stepObserver.unobserve(entry.target);
  }
},{threshold:.25});
document.querySelectorAll('.step').forEach(el=>stepObserver.observe(el));
