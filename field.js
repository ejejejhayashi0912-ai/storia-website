const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const hero=$('#hero'),nav=$('nav'),burger=$('#burger'),images=all('.scenes img')
function menu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
burger.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
if(hero){
const canvas=$('canvas'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion:reduce)')
const duration=6000
let current=0,elapsed=0,last=0,w,h,frame
function resize(){
 w=canvas.width=hero.clientWidth;h=canvas.height=hero.clientHeight
 paint()
}
function select(i){
 current=(i+images.length)%images.length
 elapsed=0
 images.forEach((img,j)=>{
  img.classList.toggle('active',j===current)
  img.setAttribute('aria-hidden',j!==current)
 })
 paint()
}
let start
hero.ontouchstart=e=>start=e.touches[0]
hero.ontouchend=e=>{const end=e.changedTouches[0],dx=start.clientX-end.clientX;if(Math.abs(dx)>Math.max(50,Math.abs(start.clientY-end.clientY)))select(current+Math.sign(dx))}
function paint(){
 const zoom=motion.matches?1:1+.065*elapsed/duration
 images[current].style.transform='scale('+zoom+')'
 ctx.clearRect(0,0,w,h)
 if(current!==0||motion.matches)return
 const iw=Math.max(w,h*1672/941),ih=iw*941/1672
 const x=w*.7+((w-iw)*(w<=h?.69:.65)+iw*.627-w*.7)*zoom
 const y=h*.8+((h-ih)*.88+ih*.799-h*.8)*zoom
 const radius=Math.min(w,h)*(.074+.009*Math.sin(elapsed*.025))
 const light=ctx.createRadialGradient(x,y,0,x,y,radius)
 light.addColorStop(0,'#fff');light.addColorStop(.35,'#dcc6ff55');light.addColorStop(1,'#128dff00')
 ctx.globalCompositeOperation='lighter'
 ctx.globalAlpha=Math.min(1,elapsed/1100)
 ctx.fillStyle=light;ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function tick(now){
 elapsed+=Math.max(0,now-last)
 last=now
 if(elapsed>=duration)select(current+1)
 else if(!motion.matches)paint()
 frame=requestAnimationFrame(tick)
}
let visible=false
function sync(){
 cancelAnimationFrame(frame)
 last=performance.now()
 paint()
 if(visible&&!document.hidden)frame=requestAnimationFrame(tick)
}
resize()
select(0)
new ResizeObserver(resize).observe(hero)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero)
document.addEventListener('visibilitychange',sync)
motion.onchange=sync
}
if($('#ideas')){
const ideas=[
 ['hire','建設業　／　採用','どんな先輩と働くのか','新人が図面を指して質問する。先輩は一度手を止めて、隣にしゃがみ込む。そのやりとりを、声のトーンや答えるまでの間も含めて撮ります。','「質問しやすい職場です」という一文を、応募前の人が自分の目と耳で確かめられる一本に。'],
 ['product','製造業　／　信頼獲得','この人になら相談できる','「一番難しいのは、この羽根の裏側です」。技術者が部品をゆっくり回し、刃物が届きにくい場所を指で示します。そこから実際に削る映像へ。','難しいところまで率直に話す姿と、それをどう加工するかを見せることで、初めての相談にも安心感が生まれます。'],
 ['electric','制御盤製作　／　認知','扉の奥にある手仕事','制御盤の扉を開けると、何十本もの配線が整然と並んでいます。「どうしてこんなにきれいに揃えるの？」と同僚が聞くと、技術者は手を止めて、笑顔で振り向きます。','あとで点検する人が迷わないように。配線を指でたどりながら語る姿を通して、見えないところにも気を配る会社の仕事を伝えます。']
]
let vertical=false,idea=0
const titles=[['隣で教えてくれる人','先輩に聞く\n初日のこと'],['この曲面を削る技','羽根の裏側を\nどう削る？'],['扉の奥の手仕事','配線を揃える\n理由は？']]
function compose(){
 $('.frame').classList.toggle('vertical',vertical)
 $('#caption').textContent=titles[idea][Number(vertical)]
 $('#still').style.objectPosition=[66,80,81][idea]+'% center'
 all('.formats button').forEach((b,j)=>b.setAttribute('aria-pressed',j===Number(vertical)))
}
all('.formats button').forEach((b,j)=>b.onclick=()=>{vertical=!!j;compose()})
function show(i){
 idea=i;compose()
 const [image,topic,title,script,use]=ideas[i]
 $('#still').alt=['空を見上げる建設職人','羽根の形状を説明する技術者','制御盤の配線を確認しながら同僚に笑顔を向ける女性技術者'][i];$('#still').src=image+'.png';$('#topic').textContent=topic;$('#title').textContent=title;$('#script').textContent=script;$('#use').textContent=use
 all('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',2-j===i))
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>show(2-i))
const choice=new URLSearchParams(location.search).get('goal');show(choice==='hiring'?0:choice==='trust'?1:2)
}
if($('#steps')){
const steps=['戦略設計','企画・台本','撮影','編集','投稿','分析・改善'],chosen=new Set([2,3])
const hints=['目的と相手を決める','内容と話す順序を決める','現場の声を収める','映像と音をつなぐ','媒体に合わせて配信','一緒に振り返る']
const paths=[
'M21 4a17 17 0 1 0 15 15M21 11a10 10 0 1 0 8 8M19 21 36 4m-8 7V5l6-4v6h6l-5 5h-7',
'M29 24v12H5V4h21M11 11h9m-9 6h6m-6 12h4m3-1 2-7L34 7l5 5-14 14zM30 11l5 5',
'M3 10h23v21H3zM26 17l11-6v19l-11-6M9 16h5',
'M3 7h34v26H3zM3 15h34M10 7l-4 8m14-8-4 8m14-8-4 8M17 20l8 4-8 5z',
'M4 24v11h32V24M20 27V4m-9 9 9-9 9 9',
'M4 5v30h33M10 30v-7m9 7V17m9 13V20m8 10V11M9 16l10-8 8 4 9-9'
]
function update(edited){
 const ours=steps.filter((_,i)=>chosen.has(i)).join('、')||'相談して決める'
 const theirs=steps.filter((_,i)=>!chosen.has(i)).join('、')||'一括でstoriaに依頼'
 if($('.plan'))$('.plan').href='contact.html?plan='+encodeURIComponent(ours)
 $('#division').innerHTML='<b>storia</b>　'+ours+'<br><b>貴社</b>　'+theirs
 all('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',chosen.has(i)))
}
steps.forEach((name,i)=>{
 const b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 42 42" aria-hidden="true"><path d="'+paths[i]+'"/></svg><b>'+name+'</b><span>'+hints[i]+'</span>'
 b.onclick=()=>{if(chosen.has(i))chosen.delete(i);else chosen.add(i);update(true)}
 $('#steps').append(b)
})
update(false)

}
if($('#bars')){
 const data=[['建設の職業',[772,111],[739,96]],['生産工程の職業',[1076,541],[1026,529]],['専門的・技術的職業',[2122,1064],[2253,1008]],['事務的職業',[906,1722],[951,1660]],['職業計',[9949,7872],[10187,7450]]]
 let month=1,job=0
 function ratio(i,m){const [n,s]=data[i][m];return (n/s).toFixed(2)}
 function render(){
 const [title,...pairs]=data[job], [n,s]=pairs[month-1]
 const size=n/s>=1.9?1:10
 const approx=Math.round(n*size/s)
 const plain='仕事を探す人'+size+'人に対して<br>約'+approx+'人分の募集があります。'
 $('#figure').innerHTML=title+'　／　'+(4-month)+'月末<strong>'+ratio(job,month)+'<i> 倍</i></strong><div class="plain">'+plain+'</div>募集している人数　'+n.toLocaleString()+'人分<br>仕事を探している人　'+s.toLocaleString()+'人<p>2月 '+ratio(job,2)+'倍　／　3月 '+ratio(job,1)+'倍</p>'
 all('#months button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===month))
 all('#bars button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===job);b.querySelector('span').textContent=ratio(i,month)+' 倍';b.style.setProperty('--w',ratio(i,month)*12.5+'%')})
 }
 data.forEach(([name],i)=>{let b=document.createElement('button');b.innerHTML=name+'<span></span>';b.onclick=()=>{job=i;render()};$('#bars').append(b)})
 all('#months button').forEach((b,i)=>b.onclick=()=>{month=i+1;render()})
 render()
}
all('#filters button').forEach((b,i)=>b.onclick=()=>{
 all('#filters button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 all('.topics a').forEach(a=>a.hidden=i>0&&a.dataset.cat!==b.textContent)
})
if($('form') && $('#sendInquiry')){
 const plan=new URLSearchParams(location.search).get('plan')
 if(plan)$('textarea').value='相談したい工程　'+plan+'\n'
 $('form').onsubmit=e=>{if(!$('#review').hidden && e.submitter===$('#sendInquiry'))return; e.preventDefault();$('#review p').textContent=Object.entries({"company":"会社名","name":"お名前","email":"メールアドレス","message":"ご相談内容"}).map(([key,k])=>k+'\n'+(e.target.elements.namedItem(key).value||'未記入')).join('\n\n');$('#inputs').hidden=true;$('#review').hidden=false;$('#review h3').focus()}
 $('#review button').onclick=()=>{$('#inputs').hidden=false;$('#review').hidden=true;$('#inputs input').focus()}
 $('footer .action').remove()
}
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}))
all('.fieldlist a,.topics a,.lines>div,.block>h2').forEach(e=>reveal.observe(e))

const subjects=all('.discover details')
subjects.forEach((item,i)=>{
 item.addEventListener('toggle',()=>{
  if(!item.open)return
  subjects.forEach(el=>{if(el!==item)el.open=false})
  all('.lens img').forEach((im,n)=>im.classList.toggle('current',n===i))
 })
})
all('#aims button').forEach((button,i)=>button.onclick=()=>{
 all('#aims button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 all('.goal').forEach((el,n)=>el.hidden=n!==i)
})
all('.sector,.origin h2,.foundry h2').forEach(el=>reveal.observe(el))

const aimIndex=['awareness','trust','sales','hiring'].indexOf(new URLSearchParams(location.search).get('goal'))
if(aimIndex>=0) all('#aims button')[aimIndex]?.click()

const subjectKey=new URLSearchParams(location.search).get('subject')
if(subjects.length && ['people','weld'].includes(subjectKey)) subjects[subjectKey==='people'?3:5].open=true
