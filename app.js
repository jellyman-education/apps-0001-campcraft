const $=id=>document.getElementById(id);
const fields=['style','people','days','weather','facilities','activity'];
for(let i=1;i<=12;i++){$('people').add(new Option(i+' '+(i===1?'person':'people'),i));$('days').add(new Option(i+' '+(i===1?'day / overnight':'days'),i))}
$('people').value='2';$('days').value='3';
let groups=[], checked=new Set(), active={};
const icons={'Shelter & sleep':'⛺','Cooking & food':'🍳','Water & hygiene':'💧','Clothing':'🧥','Lighting & power':'🔦','Safety & tools':'🧭','Camp comfort':'🪑','Activities':'🎣','Travel & essentials':'🎒'};
function build(s){
 const p=+s.people,d=+s.days, hike=s.style==='hike',car=s.style==='car',van=s.style==='caravan',remote=s.facilities==='remote',full=s.facilities==='full';
 const g={};const add=(category,item,qty='')=>{(g[category]??=[]).push({id:category+'|'+item,item,qty});};
 const a=(...items)=>items.forEach(x=>add('Shelter & sleep',...Array.isArray(x)?x:[x]));
 if(!car&&!van){a(['Tent(s)',hike?'Lightweight, rated for group': 'Capacity for '+p+' people'],'Groundsheet / footprint','Tent poles and stakes','Guy lines');if(!hike)a('Mallet / hammer','Additional rope','Inside tent rug');}
 if(car)a('Window shades / privacy curtains','Ventilated car sleeping setup','Sleeping platform or mat');if(van)a('Levelling blocks','Wheel chocks','Bedding','Caravan hookup kit');
 if(!van)a(['Sleeping bags',p+' × weather-appropriate'],['Sleeping mats',p+' ×'],['Pillows',p+' ×']);
 const c=(...items)=>items.forEach(x=>add('Cooking & food',...Array.isArray(x)?x:[x]));
 c([hike?'Lightweight camping stove':'Portable camp stove','Use only where permitted'],'Compatible fuel', 'Lighter / matches','Pot with lid');
 if(!hike)c('Frying pan','Chopping board','Cooking utensils','Oil, salt & pepper','Cooler or icebox','Ice packs');
 c(['Meals & snacks',p*d+' person-days; plan each meal'],['Eating utensils',p+' sets'],['Plates / bowls',p+' ×'],['Mugs or cups',p+' ×'],'Food storage containers','Rubbish bags');
 const w=(...items)=>items.forEach(x=>add('Water & hygiene',...Array.isArray(x)?x:[x]));
 w(['Drinking water',remote?'Plan supply + emergency reserve for '+p*d+' person-days':'Refillable bottles + verified refill supply'],'Hand sanitiser','Toothbrush & toothpaste','Soap','Toilet paper',['Towels',p+' ×'],'Dishwashing liquid & sponge','Personal toiletries');
 if(remote)w('Water storage containers','Water treatment suitable for source','Toilet kit / waste bags');else if(!full&&!hike)w('Water storage container');
 const cl=(...items)=>items.forEach(x=>add('Clothing',...Array.isArray(x)?x:[x]));
 cl(['Underwear',p*d+' changes'],['Socks',p*d+' pairs'],['T-shirts',p*Math.min(d,4)+' × (wash if needed)'],'Comfortable pants / shorts','Sleepwear','Sturdy shoes','Sun hat & sunglasses','Warm layer','Rain jacket');
 if(s.weather==='cold')cl('Thermal base layers','Beanie & gloves','Insulated jacket','Extra warm socks');
 if(s.weather==='hot')cl('Lightweight sun-protective clothing','Extra drinking water capacity');
 if(s.weather==='wet')cl('Waterproof pants','Spare dry clothes','Waterproof packing bags');
 const l=(...items)=>items.forEach(x=>add('Lighting & power',...Array.isArray(x)?x:[x]));
 l(['Headlamps',p+' ×'],'Spare batteries / charging cables','Phone power bank');if(!hike)l('Camp lantern');if(full&&!hike)l('Approved site-compatible electrical lead');
 const safe=(...items)=>items.forEach(x=>add('Safety & tools',...Array.isArray(x)?x:[x]));
 safe('First aid kit','Personal medication','Sunscreen','Insect repellent','Offline maps','Emergency contact details','Whistle','Multipurpose tool');if(!hike)safe('Pliers','Duct tape','Repair kit');if(remote||hike)safe('Emergency shelter','Personal locator beacon or satellite messenger','Leave trip plan with trusted contact');
 if(!hike){const comfort=(...items)=>items.forEach(x=>add('Camp comfort',...Array.isArray(x)?x:[x]));comfort(['Camping chairs',p+' ×'],'Cooking table','Eating table','Shade shelter / tarp','Camp games');if(s.weather==='wet')comfort('Extra waterproof tarp');}
 const act=(...items)=>items.forEach(x=>add('Activities',...Array.isArray(x)?x:[x]));
 if(s.activity==='fish')act('Fishing rods & reels','Tackle box','Bait or lures','Fishing licence (if required)','Fish handling tools','Cooler or insulated catch bag');
 if(s.activity==='walk'||hike)act('Daypack','Trail map','Walking shoes','Blister care','Trail snacks');
 if(s.activity==='swim')act('Swimwear','Beach towel','Waterproof bag','Flotation aids where appropriate');
 if(s.activity==='family')act('Children’s spare clothes','Child-specific sleeping gear','Age-appropriate snacks','Toys / activities','Child-specific toiletries & medication');
 if(s.activity==='relax')act('Books / cards','Binoculars');
 const t=(...items)=>items.forEach(x=>add('Travel & essentials',...Array.isArray(x)?x:[x]));
 t('Camp booking / permits','Phone & charger','Wallet / identification','Keys','Weather forecast & route plan');if(!hike)t('Vehicle fuel','Spare tyre & jack','Tyre pressure check');
 return Object.entries(g).map(([name,items])=>({name,items}));
}
function save(){try{localStorage.setItem('campcraft-v1',JSON.stringify({active,checked:[...checked]}))}catch{}}
function update(){let n=0,total=0;groups.forEach(g=>{const count=g.items.filter(x=>checked.has(x.id)).length;n+=count;total+=g.items.length;g.counter.textContent=count+'/'+g.items.length});const percent=total?Math.round(n/total*100):0;$('packed').textContent=n+' of '+total+' items packed';$('percent').textContent=percent+'% packed';$('fill').style.width=percent+'%';document.querySelector('.track').setAttribute('aria-valuenow',percent);save();}
function render(){groups=build(active);$('summary').replaceChildren();for(const f of fields){let el=document.createElement('span');el.className='chip';el.textContent=Array.from($(f).options).find(o=>o.value===active[f])?.textContent||active[f];$('summary').append(el)}$('groups').replaceChildren();for(const g of groups){const section=document.createElement('section');section.className='group';const title=document.createElement('div');title.className='group-title';const icon=document.createElement('span');icon.className='group-icon';icon.textContent=icons[g.name];const name=document.createElement('span');name.textContent=g.name;g.counter=document.createElement('span');title.append(icon,name,g.counter);section.append(title);for(const item of g.items){const label=document.createElement('label');label.className='item';const cb=document.createElement('input');cb.type='checkbox';cb.checked=checked.has(item.id);const info=document.createElement('div');info.className='item-text';info.textContent=item.item;if(item.qty){const qty=document.createElement('div');qty.className='quantity';qty.textContent=item.qty;info.append(qty)}cb.addEventListener('change',()=>{if(cb.checked)checked.add(item.id);else checked.delete(item.id);update()});label.append(cb,info);section.append(label)}$('groups').append(section)}update()}
function formState(){return Object.fromEntries(fields.map(f=>[f,$(f).value]))}
$('trip-form').addEventListener('submit',e=>{e.preventDefault();const next=formState();if(fields.some(f=>next[f]!==active[f]))checked=new Set();active=next;render();$('status').textContent='Packing list updated.';if(innerWidth<651)$('checklist').scrollIntoView({behavior:'smooth',block:'start'})});
$('reset').addEventListener('click',()=>{checked.clear();render();$('status').textContent='All items unchecked.'});
$('print').addEventListener('click',()=>window.print());
$('copy').addEventListener('click',async()=>{const text='CAMPCRAFT PACKING CHECKLIST\n'+fields.map(f=>Array.from($(f).options).find(o=>o.value===active[f])?.textContent).join(' • ')+'\n\n'+groups.map(g=>g.name.toUpperCase()+'\n'+g.items.map(x=>(checked.has(x.id)?'[x] ':'[ ] ')+x.item+(x.qty?' — '+x.qty:'')).join('\n')).join('\n\n');try{await navigator.clipboard.writeText(text);$('status').textContent='Checklist copied.'}catch{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();try{if(!document.execCommand('copy'))throw Error();$('status').textContent='Checklist copied.'}catch{$('status').textContent='Copy unavailable in this browser. Use Print instead.'}t.remove()}});
try{const saved=JSON.parse(localStorage.getItem('campcraft-v1'));if(saved?.active){for(const f of fields)if(Array.from($(f).options).some(o=>o.value===saved.active[f]))$(f).value=saved.active[f];checked=new Set(saved.checked||[])}}catch{}
active=formState();render();
