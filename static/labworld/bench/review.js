'use strict';
const el=(tag,text,className)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(className)node.className=className;return node;};
fetch('review.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Review unavailable');return r.json();}).then(data=>{
 const names={accepted:'视觉复核通过',partial:'部分改善',open:'尚未通过',uncertain:'证据不足'};
 for(const item of [{label:'原视频 · 0.00 s',image:'evidence/source-0s.jpg'},...(data.recentComparisons||[])]){
  const figure=el('figure'),link=el('a'),img=el('img');link.href=item.image;link.target='_blank';link.rel='noopener';img.src=item.image;img.alt=item.label+' 同机位实验台对照';img.loading='lazy';link.append(img);figure.append(link,el('figcaption',item.label));document.getElementById('recent-comparisons').append(figure);
 }
 for(const round of data.rounds){
  const feedback=el('a',round.title.split(' · ')[0]+' 反馈');feedback.href=round.feedback;
  document.getElementById('feedback-links').append(document.createTextNode(' · '),feedback);
  const node=el('div',null,'change');node.append(el('h3',round.title),el('p',round.text));
  const details=el('details'),summary=el('summary',`查看本轮 critic 的 ${round.images.length} 张图像证据`),gallery=el('div',null,'round-gallery');
  for(const item of round.images){const figure=el('figure'),link=el('a'),image=el('img');link.href=item.url;link.target='_blank';link.rel='noopener';image.src=item.url;image.alt=`${round.title} / ${item.name}`;image.loading='lazy';link.append(image);figure.append(link,el('figcaption',item.name));gallery.append(figure);}
  const cameras=el('a','查看截图机位记录');cameras.href=round.cameras;
  details.append(summary,gallery,cameras);
  if(round.builderPrompt){const prompt=el('a','构建指令中文整理');prompt.href=round.builderPrompt;details.append(document.createTextNode(' · '),prompt);}
  node.append(details);document.getElementById('rounds').append(node);
 }
 for(const [id,url,caption] of [['current-source',data.currentSource,'原视频机位浏览器截图'],['current-detail',data.currentDetail,'浏览器 · 器材近景']]){
  const figure=document.getElementById(id);figure.querySelector('a').href=url;figure.querySelector('img').src=url;figure.querySelector('figcaption').textContent=`${data.currentLabel} · ${caption}`;
 }
 for(const change of data.changes){const node=el('div',null,'change');node.append(el('h3',change.title),el('p',change.text));document.getElementById('changes').append(node);}
 const counts={accepted:0,partial:0,open:0,uncertain:0};
 for(const item of data.issues){counts[item.status]=(counts[item.status]||0)+1;const node=el('details',null,'issue'),summary=el('summary');summary.append(el('span',item.id,'id'),el('strong',item.title),el('span',names[item.status]||item.status,'badge '+item.status));node.append(summary,el('p','Critic：'+item.problem),el('p','后续建议：'+item.fix),el('p','复核：'+item.review));document.getElementById('issues').append(node);}
 document.getElementById('summary').textContent=`累计 ${data.issues.length} 项 · 通过 ${counts.accepted} · 部分改善 ${counts.partial} · 未通过 ${counts.open} · 证据不足 ${counts.uncertain}`;
 document.getElementById('render-note').textContent=data.renderNote;
}).catch(()=>{document.getElementById('summary').textContent='复核记录未能加载，请通过本地服务器打开本页。';});
