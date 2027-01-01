const games=[['🎰','Lucky Reels','slots'],['🍒','Fruit Spin','slots'],['🚀','Star Dash','arcade'],['🧱','Block Break','arcade'],['🐟','Reef Catch','fishing'],['🦈','Deep Hunt','fishing'],['🃏','Solitaire','cards'],['♠️','Card Match','cards'],['🧩','Tile Puzzle','puzzle'],['🔢','Number Merge','puzzle'],['🎲','Ludo','casual'],['🎯','Dart Club','casual']];
const cats={all:['All','সব'],slots:['Slots','স্লট'],arcade:['Arcade','আর্কেড'],fishing:['Fishing','ফিশিং'],cards:['Cards','কার্ড'],puzzle:['Puzzle','পাজল'],casual:['Casual','ক্যাজুয়াল']};
const bn={login:'লগইন',register:'রেজিস্টার',h1:'প্রিমিয়াম গেমিং ক্লাব',p1:'SK999-এ স্বাগতম। ভার্চুয়াল কয়েন দিয়ে আনন্দের জন্য খেলুন।',h2:'প্রতিদিন ফ্রি কয়েন',p2:'সদস্য অ্যাকাউন্ট চালু হলে দৈনিক পুরস্কার পাওয়া যাবে।',h3:'পাঁচটি VIP লেভেল',p3:'খেলে ব্রোঞ্জ থেকে ডায়মন্ডে উঠুন।',popular:'জনপ্রিয় গেম',reward:'দৈনিক পুরস্কার',free:'ফ্রি খেলুন',freep:'কয়েনের কোনো নগদ মূল্য নেই, কেনা বা তোলা যায় না।',vip:'VIP সদস্যপদ',news:'ঘোষণা',newsp:'SK999 তৈরি হচ্ছে। অ্যাকাউন্ট ও গেম এখনো চালু হয়নি।',home:'হোম',gamesTab:'গেম',activity:'কার্যকলাপ',rewardsTab:'পুরস্কার',account:'অ্যাকাউন্ট'};
const pages={about:'SK999 is a free-to-play gaming club. Coins have no cash value.',contact:'Support details will be added before launch.',privacy:'This preview collects no personal data and has no accounts. Fonts load from Google Fonts.',terms:'Entertainment only. No betting, deposits, withdrawals or cash prizes.'};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
let isBn=false,cat='all';
$$('[data-t]').forEach(e=>e.dataset.en=e.textContent);
const show=t=>{$('#msg').textContent=t;$('#box').showModal()};
const soon=()=>show(isBn?'শীঘ্রই আসছে।':'Coming soon. This part is not built yet.');
function render(){
  const i=isBn?1:0;
  $('#cats').innerHTML=Object.entries(cats).map(([k,v])=>`<button data-c="${k}" class="${k===cat?'on':''}">${v[i]}</button>`).join('');
  $('#grid').innerHTML=games.filter(g=>cat==='all'||g[2]===cat).map(g=>`<button data-soon><i>${g[0]}</i>${g[1]}<small>${isBn?'শীঘ্রই':'Soon'}</small></button>`).join('');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.c){cat=b.dataset.c;render()}
  else if(b.dataset.page)show(pages[b.dataset.page]);
  else if('soon' in b.dataset)soon();
  else if(b.id==='lang'){
    isBn=!isBn;b.textContent=isBn?'EN':'বাংলা';document.documentElement.lang=isBn?'bn':'en';
    $$('[data-t]').forEach(x=>x.textContent=isBn?bn[x.dataset.t]:x.dataset.en);render();
  }
});
const s=$('#slider');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
  setInterval(()=>{const n=Math.round(s.scrollLeft/s.clientWidth)+1;s.scrollTo({left:(n%3)*s.clientWidth,behavior:'smooth'})},5000);
render();
