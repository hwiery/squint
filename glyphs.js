// Two sets of the same sixteen signs on a 100 x 100 plate. W = white shape, C = cut back to the plate colour.
const L='fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
const NAMES=[['toilet','Toilets'],['exit','Way out'],['lift','Lift'],['stairs','Stairs'],['wait','Waiting'],['info','Reception'],['pharm','Pharmacy'],['xray','X-ray'],['blood','Blood tests'],['eye','Eyes'],['child','Children'],['baby','Maternity'],['heart','Heart'],['tooth','Teeth'],['quiet','Quiet room'],['cafe','Café']];
// Set A: the outline style, the usual starting point
const A={
toilet:`<g ${L}><circle cx="33" cy="26" r="6"/><path d="M26 38h14v22h-3v18h-8V60h-3z"/><circle cx="67" cy="26" r="6"/><path d="M62 38h10l7 24h-7v16H62V62h-7z"/></g>`,
exit:`<g ${L}><path d="M54 24H26v52h28M44 50h34M66 38l12 12-12 12"/></g>`,
lift:`<g ${L}><rect x="24" y="22" width="52" height="56" rx="4"/><path d="M42 58V42M36 47l6-6 6 6M58 42v16M52 53l6 6 6-6"/></g>`,
stairs:`<g ${L}><path d="M22 76h14V62h14V48h14V34h14"/></g>`,
wait:`<g ${L}><circle cx="50" cy="50" r="27"/><path d="M50 34v17l11 7"/></g>`,
info:`<g ${L}><circle cx="50" cy="50" r="27"/><path d="M50 47v17M50 36v.5"/></g>`,
pharm:`<g ${L}><g transform="rotate(-45 50 50)"><rect x="22" y="38" width="56" height="24" rx="12"/><path d="M50 38v24"/></g></g>`,
xray:`<g ${L}><rect x="24" y="22" width="52" height="56" rx="4"/><path d="M50 32v36M38 40h24M36 50h28M38 60h24"/></g>`,
blood:`<g ${L}><path d="M50 22c10 14 19 24 19 36a19 19 0 0 1-38 0c0-12 9-22 19-36z"/></g>`,
eye:`<g ${L}><path d="M20 50c9-14 19-20 30-20s21 6 30 20c-9 14-19 20-30 20s-21-6-30-20z"/><circle cx="50" cy="50" r="9"/></g>`,
child:`<g ${L}><circle cx="50" cy="29" r="8"/><path d="M50 40v20M36 47h28M50 60l-9 18M50 60l9 18"/></g>`,
baby:`<g ${L}><circle cx="50" cy="50" r="27"/><path d="M41 45v.5M59 45v.5M41 58c5 6 13 6 18 0M50 23c-5 5-1 10 4 8"/></g>`,
heart:`<g ${L}><path d="M50 76C34 63 23 53 23 41a14 14 0 0 1 27-5 14 14 0 0 1 27 5c0 12-11 22-27 35z"/></g>`,
tooth:`<g ${L}><path d="M50 30c-8-6-23-5-23 10 0 10 5 14 7 24 1 8 2 14 6 14 6 0 4-18 10-18s4 18 10 18c4 0 5-6 6-14 2-10 7-14 7-24 0-15-15-16-23-10z"/></g>`,
quiet:`<g ${L}><path d="M70 60A26 26 0 1 1 44 27a21 21 0 0 0 26 33z"/></g>`,
cafe:`<g ${L}><path d="M28 42h36v18a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14zM64 47h5a7 7 0 0 1 0 14h-5M40 24v9M52 24v9"/></g>`};
// Set M: the same outlines, simply made as heavy as they will go
const M=Object.fromEntries(Object.entries(A).map(([k,v])=>[k,v.replace('stroke-width="4"','stroke-width="9"')]));
// Set B: drawn from the blur backwards
const B={
toilet:`<g fill="#fff"><circle cx="28" cy="19" r="9"/><rect x="17" y="31" width="22" height="55" rx="4"/><circle cx="72" cy="19" r="9"/><path d="M66 31h12l12 55H54z"/></g>`,
exit:`<path fill="#fff" d="M4 39h25V19l34 31-34 31V61H4z"/><rect x="73" y="8" width="20" height="84" rx="3" fill="#fff"/>`,
lift:`<path fill="#fff" d="M50 8l34 35H16zM50 92L16 57h68z"/>`,
stairs:`<path fill="#fff" d="M8 92V74h21V53h21V32h21V11h21v81z"/>`,
wait:`<path fill="#fff" d="M14 10h20v40h48v42H64V70H34v22H14z"/>`,
info:`<g fill="#fff"><circle cx="50" cy="20" r="12"/><rect x="39" y="38" width="22" height="54" rx="3"/></g>`,
pharm:`<g transform="rotate(-45 50 50)"><rect x="2" y="32" width="96" height="36" rx="18" fill="#fff"/><path d="M56 40h24a10 10 0 0 1 0 20H56z" fill="#12355b"/></g>`,
xray:`<g fill="#fff"><rect x="8" y="12" width="84" height="16" rx="4"/><rect x="8" y="42" width="84" height="16" rx="4"/><rect x="8" y="72" width="84" height="16" rx="4"/><rect x="44" y="12" width="12" height="76"/></g>`,
blood:`<path fill="#fff" d="M50 6c12 19 28 34 28 54a28 28 0 0 1-56 0c0-20 16-35 28-54z"/>`,
eye:`<path fill="#fff" d="M3 50c13-22 29-31 47-31s34 9 47 31c-13 22-29 31-47 31S16 72 3 50z"/><circle cx="50" cy="50" r="17" fill="#12355b"/>`,
child:`<g fill="#fff"><circle cx="50" cy="22" r="13"/><path d="M8 14l12-8 22 32h16L80 6l12 8-28 42v36H36V56z"/></g>`,
baby:`<path fill="#fff" d="M58 6A44 44 0 0 0 58 94A62 62 0 0 1 58 6z"/><circle cx="68" cy="50" r="17" fill="#fff"/>`,
heart:`<path fill="#fff" d="M50 92C24 71 6 56 6 35a23 23 0 0 1 44-9 23 23 0 0 1 44 9c0 21-18 36-44 57z"/>`,
tooth:`<path fill="#fff" d="M10 30C10 6 32 5 50 15 68 5 90 6 90 30c0 22-9 30-12 62H64c-2-20-5-32-14-32s-12 12-14 32H22C19 60 10 52 10 30z"/>`,
quiet:`<path fill="#fff" d="M14 60a36 36 0 0 1 72 0z"/><rect x="5" y="71" width="90" height="19" rx="3" fill="#fff"/>`,
cafe:`<path fill="#fff" d="M10 26h58v8h10a15 15 0 0 1 0 32H67a26 26 0 0 1-14 8H25a22 22 0 0 1-15-20zM68 44v12h9a6 6 0 0 0 0-12z"/><rect x="6" y="82" width="70" height="10" rx="3" fill="#fff"/>`};
const plate=(g,bg='#12355b')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="10" fill="${bg}"/>${g}</svg>`;
if(typeof module!=='undefined')module.exports={A,M,B,NAMES,plate};
