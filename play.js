// Original brick game. Coordinates are independent of the canvas display size.
(()=>{
  const canvas=$('#game'),g=canvas.getContext('2d'),btn=$('#start');
  const W=1000,H=530,Y=495,R=9,accent='#ff4a2b';
  const letters={
    A:['01110','10001','10001','11111','10001','10001','10001'],
    I:['11111','00100','00100','00100','00100','00100','11111'],
    T:['11111','00100','00100','00100','00100','00100','00100'],
    H:['10001','10001','10001','11111','10001','10001','10001'],
    S:['01111','10000','10000','01110','00001','00001','11110'],
    P:['11110','10001','10001','11110','10000','10000','10000']
  };
  let mode='ready',lives,points,blocks,ball,paddle,target,last,fragments=[];
  const keys=new Set();
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  function center(){
    paddle=target=W/2;
    ball={x:500,y:413,vx:(Math.random()>.5?1:-1)*170,vy:-355};
  }
  function reset(){
    lives=3;points=0;blocks=[];fragments=[];center();
    ['AI THAT','SHIPS'].forEach((line,i)=>{
      let x=(W-(line.length*6-1)*21)/2;
      for(const char of line){
        letters[char]?.forEach((row,r)=>[...row].forEach((c,k)=>{
          if(c==='1')blocks.push({x:x+k*21,y:47+i*180+r*21});
        }));
        x+=126;
      }
    });
    hud();
  }
  function hud(){
    $('#score').textContent='Score '+String(points).padStart(3,'0');
    $('#lives').textContent='Lives '+'●'.repeat(lives)+'○'.repeat(3-lives);
  }
  function change(state){
    mode=state;
    const [label,caption]=({
      ready:['Start game','Ready to play?'],running:['Pause','In play'],paused:['Resume','Paused'],
      lost:['Continue','Ball lost'],over:['Play again','Game over'],won:['Play again','All clear!']
    })[state];
    btn.textContent=label;$('#status').textContent=caption;
    render();
  }
  function start(){
    if(mode==='running'){change('paused');return}
    if(mode==='over'||mode==='won')reset();
    canvas.focus({preventScroll:true});
    change('running');last=performance.now();
  }
  btn.onclick=start;
  function move(e){
    const rect=canvas.getBoundingClientRect();
    target=clamp((e.clientX-rect.left)*W/rect.width,92,W-92);
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    if(mode!=='running')start();
    move(e);
  };
  canvas.onpointermove=e=>{if(mode==='running')move(e)};
  canvas.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight','Space'].includes(e.code)){
      e.preventDefault();
      if(e.code==='Space'&&!e.repeat)start();
      else keys.add(e.code);
    }
  };
  window.addEventListener('keyup',e=>keys.delete(e.code));
  function pause(){keys.clear();if(mode==='running')change('paused')}
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(canvas);
  function step(dt){
    if(keys.has('ArrowLeft')||keys.has('ArrowRight'))target=clamp(target+(keys.has('ArrowRight')?1:-1)*dt*780,92,W-92);
    paddle+=clamp(target-paddle,-dt*1600,dt*1600);
    const b=ball,ox=b.x,oy=b.y;
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<R||b.x>W-R){b.x=clamp(b.x,R,W-R);b.vx*=-1}
    if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)}
    if(b.vy>0&&oy+R<=Y&&b.y+R>=Y&&Math.abs(b.x-paddle)<92+R){
      const angle=(b.x-paddle)/101*1.1,speed=Math.min(600,Math.hypot(b.vx,b.vy)+10);
      b.y=Y-R;b.vx=Math.sin(angle)*speed;b.vy=-Math.cos(angle)*speed;
    }
    if(b.y>H+R){
      lives--;hud();center();change(lives?'lost':'over');return
    }
    for(let i=0;i<blocks.length;i++){
      const o=blocks[i];
      const dx=b.x-clamp(b.x,o.x,o.x+18),dy=b.y-clamp(b.y,o.y,o.y+18);
      if(dx*dx+dy*dy>R*R)continue;
      if(Math.abs(dx)>Math.abs(dy)){b.vx*=-1;b.x=ox}else{b.vy*=-1;b.y=oy}
      blocks.splice(i,1);points+=10;hud();
      if(!reduced)for(let j=0;j<7;j++)fragments.push({x:o.x+9,y:o.y+9,vx:Math.random()*280-140,vy:-Math.random()*180,t:.38});
      if(!blocks.length)change('won');
      break;
    }
    for(const p of fragments){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=720*dt;p.t-=dt}
    fragments=fragments.filter(p=>p.t>0);
  }
  function render(){
    g.clearRect(0,0,W,H);
    g.fillStyle='#f6f6f4';
    for(const o of blocks)g.fillRect(o.x,o.y,18,18);
    for(const p of fragments){g.globalAlpha=p.t/.38;g.fillRect(p.x,p.y,4,4)}
    g.globalAlpha=1;g.fillStyle=accent;g.shadowColor=accent;g.shadowBlur=12;
    g.beginPath();g.arc(ball.x,ball.y,R,0,Math.PI*2);g.fill();
    g.beginPath();g.roundRect(paddle-92,Y,184,14,7);g.fill();g.shadowBlur=0;
  }
  function loop(now){
    if(mode==='running'){
      let dt=clamp((now-last)/1000,0,.04);last=now;
      while(dt>0&&mode==='running'){step(Math.min(dt,.006));dt-=.006}
      render();
    }
    requestAnimationFrame(loop)
  }
  reset();render();requestAnimationFrame(loop);
})();
