// Draws GAP's shareable pictures. Change the words here and every picture follows.
const NAVY='#0a2350',GOLD='#b98a22',SERIF='"Source Serif 4",Georgia,serif',SANS='Montserrat,Arial,sans-serif';
const pics={};
const load=s=>pics[s]||(pics[s]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s}));
function wrap(x,t,w){const out=[];for(const p of String(t).split('\n')){let l='';for(const k of p.split(/ +|(?<=[\u3000-\u9fff\uff00-\uffef])/)){const n=l?l+(/[\u3000-\u9fff\uff00-\uffef]$/.test(l)?'':' ')+k:k;if(l&&x.measureText(n).width>w){out.push(l);l=k}else l=n}out.push(l)}return out}
// Largest size at which the words fit the box
function fit(x,t,font,w,h,max,min,lh){for(let s=max;;s-=2){x.font=font(s);const L=wrap(x,t,w);if(s<=min||(L.length*s*lh<=h&&L.every(l=>x.measureText(l).width<=w)))return{s,L}}}
async function base(txt='A'){
  await Promise.all(['400 90px "Great Vibes"',`700 40px ${SERIF}`,`italic 600 40px ${SERIF}`,`800 40px ${SANS}`,`600 40px ${SANS}`].map(f=>document.fonts.load(f,txt).catch(()=>{})));
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');x.textAlign='center';return[c,x]}
// A small rounded label carrying the day's date
function dateTag(x,date,cx,y,bg,ink){if(!date)return;x.font=`700 27px ${SANS}`;const w=x.measureText(date).width+48;x.fillStyle=bg;x.beginPath();x.roundRect(cx-w/2,y,w,48,24);x.fill();x.strokeStyle='#d9ab3f';x.lineWidth=2.5;x.stroke();x.fillStyle=ink;x.fillText(date,cx,y+34)}
async function footer(x,top,url){
  const h=1350-top;x.fillStyle='#fff';x.fillRect(0,top,1080,h);x.fillStyle=GOLD;x.fillRect(0,top,1080,6);
  const e=Math.min(h-26,215);x.drawImage(await load('emblem.jpg'),40,top+6+(h-6-e)/2,e,e);
  const l=40+e+32,w=1040-l,m=top+6+(h-6)/2;x.textAlign='left';x.fillStyle=NAVY;
  let s=64;do x.font=`800 ${s}px ${SANS}`;while(x.measureText('GLOBAL ALTAR OF PRAYER').width>w&&s--);
  x.fillText('GLOBAL ALTAR OF PRAYER',l,m+(url?-12:2));x.fillStyle='#8a6414';x.font=`600 32px ${SANS}`;x.fillText('GAP  |  Prayer changes things',l,m+(url?38:52));
  if(url){x.fillStyle=NAVY;x.font=`600 27px ${SANS}`;x.fillText(url,l,m+80)}x.textAlign='center'}
export async function declarationCard({rhema,ref,word,url,date}){
  const[c,x]=await base();x.drawImage(await load('plate-declaration.jpg'),0,0);
  const cx=808,w=440;dateTag(x,date,cx,44,NAVY,'#fff');const gold=x.createLinearGradient(0,130,0,290);gold.addColorStop(0,'#fff3c4');gold.addColorStop(.5,'#f3cf72');gold.addColorStop(1,'#d09a2c');
  x.fillStyle=gold;x.font='400 84px "Great Vibes",cursive';x.fillText('Today’s',cx,194);
  let rs=66;do x.font=`700 ${rs}px ${SERIF}`;while(x.measureText('RHEMA WORD').width>430&&rs--);x.fillText('RHEMA WORD',cx,274);
  x.fillRect(cx-175,302,150,3);x.fillRect(cx+25,302,150,3);x.save();x.translate(cx,303);x.rotate(Math.PI/4);x.fillRect(-8,-8,16,16);x.restore();
  // 1. the Rhema Word, 2. its scripture, 3. the short prophetic word, 4. Amen
  const put=(t,font,max,min,lh,top,h)=>{const q=fit(x,t,font,w,h,max,min,lh),H=q.L.length*q.s*lh;x.font=font(q.s);q.L.forEach((l,i)=>x.fillText(l,cx,top+(h-H)/2+q.s*.86+i*q.s*lh))};
  x.fillStyle='#fff';put(rhema,s=>`700 ${s}px ${SERIF}`,54,30,1.2,322,330);
  x.fillStyle='#f3cf72';x.font=`italic 600 34px ${SERIF}`;x.fillText(ref,cx,692);x.fillStyle='rgba(243,207,114,.55)';x.fillRect(cx-110,714,220,2);
  x.fillStyle='#fff';put(word,s=>`italic 600 ${s}px ${SERIF}`,31,22,1.28,728,150);
  x.fillStyle=gold;const ag=x.createLinearGradient(0,880,0,945);ag.addColorStop(0,'#fff3c4');ag.addColorStop(1,'#d9a53a');x.fillStyle=ag;x.font=`700 42px ${SERIF}`;x.fillText('Amen.',cx,928);
  x.fillStyle=NAVY;x.fillRect(0,1062,1080,100);x.font=`700 37px ${SERIF}`;x.fillStyle='#fff';x.fillText('Rev’d Canon Ugochukwu Onesimus Ndukuba',540,1124);
  await footer(x,1158,url);return c}
export async function prayersCard({head='PRAYERS FOR',theme,prayers,url,date}){
  prayers=prayers.map(p=>p.replace(/ [—-] (.+)$/,(m,r)=>' —\u00a0'+r.replace(/ /g,'\u00a0')));
  const[c,x]=await base();x.drawImage(await load('plate-prayers.jpg'),0,0);
  const t=fit(x,theme.toUpperCase(),s=>`italic 700 ${s}px ${SERIF}`,620,70,70,28,1.02);x.fillStyle='#ffe21f';x.font=`italic 700 ${t.s}px ${SERIF}`;
  x.fillStyle='#fff';x.save();x.font=`700 52px ${SERIF}`;x.fillText(head,386,116);x.restore();x.fillStyle='#ffe21f';
  t.L.forEach((l,i)=>x.fillText(l,386,166+(i-(t.L.length-1)/2)*t.s*1.02+t.s*.33));
  const one=prayers.length===1,w=one?880:815,lh=1.24;let s=one?46:prayers.length===2?46:38,rows,H;
  do{s--;x.font=`700 ${s}px ${SANS}`;rows=prayers.map(p=>wrap(x,p,w));H=rows.reduce((a,r)=>a+r.length*s*lh,0)+(rows.length-1)*s*.62}while(H>405&&s>20);
  let y=501+(405-H)/2;x.fillStyle='#fff';x.textAlign=one?'center':'left';
  rows.forEach((r,i)=>{if(!one){x.font=`800 ${s}px ${SANS}`;x.fillText(i+1+'.',95,y+s)}x.font=`700 ${s}px ${SANS}`;r.forEach(l=>{x.fillText(l,one?540:160,y+s);y+=s*lh});y+=s*.62});
  x.textAlign='center';await footer(x,1080,url);dateTag(x,date,540,1056,NAVY,'#fff');return c}
export async function wordCard({label,text,ref,foot,url,date}){
  const[c,x]=await base('A'+label+text+ref+(foot||''));x.fillStyle=NAVY;x.fillRect(0,0,1080,1350);
  const g=x.createRadialGradient(540,0,40,540,0,900);g.addColorStop(0,'#2a5cab');g.addColorStop(1,'rgba(10,35,80,0)');x.fillStyle=g;x.fillRect(0,0,1080,1100);
  x.fillStyle='#f3cf72';x.font=`700 40px ${SANS}`;dateTag(x,date,540,30,'#0f2f69','#fff');x.fillStyle='#f3cf72';x.font=`700 40px ${SANS}`;x.fillText(label,540,130);x.fillRect(470,156,140,4);
  const bottom=foot?800:900,f=fit(x,text,s=>`700 ${s}px ${SERIF}`,900,bottom-270,84,30,1.2),H=f.L.length*f.s*1.2;x.fillStyle='#fff';x.font=`700 ${f.s}px ${SERIF}`;
  f.L.forEach((l,i)=>x.fillText(l,540,200+(bottom-250-H)/2+f.s+i*f.s*1.2));
  x.fillStyle='#f3cf72';x.font=`italic 600 42px ${SERIF}`;x.fillText(ref,540,bottom+30);
  if(foot){const q=fit(x,foot,s=>`600 ${s}px ${SANS}`,820,130,38,26,1.3);x.fillStyle='#fff';x.font=`600 ${q.s}px ${SANS}`;q.L.forEach((l,i)=>x.fillText(l,540,bottom+112+i*q.s*1.3))}
  await footer(x,1110,url);return c}

export async function nationCard({name,points,url,date}){
  const[c,x]=await base();x.drawImage(await load('plate-nation.jpg'),0,0);
  const cx=812,w=430;dateTag(x,date,cx,14,'#04402a','#fff');x.fillStyle='#04402a';x.strokeStyle='#d9ab3f';x.lineWidth=4;x.beginPath();x.roundRect(566,70,492,945,26);x.fill();x.stroke();
  x.fillStyle='#fff';x.font=`700 38px ${SERIF}`;x.fillText('PRAY FOR',cx,140);
  const t=fit(x,name.toUpperCase(),s=>`700 ${s}px ${SERIF}`,w,110,58,26,1.05);x.fillStyle='#f3cf72';x.font=`700 ${t.s}px ${SERIF}`;t.L.forEach((l,i)=>x.fillText(l,cx,162+(118-t.L.length*t.s*1.05)/2+t.s*.86+i*t.s*1.05));
  x.fillRect(cx-150,292,300,3);
  let s=38,rows,H;const lh=1.24;do{s--;rows=points.map(p=>{const[a,r]=p.split(' — ');x.font=`700 ${s}px ${SANS}`;return[wrap(x,a,w),r]});H=rows.reduce((q,[l])=>q+l.length*s*lh+s*1.25,0)+2*s*.75}while(H>575&&s>20);
  let y=315+(585-H)/2;for(const[l,ref]of rows){x.fillStyle='#fff';x.font=`700 ${s}px ${SANS}`;l.forEach(q=>{x.fillText(q,cx,y+s);y+=s*lh});x.fillStyle='#f3cf72';x.font=`italic 600 ${s}px ${SERIF}`;x.fillText(ref,cx,y+s);y+=s*1.25+s*.75}
  x.fillStyle='#fff';x.font=`700 34px ${SERIF}`;x.fillText('In Jesus’ name, Amen.',cx,975);
  x.fillStyle='#04402a';x.fillRect(0,1062,1080,100);x.font=`700 37px ${SERIF}`;x.fillStyle='#fff';x.fillText('Rev’d Canon Ugochukwu Onesimus Ndukuba',540,1124);
  await footer(x,1158,url);return c}
