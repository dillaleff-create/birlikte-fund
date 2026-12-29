// Azure: put the form endpoint URL here. While empty, the form opens the visitor's email app.
// Before switching, update the form note and both privacy pages.
var FORM_ENDPOINT='';
document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded',function(){
  var h=document.querySelector('.hdr');
  var f=function(){h.classList.toggle('solid',scrollY>40)};f();addEventListener('scroll',f,{passive:true});
  if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});return}
  var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('.rv').forEach(function(e){o.observe(e)});
});
addEventListener('DOMContentLoaded',function(){
  var f=document.querySelector('.frm');if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var b=[f.elements.name.value,f.elements.email.value,f.elements.type.value].join('\r\n');
    if(FORM_ENDPOINT){
      var s=f.querySelector('[role=status]'),btn=f.querySelector('button'),ru=document.documentElement.lang==='ru';btn.disabled=true;
      fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.elements.name.value,email:f.elements.email.value,type:f.elements.type.value,lang:document.documentElement.lang})})
        .then(function(r){if(!r.ok)throw 0;s.textContent=ru?'Спасибо! Мы напишем, когда откроется сбор.':'Thank you! We will write when donations open.';f.reset()})
        .catch(function(){s.textContent=ru?'Не получилось отправить. Напишите нам на dill@birliktefund.org.':'Could not send. Please write to dill@birliktefund.org.'})
        .then(function(){btn.disabled=false});
      return;
    }
    location.href=f.getAttribute('action')+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(b);
    f.querySelector('[role=status]').textContent=f.dataset.done;
  });
});
