(()=>{
const zone=document.querySelector('#coast'),world=zone.querySelector('canvas'),sea=document.querySelector('#depth'),buttons=zone.querySelectorAll('button'),status=zone.querySelector('output'),still=matchMedia('(prefers-reduced-motion:reduce)')
let c,w,progress=0,x=26,y=0,v=0,active=false,win=false,key=0,time=0,last=0,launch=0
const cells=[85,168,260],got=new Set(),D='#153e41',M='#36706a',L='#93c776',Y='#ffca50',W='#fff4cd',R='#df774a',B='#619d97'
function rect(a,b,h,k,col){c.fillStyle=col;c.fillRect(Math.round(a),Math.round(b),h,k)}
function dot(a,b,n,col){for(let i=-n;i<=n;i++){let j=Math.floor(Math.sqrt(n*n-i*i));rect(a-j,b+i,j*2+1,1,col)}}
function line(a,b,u,v,col,size=1){let n=Math.max(1,Math.abs(u-a),Math.abs(v-b));for(let i=0;i<=n;i++)rect(a+(u-a)*i/n,b+(v-b)*i/n,size,size,col)}
function plant(a,b,h,col){for(let i=0;i<h;i++){let p=a+Math.round(Math.sin(i*.25)*2);rect(p,b-i,1,2,col);if(i%4===0)line(p,b-i,p+(i%8?4:-4),b-i-4,col,2)}}
function setup(el,h){
 w=Math.max(195,Math.round(el.clientWidth*h/el.clientHeight))
 if(el.width!==w||el.height!==h){el.width=w;el.height=h}
 c=el.getContext('2d')
}
function drone(a,b,t){
 for(let s of [-1,1]){line(a,b,a+s*10,b-3,D,2);rect(a+s*10-2,b-6,5,4,D);rect(a+s*10-5,b-7,Math.floor(t*10)%2?11:8,1,M)}
 rect(a-7,b-3,15,8,D);rect(a-6,b-2,13,4,W);rect(a-3,b-2,6,3,Y);dot(a,b+5,3,D);dot(a,b+5,1,'#80ffdf')
}
function draw(t){
 setup(world,106)
 let p=active?x:24+progress*246,cam=Math.max(0,Math.min(371-w,p-w*.4)),end=Math.max(w,371)
 rect(0,0,w,106,'#a9dcd4');rect(0,22,w,45,'#c8e8d4');rect(0,44,w,25,'#f3e9bc')
 dot(w*.74,30,17,'#ffda7e')
 for(let i=0;i<8;i++){let a=(i*111+90-t*1.4+w*10)%(w+90)-50,b=11+i%3*9;rect(a,b,41,3,W);rect(a+9,b-3,21,4,W);rect(a+16,b-6,10,3,W)}
 for(let j=0;j<3;j++)for(let a=0;a<w;a+=2){let z=a+progress*(j+1)*7+cam*.23;let b=45+j*10+Math.sin(z*.03+j)*8+Math.cos(z*.09)*3+Math.sin(z*.41)*1.4;rect(a,b,2,35,['#98c6b1','#6fae9e','#4d8c83'][j])}
 rect(0,68,w,38,'#458e8c')
 for(let i=0;i<170;i++)rect((i*47+t*3)%w,69+i*13%37,2+i%9,1,i%4?'#77bdb0':'#bde4be')
 c.save();c.translate(-Math.round(cam),0)
 for(let a=0;a<178;a+=6){let b=40+Math.sin(a*.18)*7;rect(a,b,2,42,D);for(let i=0;i<7;i++)rect(a-i,b+i*3,i*2+2,4,i%2?M:'#275e55')}
 rect(0,77,150,29,D);rect(0,76,150,5,L)
 for(let a=0;a<147;a+=8){rect(a,82,6,3,M);plant(a,78,6+a%11,a%3?M:L)}
 // Survey lab and antenna
 rect(22,47,49,29,D);rect(24,49,45,24,'#d6dbb4');rect(19,45,55,5,D);rect(21,45,51,2,Y)
 for(let a=28;a<66;a+=10){rect(a,54,8,12,M);rect(a,55,7,5,'#7fc3b8')}
 rect(39,31,3,14,D);line(30,37,48,25,D,3);line(31,39,45,34,M,3);line(40,32,33,22,D);dot(33,22,2,R)
 for(let i=0;i<3;i++)rect(61,30+i*5,2,16-i*5,D)
 dot(62,29,2,Math.sin(t*3)>0?Y:R)
 // Pier and launch pad
 for(let a=149;a<=320;a+=24){rect(a,80,4,26,D);line(a,82,a+19,103,M,2);rect(a,83,4,3,Y)}
 rect(145,78,181,6,D);rect(145,78,181,2,'#cbab70')
 for(let a=148;a<325;a+=7)rect(a,78,1,2,D)
 for(let a of [124,215]){rect(a-6,72,13,6,D);for(let i=0;i<3;i++)line(a-5+i*4,76,a-3+i*4,73,Y,2)}
 rect(290,75,33,3,Y)
 let tower=end-27
 for(let i=0;i<36;i++)rect(tower-5-Math.floor(i/9),36+i,11+2*Math.floor(i/9),1,i>10&&i<19?R:W)
 rect(tower-8,34,17,3,D);rect(tower-5,26,11,8,D);rect(tower-3,28,7,5,Y);for(let i=0;i<7;i++)rect(tower-i,20+i,2*i+1,1,R)
 for(let i=0;i<12;i++)dot(tower-20+i*4,74,4+i%5,D)
 for(let [i,a] of cells.entries())if(!got.has(i)){
 let b=(i===1?49:65)+Math.round(2*Math.sin(t*3+i))
 rect(a-4,b-6,9,13,D);rect(a-2,b-8,5,2,D);rect(a-3,b-5,7,11,Y);rect(a-1,b-3,2,7,W);rect(a-3,b,6,1,W)
 }
 let b=78-(active?y:Math.max(0,...[124,215].map(a=>19-Math.abs(a-p)*.85)))
 rect(p-12,b-8,24,8,D)
 for(let i=-9;i<=9;i+=6){dot(p+i,b-4,3,B);dot(p+i,b-4,1,D)}
 for(let i=0;i<20;i+=4)rect(p-11+i+Math.floor(p)%4,b-1,2,1,W)
 rect(p-10,b-15,20,8,D);rect(p-9,b-14,18,6,Y);rect(p+2,b-14,6,4,M);rect(p-6,b-21,3,6,D);rect(p-8,b-23,11,5,D);rect(p,b-22,3,2,'#8fffe0')
 if(win){let u=Math.min(1,launch/2);drone(305-u*65,68-46*u,t);for(let i=0;i<32;i++)rect(300+Math.sin(i*36)*launch*38,65-40*launch+15*launch*launch+i%8,2,2,i%2?Y:W)}
 else if(active)drone(305,68,t)
 else drone(p+42+12*Math.sin(t*.6),25+4*Math.sin(t*1.7),t)
 c.restore()
}
function dive(t){
 setup(sea,62);rect(0,0,w,62,'#19595b')
 for(let a=0;a<w;a+=2){let h=5+Math.sin(a*.1+t)*2;rect(a,0,2,h,'#468d82');rect(a,0,2,2,'#a7d8b7');rect(a,46+6*Math.sin(a*.04),2,25,D)}
 for(let a=2;a<w;a+=9)plant(a,62,9+(a*13)%21,a%2?M:'#6aab83')
 const u=w*(.35+.25*clamp((innerHeight-sea.getBoundingClientRect().top)/innerHeight)),b=28+Math.sin(t)*2
 for(let j=0;j<44;j++)rect(u+13+j,b-1-j*.26,1,3+j*.54,'#9edb9238')
 for(let i=0;i<9;i++)dot(u-19-i*4,b-((t*10+i*7)%31),i%2+1,'#71bdb1')
 rect(u-15,b-8,30,16,D);rect(u-13,b-6,26,12,Y);rect(u-19,b-5,5,10,B);dot(u+7,b,6,D);dot(u+7,b,3,'#a4eee0');rect(u-7,b-12,3,6,D);rect(u-8,b-13,8,3,W)
 for(let i=0;i<6;i++){let a=w-(t*7+i*23)%w,h=13+Math.sin(i*5+t)*6+i*3;rect(a,h,6,3,'#8fccb2');rect(a+6,h-1,2,5,B)}
}
function clamp(n){return Math.min(1,Math.max(0,n))}
function reset(){x=26;y=v=key=launch=0;active=true;win=false;got.clear();update()}
function update(){
 status.textContent=win?'Drone launched!':active?got.size===3?'3/3 · Reach the yellow pad':got.size+'/3 cells · Jump for the high cell':'Coastal run · Collect 3 cells'
 buttons[0].textContent=win?'Replay':active?'Reset':'Play'
}
function action(k){if(!active)reset();if(win)return;if(k===2){if(y===0)v=146}else key=k}
buttons[0].onclick=()=>{reset();zone.focus({preventScroll:true})}
for(let i=1;i<4;i++){let el=buttons[i],k=[0,-1,2,1][i]
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);action(k)}
 el.onlostpointercapture=()=>key=0
 el.onclick=e=>{if(!e.detail){action(k);setTimeout(()=>key=0,180)}}
}
zone.onkeydown=e=>{let k={ArrowLeft:-1,ArrowRight:1,ArrowUp:2,' ':2}[e.key];if(k&&!(e.key===' '&&e.target!==zone)){e.preventDefault();if(!e.repeat)action(k)}}
zone.onkeyup=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))key=0}
window.addEventListener('blur',()=>key=0)
zone.onfocusout=()=>key=0
function frame(ms){
 let dt=Math.min(.035,(ms-last)/1000);last=ms
 if(!still.matches||active)time+=dt
 let rect=world.getBoundingClientRect()
 if(rect.bottom>0&&rect.top<innerHeight&&rect.height){
 progress=still.matches?.42:clamp((innerHeight-rect.top)/(innerHeight+rect.height))
 if(active&&!win){
 x=Math.max(15,Math.min(309,x+key*66*dt));v-=380*dt;y=Math.max(0,y+v*dt)
 cells.forEach((a,i)=>{if(!got.has(i)&&Math.abs(a-x)<15&&Math.abs(y-(i===1?19:0))<15){got.add(i);update()}})
 if(x>=291&&got.size===3&&y===0){win=true;key=0;update()}
 }else if(win)launch+=dt
 draw(time)
 }else key=0
 let sr=sea.getBoundingClientRect();if(sr.bottom>0&&sr.top<innerHeight)dive(time)
 requestAnimationFrame(frame)
}
update();requestAnimationFrame(frame)
})()
