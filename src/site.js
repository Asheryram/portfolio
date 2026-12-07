(function(){
  var root=document.documentElement;
  try{var saved=localStorage.getItem('theme');if(saved)root.setAttribute('data-theme',saved);}catch(e){}
  var tb=document.getElementById('theme');
  if(tb)tb.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
  });
  var hdr=document.querySelector('header');
  if(hdr)addEventListener('scroll',function(){hdr.classList.toggle('scrolled',scrollY>8)},{passive:true});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}
  var dataEl=document.getElementById('termdata');
  if(!dataEl)return;
  var T=JSON.parse(dataEl.textContent);
  var out=document.getElementById('tout'),inp=document.getElementById('tin'),body=document.getElementById('tbody');
  function L(cls,arr){return arr.map(function(x){return [cls,x]})}
  var C={
    help:[['m','available commands:']].concat(L('w',['  whoami     about me','  projects   things I\'ve built','  stack      tools I use','  contact    how to reach me','  cv         open my CV','  hire       you know you want to','  clear      clear the screen'])),
    whoami:[['w','Asher Yram Tetteh-Abotsi'],['m',T.whoami[0]],['m','BSc Computer Science, KNUST · Accra, Ghana'],['c',T.whoami[1]]],
    projects:T.projects.map(function(x){return [x.charAt(0)==='●'?'p':'w',x]}).concat([['m','scroll down for details']]),
    stack:L('c',T.stack),
    contact:L('w',['phone     +233 20 817 1726','linkedin  in/asher-tetteh-abotsi','github    Asheryram']),
    cv:[['p','opening CV…']],
    hire:[['p','✓ excellent choice.'],['m','opening LinkedIn…']]
  };
  function line(cls,txt){var d=document.createElement('div');d.className=cls;d.textContent=txt;out.appendChild(d)}
  function scroll(){body.scrollTop=body.scrollHeight}
  function run(raw){
    var cmd=raw.trim().toLowerCase();
    line('p','❯ '+raw);
    if(!cmd){scroll();return}
    if(cmd==='clear'){out.innerHTML='';return}
    if(cmd==='sudo hire asher'||cmd==='sudo hire')cmd='hire';
    var r=C[cmd];
    if(!r)line('m','command not found: '+cmd+'. type help');
    else r.forEach(function(l){line(l[0],l[1])});
    if(cmd==='cv')setTimeout(function(){location.href=T.cv},500);
    if(cmd==='hire')window.open('https://www.linkedin.com/in/asher-tetteh-abotsi','_blank','noopener');
    line('m',' ');scroll();
  }
  document.getElementById('tform').addEventListener('submit',function(e){e.preventDefault();run(inp.value);inp.value=''});
  document.querySelectorAll('.hint button').forEach(function(b){b.addEventListener('click',function(){run(b.dataset.cmd)})});
  body.addEventListener('click',function(){inp.focus({preventScroll:true})});
  addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==inp){e.preventDefault();inp.focus()}});
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  line('m','last login: '+new Date().toDateString()+' on ttys001');
  if(reduce){run('whoami');return}
  var s='whoami',i=0;
  setTimeout(function t(){if(i<s.length){inp.value+=s[i++];setTimeout(t,90)}else{setTimeout(function(){inp.value='';run(s);line('m','type help, or press / to focus');scroll()},250)}},700);
})();
