(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.NuclearLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const C=2.99792458e8, MEV=1.602176634e-13, NA=6.02214076e23, MASS_U235=235, MASS_DT=5;
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function fission(mev,mass){
  const E=num(mev,'طاقة الانشطار الواحد'),M=num(mass,'كتلة الوقود');
  if(E<=0)throw Error('طاقة الانشطار يجب أن تكون أكبر من صفر.');
  if(M<=0)throw Error('كتلة الوقود يجب أن تكون أكبر من صفر.');
  const perEvent=E*MEV,nuclei=M/MASS_U235*NA,total=perEvent*nuclei;
  return {perEvent,nuclei,total,mj:total/1e6,kwh:total/3.6e6,perKg:total/(M/1000),massConverted:total/(C*C)};
}
function reactor(mw,eff,mev){
  const P=num(mw,'القدرة الكهربية'),N=num(eff,'الكفاءة'),E=num(mev,'طاقة الانشطار الواحد');
  if(P<=0)throw Error('القدرة الكهربية يجب أن تكون أكبر من صفر.');
  if(N<=0||N>100)throw Error('الكفاءة تكون أكبر من صفر وحتى 100 بالمئة.');
  if(E<=0)throw Error('طاقة الانشطار يجب أن تكون أكبر من صفر.');
  const thermalMW=P/(N/100),perEvent=E*MEV,perSecond=thermalMW*1e6/perEvent;
  const gramPerSecond=perSecond/NA*MASS_U235,gramPerDay=gramPerSecond*86400;
  const convertedPerDay=thermalMW*1e6*86400/(C*C)*1000;
  return {thermalMW,perEvent,perSecond,gramPerSecond,gramPerDay,kgPerYear:gramPerDay*365/1000,convertedPerDay};
}
function fusion(mev,mass){
  const E=num(mev,'طاقة الاندماج الواحد'),M=num(mass,'كتلة الخليط');
  if(E<=0)throw Error('طاقة الاندماج يجب أن تكون أكبر من صفر.');
  if(M<=0)throw Error('كتلة الخليط يجب أن تكون أكبر من صفر.');
  const perEvent=E*MEV,pairs=M/MASS_DT*NA,total=perEvent*pairs;
  return {perEvent,pairs,total,mj:total/1e6,perKg:total/(M/1000),massConverted:total/(C*C)};
}
function compare(fusionMev,fissionMev){
  const F=num(fusionMev,'طاقة الاندماج الواحد');
  const N=num(fissionMev===undefined?200:fissionMev,'طاقة الانشطار الواحد');
  if(F<=0)throw Error('طاقة الاندماج يجب أن تكون أكبر من صفر.');
  if(N<=0)throw Error('طاقة الانشطار يجب أن تكون أكبر من صفر.');
  const fusionPerKg=F*MEV/(MASS_DT*1e-3/NA),fissionPerKg=N*MEV/(MASS_U235*1e-3/NA);
  return {fusionPerKg,fissionPerKg,ratio:fusionPerKg/fissionPerKg};
}
return {fission,reactor,fusion,compare,fmt,C,MEV,NA,MASS_U235,MASS_DT};
}));