document.getElementById('analyze').addEventListener('click',()=>{
  const price=parseFloat(document.getElementById('price').value);
  const atr=parseFloat(document.getElementById('atr').value);
  const bias=document.getElementById('bias').value;
  const posture=document.getElementById('posture').value;
  const results=document.getElementById('results');
  results.innerHTML='';

  if(isNaN(price)||isNaN(atr)){results.innerHTML='<p>Enter price and ATR.</p>';return;}

  const setups=[];
  const dirs=bias==='long'?'BUY':bias==='short'?'SELL':'MIX';

  // Example calculation
  const entry=price+(bias==='long'?-0.2*atr:0.2*atr);
  const tp1=entry+(bias==='long'?0.5*atr:-0.5*atr);
  const tp2=entry+(bias==='long'?1.0*atr:-1.0*atr);
  const sl=entry+(bias==='long'?-1.5*atr:1.5*atr);

  results.innerHTML=`<div class="card"><b>${dirs}</b><br>Entry: ${entry.toFixed(2)}<br>TP1: ${tp1.toFixed(2)}<br>TP2: ${tp2.toFixed(2)}<br>SL: ${sl.toFixed(2)}</div>`;
});
