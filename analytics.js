(()=>{
 if(location.origin!=='https://www.storia-inc.co.jp')return
 const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index'
 const article=!!document.querySelector('.essay')
 const key='storia-source'
 const get=(s,k)=>{try{return s.getItem(k)}catch{return null}}
 const put=(s,k,v)=>{try{s.setItem(k,v)}catch{}}
 let ga=false
 const enable=()=>{
  if(ga)return
  ga=true
  window.dataLayer=window.dataLayer||[]
  window.gtag=function(){window.dataLayer.push(arguments)}
  gtag('js',new Date())
  gtag('config','G-7214Y07RSH',{page_location:location.origin+location.pathname,page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false})
  const script=document.createElement('script')
  script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id=G-7214Y07RSH';document.head.append(script)
 }
 function source(){
  let host=''
  try{host=new URL(document.referrer).hostname.toLowerCase()}catch{}
  const matches=d=>host===d||host.endsWith('.'+d)
  if(matches('storia-inc.co.jp'))return ''
  const tag=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase()
  if(tag==='chatgpt.com')return 'chat_tag'
  const domains={'chatgpt.com':'chat','chat.openai.com':'chat','gemini.google.com':'gemini','perplexity.ai':'perplex','claude.ai':'claude','copilot.microsoft.com':'copilot','google.com':'google','google.co.jp':'google','bing.com':'bing','search.yahoo.co.jp':'yahoo'}
  for(const d in domains)if(matches(d))return domains[d]
  return ''
 }
 const event=metric=>{
  if(!/^[a-z][a-z0-9-]{0,64}$/.test(page))return
  const payload={action:'storia_count',page,metric}
  if(metric==='pv')payload.source=source()
  fetch('https://form.storia-inc.co.jp/wp-admin/admin-post.php',{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'strict-origin',keepalive:true,body:new URLSearchParams(payload)}).catch(()=>{})
  if(ga&&metric!=='pv')gtag('event','storia_'+metric,{content_id:page})
 }
 if(article)put(sessionStorage,key,page+'|'+Date.now())
 const form=document.querySelector('form[action*="admin-post.php"]')
 if(form)form.addEventListener('formdata',e=>{
  const [id,time]=(get(sessionStorage,key)||'').split('|')
  if(id&&Date.now()-Number(time)<1800000)e.formData.set('origin_article',id)
 })
 event('pv')
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href]');if(!link||link.origin!==location.origin)return
  if(link.pathname==='/contact.html')event('contact')
  if(['/services.html','/video.html','/sns.html'].includes(link.pathname))event('service')
 },true)
 if(article){
  const box=document.querySelector('.essay')
  const check=()=>{let r=box.getBoundingClientRect();if(r.height>0&&r.top+.75*r.height<=innerHeight){event('read');removeEventListener('scroll',check)}}
  addEventListener('scroll',check,{passive:true})
 }
 const banner=document.createElement('aside')
 banner.className='st-permission'
 banner.innerHTML='<p>サイト改善のため、ページ別の閲覧・操作回数と検索・AIサービス別の流入数を集計しています。Google アナリティクスによるCookieを使った分析にもご協力いただけますか？ <a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener">詳細</a></p><button type="button" value="off">許可しない</button><button type="button" value="on">許可する</button>'
 document.body.append(banner)
 let pref=get(localStorage,'storia-analysis')
 banner.hidden=!!pref
 if(pref==='on')enable()
 banner.onclick=e=>{
  if(e.target.tagName!=='BUTTON')return
  const v=e.target.value;put(localStorage,'storia-analysis',v);banner.hidden=true
  if(v==='on')enable()
  else if(ga){window['ga-disable-G-7214Y07RSH']=true;location.reload()}
 }
 const ctrl=document.createElement('button');ctrl.type='button';ctrl.className='st-settings';ctrl.textContent='アクセス解析の設定';ctrl.onclick=()=>{banner.hidden=false;banner.querySelector('button').focus()}
 document.querySelector('footer')?.append(ctrl)
})()
