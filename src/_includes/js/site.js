(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hdr=document.getElementById('hdr'),pill=document.getElementById('pill'),hero=document.getElementById('hero');

  /* Header: transparent over the hero, solid once the page scrolls */
  function onScroll(){
    var y=window.scrollY;
    hdr.classList.toggle('solid',y>20);
    if(pill)pill.classList.toggle('show',hero?y>hero.offsetHeight-140:y>200);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  /* Mobile menu */
  var btn=document.getElementById('menuBtn');
  function setMenu(open){
    hdr.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open);
    btn.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  btn.addEventListener('click',function(){setMenu(!hdr.classList.contains('open'))});
  document.querySelectorAll('#mnav a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  window.matchMedia('(min-width: 1024px)').addEventListener('change',function(m){if(m.matches)setMenu(false)});

  /* Reveal on scroll */
  var rv=document.querySelectorAll('.rv');
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -60px 0px',threshold:.1});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}

  /* FAQ smooth open/close */
  document.querySelectorAll('.qa details').forEach(function(d){
    var s=d.querySelector('summary'),a=d.querySelector('.ans'),busy=false;
    s.addEventListener('click',function(e){
      if(reduce||!a.animate)return;
      e.preventDefault(); if(busy)return; busy=true;
      if(d.open){
        var h=a.offsetHeight;
        var an=a.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:300,easing:'cubic-bezier(.4,0,.2,1)'});
        an.onfinish=function(){d.open=false;busy=false};
      }else{
        d.open=true; var h2=a.offsetHeight;
        var an2=a.animate([{height:'0px',opacity:0},{height:h2+'px',opacity:1}],{duration:350,easing:'cubic-bezier(.4,0,.2,1)'});
        an2.onfinish=function(){busy=false};
      }
    });
  });

  /* Contact form (Web3Forms) */
  var form=document.getElementById('contactForm');
  if(form){
    var err=document.getElementById('formErr'),thanks=document.getElementById('formThanks'),submit=form.querySelector('button[type=submit]');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      err.classList.remove('show');
      if(!form.dataset.key){err.classList.add('show');return}
      submit.disabled=true;
      fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)})
        .then(function(r){return r.json()})
        .then(function(j){
          if(!j.success)throw new Error(j.message);
          form.hidden=true; thanks.hidden=false;
        })
        .catch(function(){err.classList.add('show')})
        .then(function(){submit.disabled=false});
    });
  }
})();
