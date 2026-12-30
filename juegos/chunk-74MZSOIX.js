var f=(a,n,e)=>Math.max(n,Math.min(e,a));function c(a,n){let e=(a^Math.imul(n+1,2654435761))>>>0;return e=Math.imul(e^e>>>16,569420461),e=Math.imul(e^e>>>15,1935289751),((e^e>>>15)>>>0)/4294967296}function M(a,n,e=null){let l=Math.min(n.puertas[0],e?.puertas[0]??1),u=Math.min(n.puertas[1],e?.puertas[1]??1),p=Math.max(n.cada,e?.cada||0),t=0,i=0,o=0,s=0;return()=>{let r=c(a,4*t)>.5+.14*i?1:-1;Math.abs(i)>=2&&(r=-Math.sign(i)),s>=3&&(r=-o);let m=l+(u-l)*c(a,4*t+1),h=r>0?"derecho":"izquierdo",v=p*(.94+.23*c(a,4*t+2)),x=c(a,4*t+3)>.5?1:0;return s=r===o?s+1:1,i+=r,o=r,t++,{lado:h,x:r*f(m,0,1),tiempo:v,color:x}}}function z(a,n=0){let e=6.28*c(a,55),l=6.28*c(a,634),u=t=>1.02*Math.sin(t*.103+e)+.38*Math.sin(t*.192+l)+1.21*Math.sin(.057*t-e);return{caida:t=>.18-.10506*Math.cos(t*.103+e)-.07296*Math.cos(t*.192+l)-.06897*Math.cos(.057*t-e),altura(t,i,o){let s=t-o,r=i-n,m=Math.max(0,Math.abs(r)-(n?9:5.5)),h=f(r,-11,11)*.038*Math.sin(s*.072+l),v=m*(.17+.07*Math.sin(s*.17+i*.35));return .18*o+u(s)-u(t)+h+v},ondas(t,i=[]){let o=2*Math.PI;return[(t*.103+e)%o,(t*.192+l)%o,(.057*t-e)%o,(t*.072+l)%o,t*.17%o,u(t),n,n?9:5.5].forEach((s,r)=>{i[r]=s}),i}}}var b=`
uniform float nieve[8];
float alturaNieve(float x, float z) {
  float lado = x - nieve[6];
  float margen = max(0.0, abs(lado) - nieve[7]);
  return 0.18 * z + 1.02 * sin(nieve[0] - 0.103 * z) + 0.38 * sin(nieve[1] - 0.192 * z) + 1.21 * sin(nieve[2] - 0.057 * z) - nieve[5]
    + clamp(lado, -11.0, 11.0) * 0.038 * sin(nieve[3] - 0.072 * z) + margen * (0.17 + 0.07 * sin(nieve[4] - 0.17 * z + 0.35 * x));
}
float anchoNieve(float x, float z) {
  float lado = x - nieve[6];
  float margen = max(0.0, abs(lado) - nieve[7]);
  float onda = nieve[4] - 0.17 * z + 0.35 * x;
  return (abs(lado) < 11.0 ? 0.038 * sin(nieve[3] - 0.072 * z) : 0.0) + (margen > 0.0 ? sign(lado) * (0.17 + 0.07 * sin(onda)) + margen * 0.0245 * cos(onda) : 0.0);
}
float largoNieve(float x, float z) {
  float lado = x - nieve[6];
  float margen = max(0.0, abs(lado) - nieve[7]);
  return 0.18 - 0.10506 * cos(nieve[0] - 0.103 * z) - 0.07296 * cos(nieve[1] - 0.192 * z) - 0.06897 * cos(nieve[2] - 0.057 * z)
    - clamp(lado, -11.0, 11.0) * 0.002736 * cos(nieve[3] - 0.072 * z) - margen * 0.0119 * cos(nieve[4] - 0.17 * z + 0.35 * x);
}`,g=({puertas:a,cada:n,mitad:e})=>({puertas:a,cada:n,mitad:e});function d(a){return!Array.isArray(a?.puertas)||a.puertas.length!==2||!a.puertas.every(n=>Number.isFinite(n)&&n>0&&n<=1)||a.puertas[0]>a.puertas[1]||!Number.isFinite(a.cada)||!Number.isFinite(a.mitad)?null:{puertas:a.puertas,cada:f(a.cada,1.45,3.4),mitad:f(a.mitad,.55,1.1)}}export{M as a,z as b,b as c,g as d,d as e};
