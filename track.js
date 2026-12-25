// Visit counts for batchshoot.com. No cookies, no advertising pixels, no recording, no automatic capture.
// Each browser tab gets a random number that is forgotten when the tab closes. Nothing is sent when the
// browser asks not to be tracked (Global Privacy Control or Do Not Track), or away from the live site.
(function(){
 var w=window,d=document,n=navigator,HOST='https://us.i.posthog.com',KEY='phc_nDNz5gKQFLN55xH8SZdSu6knGFbMYkgZE2x5kVUcMW4v';
 if(n.globalPrivacyControl||n.doNotTrack==='1'||w.doNotTrack==='1')return;
 var live=/^(www\.)?batchshoot\.com$/.test(location.hostname),id;
 try{id=sessionStorage.getItem('bs-visit');if(!id){id=crypto.randomUUID();sessionStorage.setItem('bs-visit',id)}}catch(e){}
 if(!id)try{id=crypto.randomUUID()}catch(e){return}
 var page=(location.pathname.replace(/^\/|\.html$/g,'').replace(/^index$/,'')||'home').slice(0,24);
 function tag(k){var m=new RegExp('[?&]'+k+'=([A-Za-z0-9_.-]{1,40})').exec(location.search);return m?m[1].toLowerCase():undefined}
 function from(){try{var h=new URL(d.referrer).hostname.replace(/^www\./,'');return h===location.hostname.replace(/^www\./,'')?'this site':h.slice(0,60)}catch(e){return 'direct'}}
 function send(event,props){
  var p={distinct_id:id,$process_person_profile:false,$geoip_disable:true,$ip:null,page:page,
   screen:innerWidth<721?'phone':innerWidth<1021?'tablet':'desktop'};
  for(var k in props)if(props[k]!==undefined)p[k]=props[k];
  var body=JSON.stringify({api_key:KEY,event:'site_'+event,properties:p});
  if(!live){(w.__bsTrack=w.__bsTrack||[]).push(JSON.parse(body));return}
  try{fetch(HOST+'/i/v0/e/',{method:'POST',body:body,headers:{'Content-Type':'application/json'},keepalive:true,
   credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}).catch(function(){})}catch(e){}
 }
 send('page_viewed',{from:from(),source:tag('utm_source')||tag('ref'),medium:tag('utm_medium'),campaign:tag('utm_campaign')});
 // Which button was pressed, and on the plan page which plan it carried.
 d.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var href=a.getAttribute('href')||'';
  var where=a.closest('.menu')?'menu':a.classList.contains('mcta')?'bottom bar':a.closest('header')?'header':a.closest('footer')?'footer':
   ((a.closest('section[id]')||{}).id||(a.closest('section')||{}).className||'page').split(' ')[0].slice(0,24);
  var q=/[?&]plan=([a-z]+)(?:&(?:amp;)?period=([a-z]+))?/.exec(href)||[];
  if(/^start\.html/.test(href))send('try_clicked',{where:where,plan:q[1],period:q[2]});
  else if(/apps\.apple\.com/.test(href))send('app_store_opened',{where:where,plan:(d.querySelector('[data-plan][aria-pressed="true"]')||a).getAttribute('data-plan')||undefined,period:(d.querySelector('[data-bill][aria-pressed="true"]')||a).getAttribute('data-bill')||undefined});
  else if(/^account\.html/.test(href))send(q[1]?'checkout_opened':'my_plan_opened',{where:where,plan:q[1],period:q[2]});
 },true);
})();
