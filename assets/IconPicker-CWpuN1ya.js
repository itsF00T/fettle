import{o as e}from"./rolldown-runtime-DUjHZjTj.js";import{R as t,bt as n,vt as r}from"./index-BECe_v6M.js";import{a as i,c as a,n as o,o as s,r as c,s as l,t as u}from"./Pic-Bq7syBv6.js";var d=e(n(),1),f={iconBtn:`_iconBtn_1fh47_1`,dlg:`_dlg_1fh47_4`,rise:`_rise_1fh47_25`,pickHead:`_pickHead_1fh47_7`,x:`_x_1fh47_10`,pickTop:`_pickTop_1fh47_11`,pickAll:`_pickAll_1fh47_16`,pickGrid:`_pickGrid_1fh47_18`},p=r(),m=e=>e.trim().split(`
`).map(e=>{let[t,n,r=``]=e.split(`|`).map(e=>e.trim());return{name:t,label:n,find:`${n} ${r}`.toLowerCase()}}),h=[[`Subjects`,m(`calculator|Calculator|math algebra accounting
setsquare|Ruler|geometry architecture drafting
bars|Chart|statistics economics
flask|Flask|chemistry
testtube|Test tubes|lab science biochemistry
atom|Atom|physics
magnet|Magnet|physics electricity
microscope|Microscope|biology lab science
plant|Plant|biology botany
dna|DNA|genetics biology
tree|Tree|environment ecology
globe|Globe|geography world social studies
planet|Planet|astronomy space
book|Book|reading literature english
abc|ABC|language education filipino
temple|Temple|history government politics
gavel|Gavel|law ethics
code|Code|programming computer science
laptop|Laptop|computer online ict
gear|Gear|engineering machine
hardhat|Hard hat|civil engineering construction
palette|Paint|art design
music|Music|song choir
guitar|Guitar|music band
mask|Theatre|drama acting
camera|Camera|photo media
news|Newspaper|journalism
mic|Microphone|speech presentation podcast debate
briefcase|Briefcase|business marketing job
chefhat|Chef hat|culinary hrm baking
plane|Plane|tourism travel trip flight
basketball|Basketball|pe sports`)],[`Health`,m(`stetho|Stethoscope|nursing doctor clinic
brain|Brain|psychology neuroscience
bone|Bone|anatomy
tooth|Tooth|dentist dentistry
pill|Medicine|pharmacy pill vitamins
bandage|Bandage|first aid
dumbbell|Dumbbell|gym workout exercise
heart|Heart|love care health`)],[`School days`,m(`cap|Graduation cap|exam quiz test
diploma|Diploma|certificate graduation
cards|Cards|flashcards review
paper|Paper|homework essay writing assignment
flag|Flag|deadline due
target|Target|goal aim
bulb|Light bulb|idea brainstorm
rocket|Rocket|launch project start
trophy|Trophy|contest award win
medal|Medal|award win
bell|Bell|reminder
alarm|Alarm clock|wake up time early`)],[`Everyday`,m(`house|House|home family dorm
bus|Bus|commute jeep
car|Car|drive
bike|Bike|cycling
bed|Bed|sleep
moon|Moon|sleep rest night
morning|Morning|sun walk day
rain|Rain|weather cloud
umbrella|Umbrella|rain weather
bag|Shopping bag|groceries mall buy
wallet|Wallet|savings allowance money
coins|Coins|money pay budget
shirt|Shirt|laundry clothes uniform
clean|Cleaning|chores
key|Key|password locker
phone|Phone|call app
chat|Chat|message group talk
envelope|Letter|email mail
paw|Paw|dog pet vet
cat|Cat|pet kitten`)],[`Food and fun`,m(`cup|Coffee|cafe work shift drink
milktea|Milk tea|boba drink
bottle|Water bottle|drink
bowl|Rice bowl|lunch dinner eat food
pot|Cooking pot|cook recipe
pizza|Pizza|snack food
icecream|Ice cream|dessert
headphones|Headphones|music podcast listen
gamepad|Games|gaming play
clapper|Movie|film video
tent|Camping|hike scouts
palm|Beach|vacation holiday summer`)],[`Occasions`,m(`cake|Birthday cake|party
balloons|Balloons|party birthday
gift|Gift|present birthday
popper|Party popper|new year celebrate
parol|Parol|christmas pasko simbang gabi star lantern
xmas|Christmas tree|pasko
church|Church|mass religion pray wedding
candle|Candle|prayer memorial
ring|Ring|wedding anniversary
crown|Crown|debut prom king queen
pumpkin|Pumpkin|halloween
star|Star|favourite special`)]];function g({title:e,text:n,auto:r=n,size:i}){let[o,s]=d.useState(!1);return a(),p.jsxs(p.Fragment,{children:[p.jsxs(`button`,{type:`button`,className:f.iconBtn,"aria-label":`Change the icon for ${e||`this class`}`,onClick:()=>s(!0),children:[p.jsx(u,{name:c(r),size:i}),p.jsx(`i`,{"aria-hidden":`true`,children:p.jsx(t,{name:`palette`,size:13})})]}),o&&p.jsx(_,{title:e,text:n,auto:r,onClose:()=>s(!1)})]})}function _({title:e,text:n,auto:r,onClose:a}){let c=d.useRef(null),[m,g]=d.useState(``),[_,v]=d.useState(!1),y=d.useId(),b=s(n);d.useEffect(()=>{c.current?.showModal()},[]);let x=e=>{i(n,e),c.current?.close()},S=async e=>{if(e)try{x(await l(e))}catch{v(!0)}},C=m.toLowerCase().trim(),w=h.map(([e,t])=>[e,t.filter(e=>e.find.includes(C))]).filter(([,e])=>e.length);return p.jsxs(`dialog`,{ref:c,className:f.dlg,"aria-label":`Icon for ${e||`this class`}`,onClose:e=>{e.stopPropagation(),a()},onClick:e=>{e.target===e.currentTarget&&c.current?.close()},children:[p.jsxs(`div`,{className:f.pickHead,children:[p.jsx(`h2`,{children:e||`Pick an icon`}),p.jsx(`button`,{type:`button`,className:f.x,"aria-label":`Close`,onClick:()=>c.current?.close(),children:p.jsx(t,{name:`close`,size:22})}),p.jsx(`input`,{type:`search`,"aria-label":`Find an icon`,placeholder:`Find an icon`,value:m,onChange:e=>g(e.target.value)}),p.jsxs(`div`,{className:f.pickTop,children:[p.jsxs(`button`,{type:`button`,className:`btn`,"aria-pressed":!b,onClick:()=>x(null),children:[p.jsx(u,{name:o(r),size:28}),` fettle’s pick`]}),p.jsxs(`label`,{className:`btn`,htmlFor:`${y}-own`,children:[p.jsx(t,{name:`upload`,size:18}),` My own picture`,p.jsx(`input`,{id:`${y}-own`,type:`file`,accept:`image/*`,onChange:e=>{S(e.target.files?.[0]),e.target.value=``}})]})]}),_&&p.jsx(`p`,{role:`alert`,children:`That picture could not be opened. Try a PNG or JPEG.`})]}),p.jsxs(`div`,{className:f.pickAll,children:[w.map(([e,t])=>p.jsxs(`section`,{"aria-label":e,children:[p.jsx(`h3`,{children:e}),p.jsx(`div`,{className:f.pickGrid,children:t.map(e=>p.jsx(`button`,{type:`button`,"aria-label":e.label,title:e.label,"aria-pressed":b===e.name,onClick:()=>x(e.name),children:p.jsx(u,{name:e.name,size:52})},e.name))})]},e)),!w.length&&p.jsxs(`p`,{children:[`No icon for “`,m,`” yet. You can use your own picture.`]})]})]})}export{g as t};