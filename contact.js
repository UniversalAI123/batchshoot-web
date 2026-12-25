// Support form: builds an email in the visitor's own mail app. Nothing is sent from this page.
(function(){
 var f=document.querySelector('[data-ask]');if(!f)return;
 f.hidden=false;
 var what=f.elements.what,note=f.querySelector('[data-ask-note]');
 what.addEventListener('input',function(){what.classList.remove('miss')});
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var text=what.value.trim();
  if(text.length<3){what.classList.add('miss');what.focus();note.textContent='Tell us what happened first.';return}
  var topic=f.elements.topic.value,phone=f.elements.phone.value.trim();
  var body=text+'\n\n'+(phone?'iPhone: '+phone+'\n':'')+'Topic: '+topic+'\n';
  location.href='mailto:contact+support@universalaillc.com?subject='+encodeURIComponent('BatchShoot support: '+topic)+'&body='+encodeURIComponent(body);
  note.textContent='Your email app should now be open with the message filled in. Press send there.';
 });
})();
