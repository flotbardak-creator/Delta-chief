// Знаки опасности (из Flotbardak IMDG)
(function(){const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=0;
const FL='M50 13c7 9 11 15 8 25 4-3 5-7 4-10 6 7 5 19-6 22H44c-10-2-13-13-6-21 0 4 2 7 4 9-3-9 2-17 8-25z';
const sym={
 flame:c=>`<path d="${FL}" fill="${c}"/><rect x="38" y="50" width="24" height="2.5" fill="${c}"/>`,
 skull:c=>`<circle cx="50" cy="24" r="9" fill="${c}"/><rect x="45" y="30" width="10" height="7" fill="${c}"/><circle cx="46.5" cy="23" r="2.5" fill="#fff"/><circle cx="53.5" cy="23" r="2.5" fill="#fff"/><path d="M36 38 64 50M64 38 36 50" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
 cyl:c=>`<rect x="44" y="16" width="12" height="32" rx="5" fill="${c}"/><rect x="47" y="11" width="6" height="6" fill="${c}"/>`,
 bomb:c=>`<circle cx="50" cy="35" r="8" fill="${c}"/><path d="M50 14v9M36 22l6 6M64 22l-6 6M31 35h8M61 35h8M38 46l5-4M62 46l-5-4" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`,
 oxi:c=>`<path d="M50 12c6 7 9 12 7 19 3-2 4-5 3-7 5 6 3 14-5 16H45c-8-2-10-10-5-16 0 3 1 5 3 6-2-7 2-12 7-18z" fill="${c}"/><circle cx="50" cy="44" r="7" fill="none" stroke="${c}" stroke-width="3"/>`,
 tre:c=>{let s=`<circle cx="50" cy="33" r="3.2" fill="${c}"/>`;[-90,30,150].forEach(a=>{const r=Math.PI/180,p=(ang,R)=>[50+R*Math.cos(ang*r),33+R*Math.sin(ang*r)].map(v=>v.toFixed(1)).join(' ');s+=`<path d="M${p(a-30,5)}L${p(a-30,15)}A15 15 0 0 1 ${p(a+30,15)}L${p(a+30,5)}A5 5 0 0 0 ${p(a-30,5)}z" fill="${c}"/>`});return s},
 bio:c=>`<g fill="none" stroke="${c}" stroke-width="3"><circle cx="50" cy="26" r="7"/><circle cx="43" cy="38" r="7"/><circle cx="57" cy="38" r="7"/></g><circle cx="50" cy="34" r="3" fill="${c}"/>`,
 corr:()=>`<path d="M33 15l9 3-3 9-9-3zM58 15l9 3-3 9-9-3z" fill="#111"/><path d="M36 30v3M61 30v3" stroke="#111" stroke-width="2"/><path d="M30 42h14v4H30zM56 40c4 0 10 2 12 6H56z" fill="#111"/>`,
};
function placard(c,sz=86){
 const id='p'+(++uid),D='50,2 98,50 50,98 2,50',I='50,7 93,50 50,93 7,50';
 let bg='#fff',top='',sy='',num=c,fg='#111',txt='';
 const clip=`<clipPath id="${id}"><polygon points="${D}"/></clipPath>`;
 const k=String(c);
 if(k.startsWith('1')){bg='#f68b1f';if(k.startsWith('1.4')||k.startsWith('1.5')||k.startsWith('1.6')){sy=`<text x="50" y="44" text-anchor="middle" font-size="24" font-weight="900" fill="#111">${k.slice(0,3)}</text>`}else sy=sym.bomb('#111');num='1';txt='EXPLOSIVE'}
 else if(k==='2.1'){bg='#e2231a';sy=sym.flame('#111');num='2';txt='FLAMMABLE GAS'}
 else if(k==='2.2'){bg='#1f9d55';sy=sym.cyl('#111');num='2';txt='NON-FLAMMABLE GAS'}
 else if(k==='2.3'){sy=sym.skull('#111');num='2';txt='TOXIC GAS'}
 else if(k==='3'){bg='#e2231a';sy=sym.flame('#111');txt='FLAMMABLE LIQUID'}
 else if(k==='4.1'){top=`<g clip-path="url(#${id})">${[0,1,2,3,4,5,6].map(i=>`<rect x="${7+i*13}" y="0" width="6.5" height="100" fill="#e2231a"/>`).join('')}</g>`;sy=sym.flame('#111');num='4'}
 else if(k==='4.2'){top=`<polygon points="2,50 98,50 50,98" fill="#e2231a"/>`;sy=sym.flame('#111');num='4'}
 else if(k==='4.3'){bg='#1d5fbf';sy=sym.flame('#111');num='4';txt='DANGEROUS WHEN WET'}
 else if(k==='5.1'){bg='#ffd200';sy=sym.oxi('#111');txt='OXIDIZER'}
 else if(k==='5.2'){bg='#ffd200';top=`<polygon points="50,2 98,50 2,50" fill="#e2231a"/>`;sy=sym.flame('#111');txt='ORGANIC PEROXIDE'}
 else if(k==='6.1'){sy=sym.skull('#111');num='6';txt='TOXIC'}
 else if(k==='6.2'){sy=sym.bio('#111');num='6';txt='INFECTIOUS'}
 else if(k==='7'||k==='7-I'){sy=sym.tre('#111');num='7';txt='RADIOACTIVE I'}
 else if(k==='7-II'||k==='7-III'){top=`<polygon points="50,2 98,50 2,50" fill="#ffd200"/>`;sy=sym.tre('#111');num='7';txt='RADIOACTIVE '+k.slice(2)}
 else if(k==='7E'){sy=`<text x="50" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="#111">FISSILE</text>`;num='7'}
 else if(k==='8'){top=`<polygon points="2,50 98,50 50,98" fill="#111"/>`;sy=sym.corr();num='8';fg='#fff';txt=''}
 else if(k==='9'||k==='9A'){top=`<g clip-path="url(#${id})">${[0,1,2,3,4,5,6].map(i=>`<rect x="${27+i*7}" y="0" width="3.5" height="50" fill="#111"/>`).join('')}</g>`;num='9';if(k==='9A')top+=`<rect x="34" y="56" width="32" height="12" rx="2" fill="#fff" stroke="#111" stroke-width="2"/><path d="M40 62h20" stroke="#111" stroke-width="2"/>`}
 else if(k==='LQ'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><defs>${clip}</defs><polygon points="${D}" fill="#fff"/><g clip-path="url(#${id})"><rect x="0" y="0" width="100" height="27" fill="#111"/><rect x="0" y="73" width="100" height="27" fill="#111"/></g><polygon points="${D}" fill="none" stroke="#111" stroke-width="2"/></svg>`}
 else if(k==='MP'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><polygon points="${D}" fill="#fff" stroke="#111" stroke-width="3"/><path d="M30 48c6-6 14-6 20 0-6 6-14 6-20 0zM50 48l7-5v10z" fill="#111"/><path d="M62 52V34" stroke="#111" stroke-width="3"/><path d="M62 30l-7 10h14z" fill="#111"/><path d="M22 60h56" stroke="#111" stroke-width="2"/><path d="M30 68l6-3 6 3" stroke="#111" stroke-width="2" fill="none"/></svg>`}
 else if(k==='EQ'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" fill="#fff" stroke="#e2231a" stroke-width="6" stroke-dasharray="6 4"/><circle cx="50" cy="40" r="17" fill="none" stroke="#e2231a" stroke-width="3"/><path d="M38 40h24M41 30h18M41 50h18M41 28v24" stroke="#e2231a" stroke-width="3" fill="none"/><text x="50" y="76" text-anchor="middle" font-size="10" fill="#111">класс *</text></svg>`}
 else if(k==='LIB'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><rect x="5" y="12" width="90" height="76" fill="#fff" stroke="#e2231a" stroke-width="5" stroke-dasharray="5 3"/><rect x="18" y="28" width="9" height="30" rx="2" fill="#111"/><rect x="30" y="22" width="12" height="36" rx="2" fill="#111"/><rect x="45" y="38" width="14" height="20" fill="#111"/><rect x="58" y="42" width="26" height="14" rx="5" fill="#111"/><path d="M70 22c4 5 6 8 4 13 2-1 3-3 2-5 4 4 2 10-4 11h-4c-5-1-6-6-3-10 0 2 1 3 2 4-1-5 1-9 3-13z" fill="#111"/><text x="50" y="78" text-anchor="middle" font-size="9" fill="#111">UN ____</text></svg>`}
 else if(k==='FUM'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><rect x="6" y="14" width="88" height="72" fill="#fff" stroke="#111" stroke-width="2.5"/><text x="50" y="25" text-anchor="middle" font-size="8" font-weight="900" fill="#111">DANGER</text><g transform="translate(15,20) scale(0.7)">${sym.skull('#111')}</g><text x="50" y="70" text-anchor="middle" font-size="5.2" fill="#111">THIS UNIT IS UNDER FUMIGATION</text><text x="50" y="80" text-anchor="middle" font-size="5.2" font-weight="700" fill="#111">DO NOT ENTER</text></svg>`}
 else if(k==='ARR'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><rect x="24" y="10" width="52" height="80" fill="#fff" stroke="#111" stroke-width="3"/><path d="M40 72V30M60 72V30" stroke="#111" stroke-width="5"/><path d="M32 34l8-14 8 14zM52 34l8-14 8 14z" fill="#111"/><rect x="32" y="76" width="36" height="5" fill="#111"/></svg>`}
 else if(k==='HOT'){return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100"><polygon points="50,8 95,88 5,88" fill="#fff" stroke="#e2231a" stroke-width="7"/><rect x="46" y="38" width="8" height="30" rx="4" fill="#e2231a"/><circle cx="50" cy="70" r="8" fill="#e2231a"/></svg>`}
 return`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100" role="img" aria-label="Класс ${esc(c)}"><defs>${clip}</defs><polygon points="${D}" fill="${bg}"/>${top}${sy}${txt?`<text x="50" y="64" text-anchor="middle" font-size="4.8" font-weight="700" fill="#111">${txt}</text>`:''}<text x="50" y="90" text-anchor="middle" font-size="13" font-weight="900" fill="${fg}">${num}</text><polygon points="${I}" fill="none" stroke="${fg}" stroke-width="1.3"/><polygon points="${D}" fill="none" stroke="#111" stroke-width="1"/></svg>`;
}
window.FB_PLACARD=placard;})();
