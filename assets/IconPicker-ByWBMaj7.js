import{o as e}from"./rolldown-runtime-DUjHZjTj.js";import{xt as t,yt as n,z as r}from"./index-PlrYi9S8.js";import{a as i,c as a,n as o,o as s,r as c,s as l,t as u}from"./Pic-B39mrC7o.js";var d=e(t(),1),f={iconBtn:`_iconBtn_1fh47_1`,dlg:`_dlg_1fh47_4`,rise:`_rise_1fh47_25`,pickHead:`_pickHead_1fh47_7`,x:`_x_1fh47_10`,pickTop:`_pickTop_1fh47_11`,pickAll:`_pickAll_1fh47_16`,pickGrid:`_pickGrid_1fh47_18`},p=n(),m=e=>e.trim().split(`
`).map(e=>{let[t,n,r=``]=e.split(`|`).map(e=>e.trim());return{name:t,label:n,find:`${n} ${r}`.toLowerCase()}}),h=[[`Science`,m(`cell|Cell|biology cytology
plant|Plant|biology botany
flower|Flower|botany garden
butterfly|Butterfly|zoology insect animal
fish|Fish|marine biology sea
virus|Microbe|microbiology virus bacteria
dna|DNA|genetics biology
microscope|Microscope|biology lab science
flask|Flask|chemistry
testtube|Test tubes|lab science biochemistry
molecule|Molecule|organic chemistry
atom|Atom|physics
magnet|Magnet|physics electricity
bolt|Lightning|electrical circuits physics
volcano|Volcano|earth science geology
tree|Tree|environment ecology
wheat|Wheat|agriculture farming
planet|Planet|astronomy space
telescope|Telescope|astronomy space stars`)],[`Numbers and business`,m(`pi|Pi|math algebra
calculator|Calculator|math algebra accounting
graph|Graph|calculus precalculus functions
solids|Shapes|geometry
setsquare|Ruler|geometry architecture drafting trigonometry
bellcurve|Bell curve|statistics
bars|Chart|statistics economics
dice|Dice|probability games
abacus|Abacus|accounting math
growth|Growing coins|economics finance
store|Shop|entrepreneurship business retail
megaphone|Megaphone|marketing advertising
briefcase|Briefcase|business management job`)],[`Words and people`,m(`book|Book|reading literature english
quote|Quotation marks|english literature
pen|Pen|writing composition
abc|ABC|language education
translate|Languages|foreign language japanese korean spanish
mic|Microphone|speech oral communication presentation podcast debate
news|Newspaper|journalism
araw|Araw|filipino araling panlipunan sun
kubo|Bahay kubo|filipino culture house
scroll|Scroll and quill|history rizal
temple|Temple|history government politics philosophy
ballot|Ballot box|politics election
gavel|Gavel|law
scales|Scales|ethics law justice
people|People|sociology nstp community group
puzzle|Puzzle|personal development psychology logic
compass|Compass|values career direction
globe|Globe|geography world social studies
shield|Badge|criminology police rotc`)],[`Making and technology`,m(`palette|Paint|art design
vase|Vase|art humanities
music|Music|song choir
piano|Piano|music
guitar|Guitar|music band
mask|Theatre|drama acting
camera|Camera|photo media
code|Code|programming computer science
laptop|Laptop|computer online ict
database|Data|database information technology
robot|Robot|robotics ai
chip|Chip|electronics computer engineering
gear|Gear|engineering machine
wrench|Tools|mechanical automotive tle
hardhat|Hard hat|civil engineering construction
blueprint|Blueprint|architecture drafting
spool|Thread|sewing fashion
chefhat|Chef hat|culinary hrm baking
plane|Plane|tourism travel trip flight
anchor|Anchor|seamanship marine
ship|Ship|maritime sea travel
basketball|Basketball|pe sports
whistle|Whistle|pe sports coach`)],[`Health`,m(`stetho|Stethoscope|nursing doctor clinic
brain|Brain|psychology neuroscience
bone|Bone|anatomy
tooth|Tooth|dentist dentistry
pill|Medicine|pharmacy pill vitamins
bandage|Bandage|first aid
pulse|Heartbeat|health physiology
syringe|Syringe|medical nursing vaccine
drop|Blood drop|hematology medtech
apple|Apple|nutrition food fruit
dumbbell|Dumbbell|gym workout exercise
heart|Heart|love care health`)],[`School days`,m(`cap|Graduation cap|exam quiz test
diploma|Diploma|certificate graduation
cards|Cards|flashcards review
paper|Paper|homework essay writing assignment
flag|Flag|deadline due
target|Target|goal aim
magnifier|Magnifier|research thesis
clipboard|Clipboard|practicum ojt checklist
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
star|Star|favourite special`)]];function g({title:e,text:t,auto:n=t,size:i,children:o}){let[s,l]=d.useState(!1);return a(),p.jsxs(p.Fragment,{children:[p.jsxs(`button`,{type:`button`,className:f.iconBtn,"aria-label":`Change the icon for ${e||`this class`}`,onClick:()=>l(!0),children:[o??p.jsx(u,{name:c(n),size:i}),p.jsx(`i`,{"aria-hidden":`true`,children:p.jsx(r,{name:`palette`,size:13})})]}),s&&p.jsx(_,{title:e,text:t,auto:n,onClose:()=>l(!1)})]})}function _({title:e,text:t,auto:n,onClose:a}){let c=d.useRef(null),[m,g]=d.useState(``),[_,v]=d.useState(!1),y=d.useId(),b=s(t);d.useEffect(()=>{c.current?.showModal()},[]);let x=e=>{i(t,e),c.current?.close()},S=async e=>{if(e)try{x(await l(e))}catch{v(!0)}},C=m.toLowerCase().trim(),w=h.map(([e,t])=>[e,t.filter(e=>e.find.includes(C))]).filter(([,e])=>e.length);return p.jsxs(`dialog`,{ref:c,className:f.dlg,"aria-label":`Icon for ${e||`this class`}`,onClose:e=>{e.stopPropagation(),a()},onClick:e=>{e.target===e.currentTarget&&c.current?.close()},children:[p.jsxs(`div`,{className:f.pickHead,children:[p.jsx(`h2`,{children:e||`Pick an icon`}),p.jsx(`button`,{type:`button`,className:f.x,"aria-label":`Close`,onClick:()=>c.current?.close(),children:p.jsx(r,{name:`close`,size:22})}),p.jsx(`input`,{type:`search`,"aria-label":`Find an icon`,placeholder:`Find an icon`,value:m,onChange:e=>g(e.target.value)}),p.jsxs(`div`,{className:f.pickTop,children:[p.jsxs(`button`,{type:`button`,className:`btn`,"aria-pressed":!b,onClick:()=>x(null),children:[p.jsx(u,{name:o(n),size:28}),` fettle’s pick`]}),p.jsxs(`label`,{className:`btn`,htmlFor:`${y}-own`,children:[p.jsx(r,{name:`upload`,size:18}),` My own picture`,p.jsx(`input`,{id:`${y}-own`,type:`file`,accept:`image/*`,onChange:e=>{S(e.target.files?.[0]),e.target.value=``}})]})]}),_&&p.jsx(`p`,{role:`alert`,children:`That picture could not be opened. Try a PNG or JPEG.`})]}),p.jsxs(`div`,{className:f.pickAll,children:[w.map(([e,t])=>p.jsxs(`section`,{"aria-label":e,children:[p.jsx(`h3`,{children:e}),p.jsx(`div`,{className:f.pickGrid,children:t.map(e=>p.jsx(`button`,{type:`button`,"aria-label":e.label,title:e.label,"aria-pressed":b===e.name,onClick:()=>x(e.name),children:p.jsx(u,{name:e.name,size:52})},e.name))})]},e)),!w.length&&p.jsxs(`p`,{children:[`No icon for “`,m,`” yet. You can use your own picture.`]})]})]})}export{g as t};