(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!rm&&'IntersectionObserver'in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08});
document.querySelectorAll('[data-fade]').forEach(function(el){io.observe(el);});
}else{document.querySelectorAll('[data-fade]').forEach(function(el){el.classList.add('in');});}
var now=new Date();
var launch=new Date(2026,7,3);
var d=Math.ceil((launch-now)/864e5);
var el=document.getElementById('cd-launch');
if(el){if(d>0){el.textContent=d;}else{el.parentNode.innerHTML='<span class="n">発売中</span>';}}
var dl=new Date(2026,6,10,23,59,59);
var tk=document.getElementById('tokuten');
if(tk&&now>dl){tk.style.display='none';}
})();