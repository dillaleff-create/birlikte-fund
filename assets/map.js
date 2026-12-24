// Planting map. Data: assets/batches.json, a list of objects like:
// {"id":1,"lat":42.0,"lng":75.0,"place":{"ru":"","en":""},"planted":"2027-04-10","trees":100,
//  "checked":"2027-10-01","alive":90,"replaced":0,"photos":[{"src":"https://...","date":"2027-04-10"}],
//  "drone":{"before":"https://...","after":"https://..."}}
addEventListener('DOMContentLoaded',function(){
  var box=document.getElementById('batch-map');if(!box||!window.L)return;
  var ru=document.documentElement.lang==='ru',T=ru?{b:'Партия №',p:'Посажено',a:'Прижилось',r:'Заменено',c:'проверка',bf:'Дрон: до',af:'Дрон: после'}:{b:'Batch ',p:'Planted',a:'Survived',r:'Replaced',c:'checked',bf:'Drone: before',af:'Drone: after'};
  var m=L.map(box,{scrollWheelZoom:false,zoomSnap:.25}).fitBounds([[39.2,69.3],[43.3,80.3]]);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
  function el(tag,text){var e=document.createElement(tag);if(text!=null)e.textContent=text;return e}
  function pic(src,cap){var f=el('figure'),i=el('img');i.src=src;i.alt=cap;i.loading='lazy';f.append(i,el('figcaption',cap));return f}
  fetch(box.dataset.src).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(list){
    if(!list.length)return;
    document.getElementById('map-note').hidden=true;
    list.forEach(function(b){
      var d=el('div');d.className='pop';d.append(el('strong',T.b+b.id));
      if(b.place)d.append(el('p',ru?b.place.ru:b.place.en));
      d.append(el('p',T.p+': '+b.trees+' ('+b.planted+')'));
      if(b.alive!=null)d.append(el('p',T.a+': '+b.alive+' ('+T.c+' '+b.checked+')'));
      if(b.replaced)d.append(el('p',T.r+': '+b.replaced));
      (b.photos||[]).forEach(function(x){d.append(pic(x.src,x.date))});
      if(b.drone){if(b.drone.before)d.append(pic(b.drone.before,T.bf));if(b.drone.after)d.append(pic(b.drone.after,T.af))}
      L.circleMarker([b.lat,b.lng],{radius:10,color:'#fff',weight:2,fillColor:'#1d4e68',fillOpacity:1}).addTo(m).bindPopup(d,{maxWidth:280,maxHeight:360});
    });
  }).catch(function(){});
});
