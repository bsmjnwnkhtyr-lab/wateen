const p=o=>String(o??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[t]),l=`
*{box-sizing:border-box}
body{margin:0;padding:28px 32px;font-family:'Cairo','Segoe UI',Tahoma,sans-serif;color:#0d1f45;background:#fff;font-size:13px;line-height:1.7}
h1{font-size:22px;margin:0 0 4px;color:#0b3d91}
h2{font-size:15px;margin:22px 0 8px;color:#0b3d91;border-bottom:2px solid #cfe0ff;padding-bottom:4px}
.sub{color:#4a5f8c;margin:0 0 14px}
table{width:100%;border-collapse:collapse;margin:8px 0}
th,td{border:1px solid #c9d7f2;padding:6px 8px;text-align:start;vertical-align:top}
th{background:#eef4ff}
.done{color:#0f7a4f;font-weight:700}
.muted{color:#6c84b4}
.stats{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}
.stat{flex:1;min-width:110px;border:1px solid #c9d7f2;border-radius:10px;padding:8px 10px;text-align:center}
.stat b{display:block;font-size:20px;color:#0b3d91}
.bar{height:10px;border-radius:99px;background:#e3ecff;overflow:hidden}
.bar i{display:block;height:100%;background:linear-gradient(90deg,#2f7bff,#43c8f5)}
.foot{margin-top:26px;color:#6c84b4;font-size:11px;text-align:center}
@page{margin:14mm}
`;function s({title:o,body:t,dir:i="rtl",lang:n="ar",css:a=""}){const e=window.open("","_blank","noopener=no,width=900,height=1000");if(!e)return!1;e.document.open(),e.document.write(`<!doctype html><html lang="${n}" dir="${i}"><head><meta charset="utf-8"><title>${p(o)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet">
<style>${l}${a}</style></head><body>${t}</body></html>`),e.document.close();const r=()=>{e.focus(),e.print()};return e.document.fonts?.ready?Promise.race([e.document.fonts.ready,new Promise(d=>setTimeout(d,1500))]).then(r):setTimeout(r,400),!0}export{p as e,s as p};
