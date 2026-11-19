// Gentle peripheral streaks. The central 40% stays clear at every intensity.
export function drawWind(context, width, height, time, speed, boost, enabled, crosswind=0) {

  if (!enabled || speed <= 85) return;
  const intensity=Math.max(0,Math.min(1,(speed-85)/200));
  context.lineCap='round';
  if(Math.abs(crosswind)>.03){
    const side=Math.sign(crosswind);
    for(let i=0;i<4;i++){
      const phase=(time*2+i*.27)%1;
      const x=width*(side>0 ? .035+phase*.22 : .965-phase*.22);
      const y=height*(.26+.12*i);
      const tail=x-side*width*.06;
      const gradient=context.createLinearGradient(tail,y,x,y);
      gradient.addColorStop(0,'rgba(244,250,246,0)');
      gradient.addColorStop(1,`rgba(244,250,246,${.36*Math.abs(crosswind)*Math.sin(Math.PI*phase)})`);
      context.strokeStyle=gradient;context.lineWidth=1.25;
      context.beginPath();context.moveTo(tail,y+2);context.lineTo(x,y);context.stroke();
    }
  }
  for (const side of [-1,1]) for (let i=0;i<7;i++) {
    const phase=(time+i*.618+(side>0?.31:0))%1;
    const alpha=Math.sin(phase*Math.PI)**2*intensity*(.16+boost*.10);
    const x=width*(.5+side*(.32+.22*phase));
    const y=height*(.2+(i/6)*.68)+(phase-.5)*(i-3)*height*.035;
    const length=width*(.018+intensity*.045+boost*.018);
    const tailX=x-side*length,tailY=y-(y-height*.5)*.09;
    const gradient=context.createLinearGradient(tailX,tailY,x,y);
    gradient.addColorStop(0,'rgba(210,248,255,0)');gradient.addColorStop(1,`rgba(${boost>0?'160,236,249':'240,253,255'},${alpha})`);
    context.strokeStyle=gradient;context.lineWidth=.8+intensity*.5;
    context.beginPath();context.moveTo(tailX,tailY);context.lineTo(x,y);context.stroke();
  }
}
