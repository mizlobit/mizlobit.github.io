/* Only campaign UTM labels; no personal data or external analytics requests. */
(function(){
  var keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  var params=new URLSearchParams(location.search),p={};
  keys.forEach(function(k){var v=params.get(k);if(v)p[k]=v.replace(/[^a-zа-яё0-9 _.:+{}-]/gi,'').slice(0,100)});
  try{
    if(Object.keys(p).length)sessionStorage.setItem('rutin_utm_v1',JSON.stringify(p));
    else p=JSON.parse(sessionStorage.getItem('rutin_utm_v1')||'{}')||{};
  }catch(e){}
  window.rutinSource=function(){
    var values=keys.filter(function(k){return typeof p[k]==='string'&&p[k]}).map(function(k){return k.replace('utm_','')+'='+p[k]});
    return values.length?'Источник кампании: '+values.join('; '):'';
  };
  // Service pages use direct contact links instead of the home page's lead dialog.
  document.addEventListener('DOMContentLoaded',function(){
    if(document.getElementById('leadBox'))return;
    var source=window.rutinSource();if(!source)return;
    document.querySelectorAll('a[href^="https://t.me/demakovmikhail"],a[href^="mailto:mizlobit@gmail.com"]').forEach(function(a){
      var u=new URL(a.href),k=u.protocol==='mailto:'?'body':'text';
      u.searchParams.set(k,[u.searchParams.get(k),source].filter(Boolean).join('\n'));
      a.href=u.toString();
    });
  });
})();
