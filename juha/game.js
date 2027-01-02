{
const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),ar=n=>Math.floor(n).toLocaleString('ar-EG');
const NEED=40,{E,R}=Art;/* visible height and street level, in world units: a phone on its side shows less sky, so everyone looks bigger */
let H=780,G=650,wide=false,NET=205;
const TALES=[
['جحا وابنه والحمار','ركب جحا الحمار وابنه ماشي، الناس قالوا: قاسي! ركّب ابنه ومشي هو، قالوا: ولد عاق! ركبوا الاتنين، قالوا: حرام على الحمار! مشيوا الاتنين، قالوا: عندهم حمار وماشيين!','إرضاء الناس غاية لا تُدرك.'],
['مسمار جحا','باع جحا بيته كله إلا مسمار في الحيطة. وكل شوية يخبط على الساكن الجديد: جاي أطمن على مسماري! لحد ما الراجل زهق وساب له البيت.','اقرا الشرط قبل ما توافق.'],
['الحلّة اللي ولدت','استلف جحا حلّة ورجّعها ومعاها حلّة صغيرة وقال: ولدت! الجار فرح وأخدهم. المرة التانية قال له: حلّتك ماتت. قال: هي الحلل بتموت؟','اللي يصدّق إنها ولدت، يصدّق إنها ماتت.'],
['تمن ريحة الأكل','طبّاخ طلب فلوس من فقير عشان شم ريحة أكله. جحا رنّ الفلوس في إيده وقال للطباخ: سمعت الرنة؟ أهو ده حقك.','اللي يبيع الريحة ياخد الرنة.'],
['عدّ الحمير','جحا عدّ حميره وهو راكب لقاهم تسعة، نزل عدّهم لقاهم عشرة. ركب تاني: تسعة! قال: أمشي وأكسب حمار، أحسن ما أركب وأخسر واحد.','قبل ما تدوّر بعيد، بص تحتك.'],
['راكب بالمقلوب','شافوه راكب الحمار ووشه لورا، قالوا له: إنت راكب غلط! قال: أنا راكب صح، الحمار هو اللي باصص الناحية التانية.','كل واحد شايف نفسه هو الصح.'],
['كُل يا كُمّي','راح جحا عزومة بهدوم قديمة، محدش عبّره. رجع لابس جبة غالية، قعّدوه في الصدارة. حط كمّه في الطبق وقال: كُل يا كمّي، العزومة ليك!','الناس مقامات بأخلاقها مش بلبسها.'],
['القمر في البير','شاف جحا القمر في مية البير، رمى الخطاف ينقذه. شبك في حجر، شد جامد ووقع على ضهره، بص لقى القمر فوق. قال: الحمد لله، رجّعته مكانه!','ساعات بنتعب في مشكلة مش موجودة.']];
const LV=[
{n:'حرامي البلح',p:'حواري القاهرة',th:'alley',goal:320,hp:3,m:'shoe',h:'لقّط البُلغة وارميها عليه',foes:['thief','crow'],stuff:['jar','eggs','jars','wash','drum'],b:'زعتر الحرامي',i:'زعتر سرق قفة بلح الحارة كلها وجري! جحا ركب الحمار وطلع وراه.',w:'زعتر رجّع البلح، وجحا وزّعه على أهل الحارة، إلا قفة صغيرة سمّاها «أتعاب الحمار».',s:['مش هتمسكني!','البلح بلحي!'],k:'خلاص! خد البلح!'},
{n:'ميزان هبّاش',p:'سوق العصاري',th:'market',goal:420,hp:3,m:'scale',h:'نط على كفة الميزان وطيّر الصنجة عليه',foes:['monkey','thief','crow'],stuff:['eggs','cart','jars','wash','drum'],b:'المعلم هبّاش',i:'التاجر هبّاش بيغش في الميزان، وبيبيع البطيخة بتمن الخروف. وجحا رايح يوزن له أخلاقه.',w:'هبّاش وزن نفسه على ميزانه، طلع أخف من ريشة! ومن يومها الميزان اتعدل.',s:['البطيخة بعشرة!','ميزاني مظبوط!'],k:'آه يا ميزاني!'},
{n:'كنز الصحرا',p:'طريق الهرم',th:'desert',goal:520,hp:3,m:'rock',h:'نط فوق الصخرة المنوّرة ترجع له',foes:['scorpion','thief','crow'],stuff:['rock','cactus','cobra','drum'],b:'أبو شنب شيخ المنسر',i:'قافلة الغلابة اتنهبت، والأثر رايح ناحية الهرم. الحمار خايف، وجحا عامل نفسه مش خايف.',w:'القافلة رجعت لأصحابها، وأبو شنب حلق شنبه من الكسوف.',s:['الصحرا دي بتاعتي!','ارجع يا جحا!'],k:'شنبي! شنبي!'},
{n:'بساط الوزير',p:'قصر الوالي',th:'palace',goal:620,hp:3,m:'swoop',h:'لما يعدّي فوقك، نط وشد خيط البساط',foes:['guard','crow','monkey'],stuff:['urn','fire','cobra','drum'],b:'الوزير دهمان',i:'الوزير دهمان فرض ضريبة على الضحك! وجحا داخل القصر يقدّم شكوى، راكب.',w:'الوالي ضحك لأول مرة من سنين، ولغى الضريبة. والوزير؟ لسه بيدوّر على بساطه.',s:['ممنوع الضحك!','امسكوا الحمار!'],k:'البساااط!'},
{n:'جحا في المتحف',p:'المتحف المصري',th:'museum',goal:660,hp:3,m:'wrap',h:'وطّي ولقّط طرف الشاش وشدّه',foes:['mummy','scarab','bat','thief'],stuff:['urn','case','sarco','cobra','drum'],b:'شفّاط المتنكّر',i:'شفّاط بيهرّب الآثار، ولابس مومياء عشان محدش يعرفه. بس نسي حاجة واحدة: شنبه طالع من الشاش!',w:'الآثار رجعت مكانها، وجحا كتب في دفتر الزوار: «المومياوات مؤدبة، الحي هو اللي غلبني».',s:['أنا مومياء والله!','هشششش!'],k:'الشاش اتفك!'},
{n:'جحا في الأهرام',p:'هضبة الأهرام',th:'pyramids',goal:740,hp:3,m:'riddle',h:'جاوب اللغز: اقف للإجابة اللي تحت، ونط للي فوق',foes:['scorpion','mummy','bat','thief'],stuff:['block','rock','sarco','cobra','drum'],b:'أبو الهول الزعلان',i:'أبو الهول صحي من النوم زعلان: مناخيره ضايعة! وحد قال له إن جحا آخر واحد شافها.',w:'جحا عمل له مناخير جديدة من العجوة. أبو الهول شمّها، ابتسم، ورجع ينام ألف سنة كمان.',s:['هات مناخيري!','مين صحّاني؟'],k:'خلاص.. نعسان!'},
{n:'جحا على الدائري',p:'الطريق الدائري',th:'ring',tuk:1,goal:780,hp:3,m:'ram',h:'لما يرجع عليك بضهره، نط فوق سقف الميكروباص',foes:['motor','bag','thief'],stuff:['cone','bump','hole','tires','barrier'],b:'عفريت الأسفلت',i:'عفريت قافل الدائري بالميكروباص، وبيحمّل ركاب في نص الطريق. جحا جاب تكتك، والحمار ركب ورا زبون!',w:'عفريت بقى يدّي إشارة قبل ما يلف، والناس افتكرتها معجزة. والحمار لسه ما دفعش الأجرة.',s:['وسّع يا أسطى!','على جنب إيه؟!'],k:'الفرامل!!'},
{n:'جحا في وسط البلد',p:'وسط البلد',th:'down',tuk:1,goal:860,hp:3,m:'horn',h:'لقّط البوق ودوس زرار كلاكس',foes:['motor','bag','thief'],stuff:['chair','cone','bump','hole','tires'],b:'البرنس بتاع الركنة',i:'البرنس حاجز شوارع وسط البلد كلها بكراسي وكاوتش، وبيقول: الركنة بخمسين! وجحا عايز يركن التكتك.',w:'الشوارع رجعت للناس، وجحا ركن في وسط البلد ببلاش، لأول مرة في التاريخ!',s:['الركنة بخمسين!','كله محجوز!'],k:'خلاص! اركن ببلاش!'}];
LV.forEach((l,i)=>l.id=i);
LV.splice(1,0,{id:8,n:'جحا في دمياط',p:'دمياط وراس البر',th:'domyat',goal:370,hp:3,m:'hook',h:'نط مرتين وامسك الخطاف، الشبكة تقع عليه',foes:['crab','gull','thief'],stuff:['stool','fishbox','jar','wash','drum'],b:'المعلم سوسة',i:'المعلم سوسة بيبيع كراسي مسوّسة على إنها زان! جحا قعد على واحد، وقام يدوّر على حقه وعلى ضهره.',w:'صنايعية دمياط علّموا سوسة الصنعة من أول وجديد، وجحا رجع بكرسي متين وكيلو مشبك.',s:['ده زان أصلي!','الكرسي سليم!'],k:'الشبكة! الشبكة!'});
/* later additions slot in by position; ids never move, so saved stars stay with their own adventure */
LV.splice(5,0,
{id:13,sp:1,n:'عدسة دمياط في البرلس',p:'بحيرة البرلس، مغامرة خاصة',th:'burullus',goal:600,hp:3,m:'cam',ez:3,h:'لقّط الكاميرا وصوّره فلاش في وشه',foes:['crab','gull','goose','thief'],stuff:['net','frame','fishbox','tripod','drum'],b:'زغلول خرّاب الكادر',i:'مجموعة «عدسة دمياط» طالعة بحيرة البرلس تصوّر الشروق والطيور المهاجرة. بس زغلول داخل في كل كادر ببروازه ومش راضي يطلع! وجحا بقى مساعد مصوّر، بالحمار.',w:'زغلول اتصوّر لحد ما زهق، وطلع من الكادر لأول مرة. وصورة الحمار مع الشروق خدت أحسن لقطة في معرض عدسة دمياط!',s:['صوّرني أنا!','أنا أحلى من الشروق!'],k:'عيني! الفلاش!'},
{id:12,n:'جحا في القناطر',p:'القناطر الخيرية',th:'qanater',goal:640,hp:3,m:'gate',h:'وطّي ولقّط محبس القناطر، المية تجرفه',foes:['goose','rider2','crow','thief'],stuff:['bush','basket','melon','cone','drum'],b:'سيد بسكلتة',i:'سيد بسكلتة بيأجّر عجل من غير فرامل، وبياخد الرهن وما يرجّعوش! فسحة الجمعة خربت، والحمار بقى أسرع مواصلة في الجنينة.',w:'سيد ركّب فرامل لكل العجل، وأول واحدة جرّبها وقف بيها في الترعة. والجنينة رجعت تضحك.',s:['الفرامل عليك!','الرهن راح!'],k:'الفرامل! فين الفرامل؟'});
LV.splice(9,0,
{id:10,boat:1,n:'جحا في النيل',p:'مركب في النيل',th:'nile',goal:740,hp:3,m:'chomp',h:'لما يغطس ويطلع جنبك، نط على راسه',foes:['fish','gull','croc'],stuff:['ward','buoy','crate','tube'],b:'المعلم تمساح',i:'التمساح لابس طربوش وعامل نفسه ريّس النيل، وبياخد إتاوة سمك من كل مركب. وجحا معاه سمكة واحدة، ومش ناوي يدّيهاله.',w:'التمساح اعتذر وبقى بيشتغل معدّية: ينقل الناس على ضهره، والأجرة ضحكة.',s:['النيل بتاعي!','هات السمكة!'],k:'سناني! سناني!'},
{id:9,n:'جحا في الكرنك',p:'معبد الكرنك، الأقصر',th:'karnak',goal:700,hp:3,m:'sun',ez:5,h:'لقّط المراية واعكس شمس الكرنك عليه',foes:['mummy','scarab','bat','thief'],stuff:['colm','ram','urn','cobra','drum'],b:'شعبان أبو مسلة',i:'شعبان عامل مرشد سياحي، وبيبيع المسلة للسياح بالتقسيط! والمركب وصّلت جحا الأقصر في الوقت المناسب.',w:'السياح خدوا فلوسهم، والمسلة فضلت مكانها. وشعبان بيكنس طريق الكباش، ٢٧٠٠ متر!',s:['مسلة للبيع!','آخر قطعة يا باشا!'],k:'الشمس في عيني!'},
{id:11,n:'جحا في بورسعيد',p:'بورسعيد وقنال السويس',th:'portsaid',goal:780,hp:3,m:'winch',h:'نط على الزرار الأحمر، الونش ينزّل الحاوية عليه',foes:['crab','gull','thief'],stuff:['bollard','barrel','crate','fishbox','drum'],b:'شنكل المهرّب',i:'شنكل بيهرّب حاويات كاملة جوه برميل، وسدّ القنال بالبالات! السفن واقفة، وبورسعيد كلها مستنية حد جدع.',w:'القنال اتفتح والسفن صفّرت لجحا. وشنكل بقى يكوي البالة قميص قميص.',s:['دي بضاعة شخصية!','مفيش جمارك!'],k:'الحاوية! الحاوية!'});
const RID=[['إيه اللي كل ما تاخد منه يكبر؟','الحفرة','الرغيف'],['ليه سنان وما بيعضّش؟','المشط','التمساح'],['مين بنى الهرم الأكبر؟','خوفو','جحا'],['تلاتة في «الليل» وواحد في «النهار»؟','حرف اللام','القمر'],['بيدخل المية وما يتبلّش؟','الضل','الشراب'],['بيت من غير باب ولا شباك؟','البيضة','المتحف'],['مسمار جحا كان فين؟','في الحيطة','في الجزمة'],['حلّة جحا عملت إيه؟','ولدت','اتجوزت'],['النيل بيصب في أنهي بحر؟','المتوسط','الأحمر'],['ماشي ليل ونهار ومن غير رجلين؟','الوقت','الحمار'],['كام هرم كبير في الجيزة؟','٣','٧'],['جحا عدّ حميره ناقصين ليه؟','نسي اللي راكبه','اتسرقوا']];
const NEW={0:'المس الشاشة ينط الحمار، والمسها تاني في الهوا ينط أعلى. نط فوق الأشرار، واغلب الزعيم في الآخر.',1:'جديد: فيه طريق فوق! نط مرتين واطلع، البلح هناك أكتر.',2:'جديد: حيلة جحا! لمّ بلح لحد ما الزرار ينوّر، ودوس عليه.',3:'جديد: وطّي! اسحب لتحت أو دوس الزرار عشان تعدّي من تحت.'};
let S={best:0,total:0,mute:false,stars:[],mount:'donkey',who:'juha',ram:0,dif:1,hard:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('juha1')||'{}'))}catch(e){}
for(let i=0;i<LV.length;i++)S.stars[i]=S.stars[i]||0;if(![0,1,2].includes(S.dif))S.dif=1;if(!Array.isArray(S.hard))S.hard=[];
const star=p=>LV[p]?S.stars[LV[p].id]||0:0,won1=()=>S.stars[0]>0,wins=()=>S.stars.filter(v=>v>0).length;
/* who rides: each opens after a number of won adventures and plays a little differently */
const WHO={juha:{n:'جحا',w:0,t:'جحا: حيلته بتتملي أسرع',call:'جحا! جحا!',win:'انتصر جحا!',fall:'جحا وقع!'},wife:{n:'أم الغصن',w:1,t:'أم الغصن، مرات جحا: مقشتها بتطيّر أي شرير يقرّب، وبعدها ترتاح شوية',call:'يا أم الغصن!',win:'انتصرت أم الغصن!',fall:'أم الغصن وقعت!'},son:{n:'غصن',w:3,t:'غصن، ابن جحا: بينط ٣ نطات ورا بعض',call:'غصن! غصن!',win:'انتصر غصن!',fall:'غصن وقع!'},donkey:{n:'الحمار',w:5,t:'الحمار زهق من جحا: أقصر، وبيرفس الزلع والأقفاص من غير ما يتخبط',call:'الحمار هرب!',win:'انتصر الحمار!',fall:'الحمار حرن!'}};
const who=()=>wins()>=WHO[S.who].w?S.who:'juha',solo=()=>who()==='donkey';
/* Ramadan dresses itself by the Islamic calendar; the home button can force it on or off */
const isRam=()=>{try{const p=d=>new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{month:'numeric'}).format(d).replace(/\D.*/,'');return p(new Date())==='9'||p(new Date(Date.now()+7*864e5))==='9'}catch(e){return false}};
const ramOn=()=>S.ram===1||S.ram!==-1&&isRam();
const hasHorse=()=>S.stars[3]>0,tuk=()=>!!LV[lvl].tuk&&!['home','map'].includes(mode),boat=()=>!!LV[lvl].boat&&!['home','map'].includes(mode),horse=()=>!tuk()&&!boat()&&!solo()&&hasHorse()&&S.mount==='horse',maxL=()=>(horse()||tuk()||boat()?4:3)+D().h;if(!WHO[S.who])S.who='juha';Art.setRam(ramOn());
/* each new move arrives in its own adventure, then stays available everywhere */
/* three difficulties: speed, room between obstacles, hearts, boss health and pace, whether a lost run can resume */
const DIF=[{n:'سهل',t:'أبطأ، وقلبين زيادة، وتكمّل من النص لو وقعت',v:.86,g:1.25,h:2,b:3,net:.86,cd:.35,foe:.4,life:150,p:1,cp:2},{n:'متوسط',t:'على مزاج جحا، وتكمّل من النص لو وقعت',v:1,g:1,h:0,b:3,net:1,cd:0,foe:.5,life:190,p:2,cp:2},{n:'صعب',t:'أسرع، والزعيم عنده ضربة زيادة، ومن غير نقطة حفظ. واللي يكسب ياخد التاج',v:1.12,g:.94,h:0,b:4,net:1.12,cd:-.12,foe:.6,life:300,p:2,cp:0}];
const D=()=>DIF[S.dif]||DIF[1],LEN=2,goal=()=>endless?LV[lvl].goal:LV[lvl].goal*LEN;
const lv=()=>LV[lvl].ez||Math.min(8,lvl*.75);
const feat=k=>lvl>=k||star(k-1)>0;
/* saves from before the two switches: muted meant music too */
if(!S.two){if(S.mute)S.nomus=1;S.two=1}
const save=()=>{try{localStorage.setItem('juha1',JSON.stringify(S))}catch(e){}};
const open=()=>Math.min(TALES.length,Math.floor(S.total/NEED)),taleHTML=t=>`<b>${t[0]}</b>${t[1]}<em>${t[2]}</em>`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* size and world */
let homeZ=1.5,W=400,K=1,wd=null,shown=false,theme='desert';
const world=n=>{theme=n;wd=Art.bake(n,W,H,G,Math.min(K,2.2))};
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width||!r.height)return;wide=r.width>=r.height*1.2;H=wide?590:780;G=wide?472:650;NET=wide?320:205;cv.width=r.width*d;cv.height=r.height*d;K=cv.height/H;W=cv.width/K;world(theme);if(shown)lift()};
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(size,120)});size();
let pxo=0;const PX=()=>(wide?Math.min(W*.175,240):W*.07)+pxo;

/* sound */
let ac=null,nextN=0,step=0;
let noteOn=false;const tone=(f,t,d,v,type='triangle',to)=>{if(!ac||S.mute&&!noteOn)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)};
const wake=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(!bus){buses();need('fx')}if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){}};
const seq=(a,g,d,v,ty)=>a.forEach((f,i)=>tone(f,ac.currentTime+i*g,d,v,ty));
const SFX={jump:()=>tone(300,ac.currentTime,.18,.11,'triangle',620),date:()=>seq([880,1320],.06,.11,.07),hit:()=>{const t=ac.currentTime;tone(520,t,.2,.09,'sawtooth',760);tone(260,t+.2,.32,.1,'sawtooth',170)},carrot:()=>seq([440,554,698,880],.07,.15,.1),boom:()=>{tone(90,ac.currentTime,.7,.4,'sine',30);tone(60,ac.currentTime,.5,.25,'square',28)},bonk:()=>tone(170,ac.currentTime,.16,.16,'square',55),drum:()=>tone(140,ac.currentTime,.3,.3,'sine',50),shoe:()=>tone(900,ac.currentTime,.25,.09,'triangle',300),warn:()=>seq([220,207,220,207],.16,.15,.09,'square'),slide:()=>tone(420,ac.currentTime,.22,.07,'sawtooth',120),horn:()=>{for(const q of[0,.24])for(const f of[392,494])tone(f,ac.currentTime+q,.2,.08,'square')},bray:()=>{const t=ac.currentTime;for(let i=0;i<3;i++){tone(620,t+i*.24,.12,.09,'sawtooth',820);tone(250,t+i*.24+.12,.12,.1,'sawtooth',180)}},win:()=>seq([294,370,440,587,740,880],.11,.3,.11)};
/* recorded sounds: one file of effects and voices, one file per tune, fetched when first needed. The beeps above only play if a recording cannot load */
const BUF={},REC={},LD={};let bus=null,tune=null,talkN=null,talkT=0,talkP=0,lastTalk={},streetT=18,amb={},comboT=0,combo=0,lastFx={},heard=[];
window.SND=(n,m,b)=>{REC[n]={m,b}};
const need=(n,then)=>{if(BUF[n])return then&&then();if(LD[n]){if(then&&LD[n].q)LD[n].q.push(then);return}const q=LD[n]={q:then?[then]:[]},bad=()=>{LD[n].bad=1};
 const dec=()=>{try{const R0=REC[n],s=atob(R0.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);ac.decodeAudioData(u.buffer,b=>{BUF[n]={b,m:R0.m};delete REC[n];for(const f of q.q)f()},bad)}catch(e){bad()}};
 const e=document.createElement('script');e.src='snd/'+n+'.js';e.onload=dec;e.onerror=bad;document.head.appendChild(e)};
const buses=()=>{const g=v=>{const a=ac.createGain();a.gain.value=v;return a},c=ac.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=6;c.connect(ac.destination);bus={mus:g(0),fx:g(.85),talk:g(1)};for(const k in bus)bus[k].connect(c)};
const clip=(k,o={})=>{const f=BUF.fx,m=f&&f.m[k];if(!m)return null;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=f.b;s.playbackRate.value=o.rate||1;v.gain.value=o.v===undefined?1:o.v;s.connect(v).connect(bus[o.to||'fx']);if(m[2]){s.loop=true;s.loopStart=m[0];s.loopEnd=m[0]+m[1];s.start(0,m[0])}else s.start(ac.currentTime+(o.at||0),m[0],m[1]);heard.push(k);if(heard.length>400)heard.shift();return{s,v,d:m[1]/(o.rate||1)}};
const MAP={carrot:'chest',boom:'cannon'},LVL={jump:.55,date:.6,bonk:.9,slide:.8,zaghrouta:.8};
const fx=n=>{if(!ac||S.mute)return;const t=ac.currentTime,k=MAP[n]||n;if(t-(lastFx[k]||-9)<.045)return;lastFx[k]=t;let rate=1;if(k==='date'){combo=t-comboT<.6?Math.min(8,combo+1):0;comboT=t;rate=1+combo*.045}else if(['jump','bonk','hit','jar','slide'].includes(k))rate=rnd(.94,1.07);
 if(!clip(k,{rate,v:LVL[k]})&&SFX[n]&&(!LD.fx||LD.fx.bad||!SFX[k]))SFX[n]()};
/* one person speaks at a time; a stronger line cuts a weaker one, and the same line never nags */
const talk=(k,pr=1,chance=1,o={})=>{if(!ac||S.mute||!BUF.fx||Math.random()>chance)return false;const t=ac.currentTime;if(t<talkT&&pr<=talkP)return false;if(pr<2&&(t<talkT+1.2||t-(lastTalk[k]||-99)<9))return false;if(talkN)try{talkN.v.gain.setTargetAtTime(0,t,.02);talkN.s.stop(t+.12)}catch(e){}
 talkN=clip(k,Object.assign({to:'talk'},o));if(!talkN)return false;lastTalk[k]=t;talkT=t+talkN.d+(o.at||0);talkP=pr;return true};
const me=(l,pr,chance,o)=>{if(solo()){if(['ay','win','go'].includes(l)&&Math.random()<(chance===undefined?1:chance))fx('bray');return false}const k=who()+'_'+l;return BUF.fx&&BUF.fx.m[k]?talk(k,pr,chance,o):false};
const BR=[1.08,1,.93,1.04,1.12,.84,1,1.06,.9,1.1,.8,.95,1.13,1.15],foe=(l,pr,chance)=>talk('boss_'+l,pr,chance,{rate:BR[LV[lvl].id]});
const hush=()=>{if(talkN)try{talkN.s.stop()}catch(e){}talkN=null;talkT=0};
const SC=[293.7,311.1,370,392,440,466.2,523.3,587.3],TUNES={domyat:[2,-1,4,4,3,2,4,-1,5,4,3,2,3,-1,2,-1,7,-1,5,4,5,3,2,-1,4,3,2,1,2,-1,0,-1],alley:[0,-1,2,1,2,3,4,-1,3,2,1,2,0,-1,0,-1,4,-1,5,4,3,4,2,-1,3,2,1,2,0,-1,0,-1],market:[4,4,3,4,5,-1,4,3,2,2,1,2,3,-1,2,-1,4,4,3,4,7,-1,6,5,4,3,2,1,0,-1,0,-1],desert:[0,-1,-1,1,2,-1,1,-1,0,-1,-1,-1,4,-1,3,-1,2,-1,-1,3,4,-1,5,-1,4,3,2,1,0,-1,-1,-1],ring:[0,0,4,4,3,2,3,-1,0,0,4,4,5,4,3,-1,7,7,5,5,4,3,4,-1,3,2,1,2,0,-1,0,-1],down:[4,-1,2,3,4,-1,7,-1,6,5,4,5,4,-1,-1,-1,3,-1,1,2,3,-1,5,-1,4,3,2,1,0,-1,4,-1],museum:[0,0,-1,1,2,-1,1,-1,0,0,-1,1,4,-1,3,-1,5,5,-1,4,2,-1,1,-1,0,-1,1,2,0,-1,-1,-1],pyramids:[4,-1,4,5,7,-1,5,-1,4,-1,3,2,3,-1,-1,-1,2,-1,2,3,5,-1,3,-1,2,-1,1,2,0,-1,0,-1],palace:[7,-1,6,5,4,-1,5,4,3,-1,2,3,4,-1,-1,-1,5,-1,4,3,2,-1,3,2,1,-1,2,1,0,-1,0,-1]};
const beeps=()=>{if(!ac||S.nomus||mode!=='play'){nextN=0;return}noteOn=true;const t=ac.currentTime,q=boss?.125:turbo>0?.13:.17,tu=TUNES[theme];if(nextN<t)nextN=t+.05;while(nextN<t+.15){const n=tu[step%32];if(n>=0){tone(SC[n],nextN,.3,.045);if(boss)tone(SC[n]/2,nextN,.15,.03,'sawtooth')}if(step%4===0)tone(95,nextN,.16,.13,'sine',55);if(ev&&ev.k==='zaffa'){if([0,3,6].includes(step%8))tone(120,nextN,.18,.2,'sine',60);if([2,4,7].includes(step%8))tone(420,nextN,.05,.08,'square',300)}if(step%8===3||step%8===6)tone(230,nextN,.05,.04,'square',180);step++;nextN+=q}noteOn=false};
const WTUNE={karnak:'haram',nile:'bahr',portsaid:'bahr',qanater:'hara',burullus:'bahr',alley:'hara',market:'hara',domyat:'bahr',desert:'haram',museum:'haram',pyramids:'haram',palace:'qasr',ring:'shaabi',down:'shaabi'};
const music=()=>{if(!ac||!bus)return;const t=ac.currentTime,play=mode==='play',menu=['home','map','intro','book'].includes(mode),want='m_'+(menu?'hara':(boss&&!boss.dead||play&&ev&&ev.k==='zaffa')?'mizmar':WTUNE[theme]);
 const on=!S.nomus;if(on&&LD[want]&&LD[want].bad)return beeps();
 if(on&&(!tune||tune.n!==want)){need(want);if(BUF[want]){if(tune){const o=tune;o.g.gain.setTargetAtTime(0,t,.18);o.s.stop(t+1.2)}const{b,m}=BUF[want],s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=m.a;s.loopEnd=m.a+m.l;v.gain.value=0;v.gain.setTargetAtTime(1,t,.12);s.connect(v).connect(bus.mus);s.start(0,m.a);tune={n:want,s,g:v};for(const k in BUF)if(k[0]==='m'&&k!==want&&k!=='m_mizmar'){delete BUF[k];delete LD[k]}}}
 const vol=!on?0:(play?.5:menu?.34:.16)*(t<talkT?.5:1);bus.mus.gain.setTargetAtTime(vol,t,t<talkT?.06:.25);if(tune)tune.s.playbackRate.setTargetAtTime(play&&turbo>0?1.12:play&&boss&&boss.hp===1?1.07:1,t,.2);
 for(const k of['rain','sand']){const live=play&&!S.mute&&ev&&ev.k===k;if(live&&!amb[k])amb[k]=clip(k,{v:0});if(amb[k]){amb[k].v.gain.setTargetAtTime(live?evQ()*.9:0,t,.15);if(!live&&!(ev&&ev.k===k)){amb[k].s.stop(t+.8);amb[k]=null}}}};
/* passers-by call out now and then */
const street=d=>{if((streetT-=d)>0||boss||won||chase)return;streetT=rnd(20,34);if(tuk())return talk('st_wassaa',1);if(['alley','market','domyat','portsaid','qanater'].includes(theme))talk(Math.random()<.65?'st_sobia':'st_wassaa',1)};

/* state */
let mode='home',T=0,lvl=0,endless=false,round=0,dist=0,seg=0,speed=0,y=0,vy=0,jumps=0,lives=3,got=0,inv=0,turbo=0,flip=1,obs=[],items=[],parts=[],texts=[],shots=[],gapAt=0,sinceC=0,shake=0,before=0,boss=null,won=0,fade=0,hurtN=0,heartAt=0,lastK='',sweep=0,swing=0,plats=[],gr=true,floorY=0,drop=0,duck=0,duckHold=false,meter=0,waves=[],routeAt=0,ev=null,evAt=[],chase=null,job=null,jobAt=0,jobs=0;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const say=(t,X,Y,c='#fff4dc')=>texts.push({t,x:X,y:Y,l:1.3,c});
/* w, top, bottom; st: can be stomped; v: runs at the player; hop: bounces */
const KIND={ram:{w:56,t:-48},colm:{w:42,t:-50},ward:{w:60,t:-40},buoy:{w:40,t:-50},tube:{w:64,t:-28,pad:1},croc:{w:72,t:-34,st:1,v:45},fish:{w:42,t:-32,st:1,v:60,hop:1},crate:{w:50,t:-44},bollard:{w:46,t:-44},barrel:{w:44,t:-46},winch:{w:62,t:-30,pad:1},basket:{w:54,t:-40},melon:{w:56,t:-40},bush:{w:68,t:-34},rider2:{w:62,t:-78,st:1,v:80},goose:{w:46,t:-52,st:1,v:55},tripod:{w:40,t:-58},frame:{w:50,t:-54},net:{w:54,t:-34},jar:{w:34,t:-46},jars:{w:70,t:-46},eggs:{w:50,t:-46},cart:{w:88,t:-64},wash:{w:110,t:-236,b:-164},rock:{w:52,t:-40},cactus:{w:42,t:-60},urn:{w:44,t:-50},fire:{w:42,t:-50},cobra:{w:42,t:-74},drum:{w:60,t:-30,pad:1},thief:{w:40,t:-84,st:1,v:55},guard:{w:40,t:-88,st:1,v:45},monkey:{w:36,t:-60,st:1,v:25,hop:1},scorpion:{w:52,t:-36,st:1,v:85},crow:{w:44,t:-186,b:-162,st:1,v:60},bat:{w:46,t:-186,b:-162,st:1,v:50},case:{w:48,t:-54},sarco:{w:86,t:-40},block:{w:48,t:-42},mummy:{w:40,t:-90,st:1,v:30},scarab:{w:46,t:-32,st:1,v:90},cone:{w:56,t:-42},tires:{w:48,t:-50},hole:{w:64,t:-14},bump:{w:72,t:-18,pad:1,auto:1},barrier:{w:80,t:-44},beam:{w:60,t:-200,b:-82},scale:{w:96,t:-36,pad:1},stool:{w:60,t:-58},fishbox:{w:56,t:-46},crab:{w:48,t:-34,st:1,v:45},gull:{w:46,t:-188,b:-162,st:1,v:65},chair:{w:46,t:-54},motor:{w:70,t:-84,st:1,v:80},bag:{w:44,t:-190,b:-160,v:45}};
const SCR=['home','map','intro','pause','over','book'];
const show=id=>{for(const s of SCR)$(s).hidden=s!==id;$('hud').hidden=mode!=='play';btns();$('sign').hidden=id!=='home';if(id)$(id).scrollTop=0;shown=true;lift()};
/* the home panel covers the street, so the picture rides up until the ground shows just above it */
function lift(){const r=$('home').querySelector('.row'),h=$('stage').clientHeight;if(mode!=='home'||!r.offsetHeight){cv.style.transform='';return}
 const up=Math.max(0,Math.round(r.offsetHeight+h*.035-h*(H-G)/H)),side=innerWidth>=innerHeight*1.2,free=(h*G/H-up-(side?4:$('ttl').getBoundingClientRect().bottom-6))*H/h;cv.style.transform=`translateY(${-up}px)`;homeZ=Math.max(.6,Math.min(1.75,W/225,free/(wide?178:178)))}
const btns=()=>{const p=mode==='play';$('trk').hidden=!(p&&feat(2));$('dck').hidden=!(p&&feat(3));$('trk').textContent=tuk()?'كلاكس':horse()?'انطلق':'انهق';$('trk').style.setProperty('--q',Math.min(1,meter)*100+'%');$('trk').classList.toggle('on',meter>=1)};
const hud=()=>{btns();$('hearts').innerHTML=[...Array(maxL()).keys()].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 21C2 14 2 4 8 4q3 0 4 3 1-3 4-3c6 0 6 10-4 17z" fill="${i<lives?'#ff5a48':'#00000055'}" stroke="#21173a" stroke-width="2"/></svg>`).join('');$('dates').textContent=ar(got)};
const starSVG=n=>[0,1,2].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 1l3.300 7.200 7.700.9-5.700 5.300 1.500 7.800L12 18.300 5.200 22.200l1.500-7.800L1 9.100l7.700-.9z" fill="${i<n?'#ffc93c':'#00000030'}" stroke="${i<n?'#a8690c':'#0000'}" stroke-width="1.500"/></svg>`).join('');

const begin=(l,e)=>{wake();lvl=l;endless=e;round=0;mode='play';T=dist=seg=y=vy=jumps=got=inv=turbo=sinceC=step=won=hurtN=0;lives=maxL();flip=1;obs=[];items=[];parts=[];texts=[];shots=[];boss=null;gapAt=W*.8;heartAt=170;plats=[];waves=[];gr=true;floorY=drop=duck=meter=0;duckHold=false;routeAt=l===1&&!e?60:120;plan();chase=job=null;jobs=pxo=ramSeen=0;before=open();if(theme!==LV[l].th||wd.W!==W)world(LV[l].th);fade=1;flash=0;cp=null;hud();show('');streetT=rnd(12,20);hush();need('m_mizmar');need('fx',()=>{if(mode!=='play'||seg>25)return;if(ramOn()&&!tuk()&&Math.random()<.5)talk('st_sahar',2,1,{at:.5});else if(tuk())fx('horn');else if(horse())fx('horse');else me('go',1,1,{at:.4})})};
const jump=()=>{if(mode!=='play'||won)return;wake();if(jumps>=(who()==='son'?3:2))return;vy=[-720,-630,-590][jumps]*(horse()?1.07:tuk()?1.05:1);jumps++;fx('jump');if(jumps===3)me('yes',1,.35);puff(PX()+40,G+y,6,'#fff1d6');duck=0;gr=false};
/* down: slide on the ground, drop through a ledge, or dive when in the air */
const crouch=t=>{if(mode!=='play'||won||!feat(3))return;if(!gr){vy=Math.max(vy,1100);duck=Math.max(duck,t);return}if(y<-5){drop=.28;gr=false;vy=200;return}if(duck<=0){fx('slide');if(!horse()&&!tuk())me('duck',1,.14)}duck=Math.max(duck,t)};
const trick=()=>{if(mode!=='play'||won||meter<1||!feat(2))return;wake();meter=0;const X=PX()+90,tk=tuk(),ho=horse();
 if(ho){turbo=Math.max(turbo,2.6);fx('horse');say('انطلاااق!',X+30,G+y-175,'#ffd36b')}
 else{fx(tk?'horn':'bray');cheer=1.2;say(tk?'بيييب بيييب!':'هيييييهاااا!',X+40,G+y-175,'#ffd36b');shake=calm?0:.3;for(let i=0;i<3;i++)waves.push({x:X,y:G+y-70,r:-i*50});for(const o of obs)if(!o.fly&&o.x>PX()-20&&o.x<W+60&&(o.st||o.k==='shot'||tk&&!o.done&&!o.pad&&!['wash','beam'].includes(o.k)))knock(o,o.x+o.w/2)}
 if(boss&&!boss.dead){if(LV[lvl].m==='horn')hitBoss(pick(['ودااني!','كفاية كلاكسات!']));else if(!ho&&!boss.mv&&!boss.q){boss.stun=2.2;say('اتخض!',boss.x-20,G-185,'#ffd0c0')}}hud()};
/* ---------- surprises in the street ---------- */
const EVS={domyat:['zaffa','rain'],alley:['zaffa','dark','rain'],market:['zaffa','rain'],desert:['sand'],palace:['dark','zaffa'],museum:['dark'],pyramids:['sand','dark'],ring:['rain','zaffa'],down:['zaffa','dark','rain'],karnak:['sand','dark'],nile:['rain','dark'],portsaid:['rain','zaffa'],qanater:['zaffa','rain'],burullus:['rain','zaffa']};
const EVT={zaffa:['زفة بلدي!','الكل بيرقص، لمّ الملبّس!'],dark:['النور قطع!','خليك على نور الفانوس'],rain:['الدنيا بتمطر!','البلح بقى دبل'],iftar:['مدفع الإفطار.. اضرب!','الأشرار راحوا يفطروا، لمّ الفوانيس'],sand:['عاصفة رملية!','امشي بالراحة وفتّح عينك']};
/* where in the street surprises and errands fall; the very first run only meets the wedding */
const plan=()=>{const g=goal(),first=lvl===0&&!won1()&&!endless;ev=null;evAt=first?[g*.28]:endless?[g*rnd(.42,.47),g*rnd(.8,.85)]:[g*rnd(.24,.28),g*rnd(.55,.58),g*rnd(.86,.88)];jobAt=first?g*.72:g*(endless?.13:.07);waveAt=g*(first?.6:.68);wave=null;gateUp=0;half=endless?1e9:g*.5};
let ramSeen=0;const startEv=k=>{if(k==='iftar'){shake=calm?0:.4;fx('boom');talk('st_madfa',2,1,{at:.9});for(const o of obs)if(o.st&&!o.fly&&!o.net)knock(o,o.x+o.w/2)}ev={k,t:0,d:k==='zaffa'||k==='iftar'?9:k==='dark'?10:9,x:W+60};if(k==='zaffa'){fx('zaghrouta');talk('st_arees',2,1,{at:1.6})}else if(k!=='iftar')fx(k==='dark'?'dark':'warn')};
const evTick=d=>{if(!ev){if(!wave&&!boss&&!won&&!job&&!plats.length&&evAt.length&&seg>evAt[0]){evAt.shift();const p=EVS[theme];startEv(lvl===0&&!won1()?'zaffa':ramOn()&&!ramSeen&&!boat()?(ramSeen=1,'iftar'):pick(p))}return}
 ev.t+=d;if(ev.k==='zaffa'||ev.k==='iftar'){ev.x=W+60-(W+560)*ev.t/ev.d;if(Math.random()<d*5)items.push({k:ev.k==='iftar'&&Math.random()<.35?'fanous':'date',x:rnd(PX()+60,W+120),y:-420,vy:190});if(Math.random()<d*26)parts.push({x:rnd(0,W),y:G-rnd(260,420),vx:rnd(-50,20),vy:rnd(40,90),g:60,l:1.6,c:pick(['#ff5a7a','#ffcf4a','#58d0b0','#8fd0ff','#fff']),r:rnd(2,4.500)})}
 if(ev.t>=ev.d||boss)ev=null};
const evQ=()=>ev?Math.min(1,ev.t*1.6,(ev.d-ev.t)*1.6):0;

/* an annoyed seller runs after you when his goods get smashed */
const GOODS=['melon','basket','stool','fishbox','jar','jars','eggs','cart','urn','case','chair'];
const anger=o=>{if(chase||boss||won||!won1()||!GOODS.includes(o.k)||Math.random()>.65)return;chase={g:1,t:0,k:pick([0,2,4])};if(!talk('st_goods',2))fx('warn');say('بضاعتي! تعالى ادفع!',PX()+60,G-200,'#ff9d8d')};
const chaseTick=d=>{const to=chase&&!boss?78:0;pxo+=Math.max(-70*d,Math.min(70*d,to-pxo));if(!chase)return;const c=chase;c.t+=d;c.g-=d*.15;if(boss||won){chase=null;return}
 if(c.g<=0){const n=Math.min(got,8);got-=n;hud();say(n?'خد حق البضاعة! -'+ar(n):'المرة دي سماح!',PX()+60,G-200,'#ff9d8d');fx('hit');c.g=-1;chase=null}
 else if(c.t>8||c.g>1.700){chase=null;meter=Math.min(1,meter+.25);hud();say('هربنا منه!',PX()+60,G-200,'#9affc0');fx('carrot')}};

/* ---------- errands ---------- */
const JOBS={photo:{n:['صوّر ٤ بلشونات لعدسة دمياط'],r:'',need:4,len:150,ok:'الله! لقطات تدخل المعرض.',no:'الطيور هاجرت!'},carry:{n:['وصّل الكشري سخن','وصّل صينية البسبوسة'],r:'من غير ولا خبطة',len:115,ok:'الله ينوّر! الأكل وصل سخن.',no:'الأكل وقع!'},kid:{n:['رجّع العيل التايه لأمه'],r:'لقّط ٤ بالونات',need:4,len:150,ok:'ابني! ربنا يخليك يا جحا!',no:'البلالين طارت!'},smash:{n:['أدّب اللي بيعاكسوا الناس'],r:'نط على ٣ أشرار',need:3,len:190,ok:'الشارع بقى أمان!',no:'الأشرار هربوا!'},iftar:{n:['وصّل شنطة رمضان قبل المدفع'],r:'',len:150,load:'carry',timed:1,ok:'ربنا يتقبل! لحقنا الفطار.',no:'المدفع ضرب!'},taxi:{timed:1,n:['وصّل الزبون في ميعاده'],r:'لقّط الساعات تكسب وقت',len:170,ok:'وصلنا! خلي الباقي عشانك.',no:'الزبون نزل ومشي!'}};
const JP={domyat:['carry','kid'],alley:['carry','kid'],market:['kid','carry'],desert:['smash','carry'],palace:['carry','smash'],museum:['kid','smash'],pyramids:['smash','kid'],ring:['taxi'],down:['taxi','kid'],karnak:['kid','smash'],nile:['carry','kid'],portsaid:['carry','kid'],qanater:['kid','carry'],burullus:['photo']};
const takeJob=k=>{const J=JOBS[k];job={k,J,name:pick(J.n),n:0,end:seg+J.len,next:seg+12,time:J.timed?J.len*20/speed*.94:0};fx('carrot');talk('st_job',2);say('مهمة!',PX()+80,G-210,'#9affc0')};
const endJob=ok=>{const j=job;job=null;jobAt=seg+(endless?150:goal()*(endless?.3:.17));if(ok){jobs++;got+=20;if(lives<maxL())lives++;else meter=1;S.jobs=(S.jobs||0)+1;fx('win');talk('st_bravo',2,1,{at:.3});burst(PX()+80,G-120,30,['#ffd36b','#9affc0','#fff']);say(j.J.ok,W*.55,G-235,'#9affc0');say('+٢٠ بلحة',PX()+80,G-190,'#ffd36b');cheer=2.5}else{fx('hit');say(j.J.no,W*.5,G-215,'#ff9d8d')}hud()};
const jobTick=d=>{if(!job){if(!wave&&!(waveAt<1e9&&seg>waveAt-165)&&!boss&&!won&&!ev&&!chase&&!plats.length&&seg>jobAt&&seg<goal()-215&&!items.some(i=>i.k==='job')){jobAt=seg+70;items.push({k:'job',x:W+40,y:-120,w:ramOn()&&!tuk()&&!boat()&&theme!=='burullus'&&Math.random()<.6?'iftar':pick(JP[theme])})}return}
 const j=job,left=j.end-seg;if(boss||won){job=null;return}
 if(j.J.timed){j.time-=d;if(j.time<=0)return endJob(false)}
 if(seg>j.next&&left>28){j.next=seg+(j.J.need&&j.k!=='smash'?20:38);if(j.k==='photo')items.push({k:'snap',x:W+40,y:pick([-85,-130,-180])});if(j.k==='kid')items.push({k:'toy',x:W+40,y:pick([-60,-125,-170])});if(j.J.timed)items.push({k:'clock',x:W+40,y:pick([-50,-125])})}
 if(j.J.need&&j.n>=j.J.need&&j.k==='smash')return endJob(true);
 if(!j.npc&&left<(W-PX()-90)/20&&j.k!=='smash'){j.npc=1;obs.push({k:'npc',x:W+30,w:40,top:-90,bot:0,base:0,v:0,a:0,fy:0,s:0,done:1,j:j.k})}
 if(left<=0)endJob(!j.J.need||j.n>=j.J.need)};
let cheer=0,flash=0;
const puff=(X,Y,n,c,v=90)=>{if(boat())c='#d8f8ffcc';for(let i=0;i<n;i++)parts.push({x:X+rnd(-25,25),y:Y-rnd(0,8),vx:rnd(-v,v*.3),vy:rnd(-v*.8,0),g:0,l:rnd(.3,.55),c,r:rnd(3,8)})};
const burst=(X,Y,n,c)=>{for(let i=0;i<n;i++)parts.push({x:X,y:Y,vx:rnd(-220,220),vy:rnd(-320,40),g:700,l:rnd(.4,.9),c:pick(c),r:rnd(2,5)})};
const KO=['طاخ!','بوم!','عليه!','طيرته!'];
const knock=(o,X)=>{anger(o);if(o.st&&o.k!=='shot'&&job&&job.k==='smash')job.n++;if(o.st&&chase)chase.g+=.25;if(wave&&o.st&&o.k!=='shot'){wave.k++;got+=2;hud()}if(o.k!=='shot')meter=Math.min(1,meter+.1);o.fly=1;o.vy=-460;shake=calm?0:.12;fx('bonk');if(GOODS.includes(o.k))fx('jar');else if(o.k==='thief'||o.k==='monkey')me('got',1,.3);burst(X,G+o.top+20,14,['#ffd36b','#fff','#ff7a4a']);say(pick(KO),X,G+o.top-20,'#ffd36b')};
const hurt=()=>{if(job&&job.J.load!=='carry'&&job.k==='carry')endJob(false);if(chase)chase.g-=.45;lives--;hurtN++;inv=1.7;shake=calm?0:.28;fx('hit');if(lives>0)me(who()==='juha'&&Math.random()<.45?'satir':'ay',2);hud();burst(PX()+80,G+y-50,10,['#fff','#ffd36b']);say(pick(['هيييهاا!','حاسب يا '+WHO[who()].n.split(' ')[0]+'!','ياااه!','على مهلك!']),PX()+70,G+y-165,'#ff9d8d');swing=0;if(lives<=0)finish(false)};
const finish=win=>{mode='over';const m=Math.floor(dist/20),L=LV[lvl];S.total+=got;const o=open();let st=0,rec=false;const had=hasHorse();
 if(endless){rec=m>S.best;if(rec)S.best=m}else if(win){st=hurtN<2?3:hurtN<5?2:1;if(S.dif===2)S.hard[L.id]=1;cp=null;S.stars[L.id]=Math.max(S.stars[L.id]||0,st)}if(!had&&hasHorse())S.mount='horse';save();if(win){fx('zaghrouta');me('win',3,1,{at:.5})}else{fx('lose');me('again',3,1,{at:.9})}
 $('ot').textContent=win?WHO[who()].win:rec?'رقم قياسي جديد!':pick([tuk()?'البنزين خلص!':'الحمار حرن!',WHO[who()].fall,'حصل خير!']);$('ost').innerHTML=win?starSVG(st):'';$('ost').hidden=!win;
 $('om').textContent=endless?ar(m)+' متر':'';$('om').hidden=!endless;
 $('ob').textContent=(jobs?`نفّذت ${jobs===1?'مهمة':jobs===2?'مهمتين':ar(jobs)+' مهمات'} في الطريق. `:'')+(win?L.w+(!had&&hasHorse()?' والوالي أهدى جحا حصان عربي أصيل!':''):endless?`لمّيت ${ar(got)} بلح وغلبت ${ar(round)} من الزعماء. أحسن مشوار ${ar(S.best)} متر.`:seg>=goal()?`كنت قريب! ${L.b} لسه واقف قدامك.`:`فاضل ${ar(Math.max(1,goal()-seg))} متر وتوصل لـ${L.b}.`);
 $('os').innerHTML=o>before?'<p>نادرة جديدة اتفتحت</p>'+taleHTML(TALES[o-1]):o<TALES.length?`<b>النادرة الجاية: ${TALES[o][0]}</b><p>معاك ${ar(S.total%NEED)} من ${ar(NEED)} بلحة</p><div class="bar"><div style="width:${S.total%NEED/NEED*100}%"></div></div>`:taleHTML(pick(TALES));
 $('oy').hidden=!win;const ph=win&&LV[lvl].sp;$('of').hidden=!ph;if(ph){S.ph=((S.ph||0)%3)+1;save();$('ofi').src='photo'+S.ph+'.jpg'}const nx=win&&lvl<LV.length-1;$('next').hidden=!nx;$('again').className=nx?'alt':'';$('again').textContent=win?'العبها تاني':cp?'من الأول':'مرة كمان';if(cp)$('again').className='alt';$('cont').hidden=!cp||win;if(cp)$('cont').textContent=cp.b?'كمّل من عند الزعيم':'كمّل من نص السكة';if(win&&S.dif===2)$('ot').textContent+=' بالتاج!';show('over')};

/* menus */
const paintCard=(c,i,big)=>{const w=320,h=big?170:120,g=document.createElement('canvas'),H2=780*.62;c.width=w*2;c.height=h*2;const k=c.width/(H2*w/h),vw=c.width/k,b=Art.bake(LV[i].th,vw,780,650,Math.min(1,k));g.width=c.width;g.height=c.height;const q=c.getContext('2d');q.setTransform(k,0,0,k,0,-k*(650+40)+c.height*1);Art.use(q);Art.back(b,i*260+120,true);if(big){q.save();q.translate(vw*.3-60,650);q.scale(1.7,1.7);Art.rider({run:0,ph:0,horse:horse(),tuk:tuk(),boat:boat(),who:who()});q.restore();Art.at(vw*.74,650,()=>Art.boss(LV[i].id,1,1,0),-2.1,2.1)}Art.use(x)};
let mapDone=false;
/* Egypt on parchment: a pin for every adventure, where it really is (roughly). Order follows LV */
const PIN=[[222,172],[250,78],[270,200],[74,246],[244,232],[176,70],[176,136],[146,184],[104,206],[190,268],[234,308],[308,92],[300,164],[196,218]];
const PLACE=[['دمياط',248,42],['البرلس',172,34],['بورسعيد',314,112],['القناطر',130,126],['القاهرة',304,232],['الأهرام',56,188],['الكرنك',282,312],['النيل',146,286]];
const paintMap=()=>{const c=$('mp'),k=2.5;c.width=360*k;c.height=340*k;const q=c.getContext('2d'),A=Art;q.scale(k,k);A.use(q);
 const sh='M14 20Q40 8 70 16T140 12T220 16T300 10Q336 8 346 24Q352 70 344 110T350 200T342 290Q344 326 322 328T240 326T150 330T60 326Q16 332 14 306T18 220T10 130T14 20Z';
 A.L(sh,'#21173a',8);A.L(sh,'#8a5228',4);A.P(sh,A.lg(0,0,360,340,'#ffeec2','#f0cf8c','#dcae62'));q.save();q.clip(new Path2D(sh));
 A.P('M0 0H360V74Q336 92 312 76Q290 50 262 54Q240 30 200 42Q160 30 126 46Q90 34 60 54Q30 60 0 50Z',A.lg(0,0,0,80,'#3a9ad0','#9adcf0'));A.P('M360 130Q330 150 322 190Q326 250 350 330H360Z','#7accea');
 const N='M226 340Q252 306 214 288Q176 272 190 236Q204 214 196 176L192 158';A.L(N,'#1f6f9c',11);A.L(N,'#5cc0e8',7);for(const b of['M192 158Q172 110 138 52','M192 158Q216 110 246 50']){A.L(b,'#1f6f9c',8);A.L(b,'#5cc0e8',4.500)}
 A.P('M192 156Q150 90 128 50Q190 34 254 50Q226 100 192 156Z','#6ac05a44');
 for(const[a,b,s]of[[48,262,1],[92,262,.7],[62,214,.8]]){A.P(`M${a-22*s} ${b}L${a} ${b-30*s}L${a+22*s} ${b}Z`,'#e0a048');A.P(`M${a} ${b-30*s}L${a+22*s} ${b}H${a+5*s}Z`,'#a8662c')}
 for(const[a,b]of[[36,120],[62,140],[60,300],[120,306],[316,270],[300,236]]){A.L(`M${a} ${b}q4 -12 0 -24`,'#8a5228',3.500);for(const[u,v]of[[-13,-3],[13,-3],[-10,7],[10,7],[0,-12]])A.L(`M${a} ${b-24}q${u*.6} ${v-7} ${u} ${v}`,'#3f9a48',3.500)}
 A.at(52,36,()=>{A.O('M-16 0H16L11 8H-11Z','#a8502e',1.500);A.P('M-1 -2V-26Q16 -12 15 -2Z','#fff')});q.restore();
 q.direction='rtl';q.textAlign='center';q.lineJoin='round';
 q.setLineDash([5,6]);q.strokeStyle='#b3202c';q.lineWidth=2.500;q.beginPath();PIN.forEach(([a,b],i)=>{if(i){const[u,v]=PIN[i-1];q.moveTo(u,v);q.quadraticCurveTo((u+a)/2+(b-v)*.12,(v+b)/2-(a-u)*.12,a,b)}});q.stroke();q.setLineDash([]);
 for(const[n,a,b]of PLACE){q.font='17px Lalezar';const w=q.measureText(n).width+14;A.R(a-w/2-1.500,b-13.500,w+3,22,'#8a5228',7);A.R(a-w/2,b-12,w,19,'#fff6dc',6);q.fillStyle='#5a1a14';q.fillText(n,a,b+3)}
 let last=0;PIN.forEach(([a,b],i)=>{const e=document.querySelector(`.lv[data-i="${i}"]`),ok=e&&e.dataset.ok,w=star(i)>0;if(ok&&!LV[i].sp)last=i;const c=w?'#1f8a34':ok?'#d8303c':'#8a8296';A.O(`M${a} ${b}Q${a-15} ${b-14} ${a-10} ${b-23}A10.500 10.500 0 0 1 ${a+10} ${b-23}Q${a+15} ${b-14} ${a} ${b}Z`,LV[i].sp&&ok&&!w?'#f0a010':c,2.500);A.E(a,b-19,7,7,'#fff');q.fillStyle='#21173a';q.font='12.500px Lalezar';q.fillText(ar(i+1),a,b-14.500)});
 const[a,b]=PIN[last];A.at(a-15,b-30,()=>A.rider({run:1,ph:1,who:who()}),.3);A.use(x)};
$('mp').onclick=e=>{const r=$('mp').getBoundingClientRect(),X=(e.clientX-r.left)/r.width*360,Y=(e.clientY-r.top)/r.height*340;let m=30,n=-1;PIN.forEach(([a,b],i)=>{const d=Math.hypot(a-X,b-15-Y);if(d<m){m=d;n=i}});if(n<0)return;const c=document.querySelector(`.lv[data-i="${n}"]`);if(!c.dataset.ok)c.scrollIntoView({block:'center',behavior:'smooth'});c.click()};
const map=()=>{mode='map';if(!mapDone){$('lv').innerHTML=LV.map((l,i)=>`<button class="lv" data-i="${i}"><canvas></canvas><span><b>${l.n}</b><small></small></span><i></i></button>`).join('');document.querySelectorAll('.lv').forEach((e,i)=>{paintCard(e.querySelector('canvas'),i);e.onclick=()=>{if(e.dataset.ok)return intro(i);const m=e.querySelector('small');m.textContent='مقفولة: اكسب «'+LV[LV[i].sp?0:LV[i-1].sp?i-2:i-1].n+'» الأول';e.classList.remove('no');void e.offsetWidth;e.classList.add('no')}});mapDone=true}
 document.querySelectorAll('.lv').forEach((e,i)=>{const ok=i===0||star(i-1)>0||star(i)>0||LV[i].sp&&won1()||i===6&&star(4)>0||LV.slice(i+1).some((l,k)=>!l.sp&&star(i+1+k)>0);e.classList.toggle('sp',!!LV[i].sp);e.dataset.ok=ok?1:'';e.classList.toggle('lk',!ok);e.setAttribute('aria-disabled',!ok);e.querySelector('small').textContent=ok?LV[i].p:LV[i].sp?'تفتح بعد أول فوز':'خلّص المغامرة اللي قبلها';e.querySelector('i').innerHTML=(S.hard[LV[i].id]?'<svg viewBox="0 0 24 24"><path d="M2 19L1 6l6 5 5-9 5 9 6-5-1 13z" fill="#ffc93c" stroke="#a8690c" stroke-width="1.5"/></svg>':'')+starSVG(star(i))});
 $('eb').textContent=S.best?`أحسن مشوار ${ar(S.best)} متر`:'كل العوالم ورا بعض، لحد ما تقع';mounts();difs();paintMap();show('map')};
const difs=()=>{for(const e of document.querySelectorAll('.dif')){if(!e.firstChild){e.innerHTML='<div>'+DIF.map((d,i)=>`<button data-d="${i}">${d.n}</button>`).join('')+'</div><p></p>';e.onclick=q=>{const d=q.target.dataset.d;if(d===undefined)return;S.dif=+d;save();difs()}}e.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',S.dif===i));e.querySelector('p').textContent=D().t}};
const mounts=()=>{const n=wins();for(const k in WHO){const e=$('w_'+k),l=n<WHO[k].w;e.disabled=l;e.setAttribute('aria-pressed',who()===k);e.querySelector('span').textContent=l?`بعد ${WHO[k].w===1?'أول فوز':ar(WHO[k].w)+' انتصارات'}`:WHO[k].n}$('wt').textContent=WHO[who()].t;$('mnt').hidden=solo();$('mt').hidden=solo();const h=hasHorse();$('mh').disabled=!h;for(const[i,k]of[['md','donkey'],['mh','horse']])$(i).setAttribute('aria-pressed',(h?S.mount:'donkey')===k);$('mt').textContent=!h?'اغلب الوزير دهمان تكسب الحصان':horse()?'الحصان: قلب زيادة ونطة أعلى':'الحمار: بيشم البلح من بعيد ويلمّه'};
$('who').innerHTML=Object.keys(WHO).map(k=>`<button id="w_${k}"><canvas></canvas><span></span></button>`).join('');
for(const k in WHO){const e=$('w_'+k),c=e.querySelector('canvas'),q=c.getContext('2d');e.onclick=()=>{S.who=k;save();mounts();paintMap();mapDone=false};c.width=c.height=170;Art.use(q);if(k==='donkey')q.setTransform(1.28,0,0,1.28,12,164);else q.setTransform(1.5,0,0,1.5,22,246);Art.rider({run:0,ph:0,who:k});Art.use(x)}
for(const[i,k]of[['md','donkey'],['mh','horse']]){$(i).onclick=()=>{S.mount=k;save();mounts()};const c=$(i).querySelector('canvas'),q=c.getContext('2d');c.width=240;c.height=200;q.setTransform(1,0,0,1,62,190);Art.use(q);Art.rider({run:0,ph:0,horse:k==='horse'});Art.use(x)}
const intro=i=>{lvl=i;mode='intro';Art.setRam(ramOn());const l=LV[i];$('il').hidden=!l.sp;difs();$('int').textContent=l.n;$('inx').textContent=l.i;$('inn').textContent=NEW[i]||'';$('inn').hidden=!NEW[i];$('inb').textContent='الزعيم: '+l.b;paintCard($('ic'),i,true);show('intro')};
const book=()=>{mode='book';const o=open();$('bp').textContent=`مفتوح ${ar(o)} من ${ar(TALES.length)}. كل ${ar(NEED)} بلحة بتفتح نادرة.`;$('list').innerHTML=TALES.map((t,i)=>i<o?`<div class="tale">${taleHTML(t)}</div>`:`<div class="tale lock"><b>${t[0]}</b>لسه مقفولة</div>`).join('');show('book')};
const home=()=>{mode='home';if(theme!=='desert')world('desert');shake=pxo=duck=fade=0;parts=[];plats=[];waves=[];ev=chase=job=null;gr=true;floorY=0;y=0;obs=[];items=[];texts=[];shots=[];boss=null;turbo=inv=won=0;flip=1;ramBtn();show('home')};
const pause=()=>{if(mode==='play'){mode='pause';hush();show('pause');$('res').focus()}},resume=()=>{mode='play';wake();show('')};
const ramBtn=()=>{$('rm').textContent='رمضان: '+(ramOn()?'شغال':'مقفول');$('fn').textContent=ramOn()?'رمضان كريم! فوانيسك: '+ar(S.fan||0):'';$('fn').hidden=!ramOn()};ramBtn();
$('rm').onclick=()=>{S.ram=ramOn()?-1:1;save();Art.setRam(ramOn());mapDone=false;size();ramBtn()};
const mute=()=>{for(const[ids,n,off]of[[['snd','snd2'],'الصوت',S.mute],[['mus','mus2'],'الموسيقى',S.nomus]])for(const id of ids){const b=$(id);b.textContent=n+': '+(off?'مقفول':'شغال')+(n==='الصوت'?'':'ة');b.setAttribute('aria-pressed',!off)}};mute();
$('go').onclick=()=>{wake();map()};$('ing').onclick=()=>begin(lvl,false);$('end').onclick=()=>begin(0,true);$('again').onclick=()=>begin(endless?0:lvl,endless);$('cont').onclick=()=>cp&&resumeRun();$('next').onclick=()=>intro(lvl+1);
$('hm').onclick=$('inc').onclick=map;$('quit').onclick=$('cl').onclick=$('mc').onclick=home;$('bk').onclick=book;$('pz').onclick=pause;$('res').onclick=resume;
$('snd').onclick=$('snd2').onclick=()=>{S.mute=!S.mute;if(S.mute)hush();save();mute();wake();fx('date')};$('mus').onclick=$('mus2').onclick=()=>{S.nomus=S.nomus?0:1;save();mute();wake()};
/* tap jumps at once; a quick pull down turns that same touch into a slide */
let tp=null;cv.addEventListener('pointerdown',e=>{e.preventDefault();tp={y:e.clientY,t:performance.now(),g:gr,p:y};jump()});
addEventListener('pointermove',e=>{if(!tp||!feat(3))return;if(e.clientY-tp.y>26&&performance.now()-tp.t<260){const a=tp;tp=null;if(a.g&&mode==='play'){y=a.p;vy=0;gr=true;jumps=0}crouch(.7)}});addEventListener('pointerup',()=>tp=null);
$('dck').addEventListener('pointerdown',e=>{e.preventDefault();duckHold=true;crouch(.45)});for(const k of['pointerup','pointercancel','pointerleave'])$('dck').addEventListener(k,()=>duckHold=false);$('trk').addEventListener('pointerdown',e=>{e.preventDefault();trick()});
addEventListener('keyup',e=>{if(e.code==='ArrowDown')duckHold=false});
addEventListener('keydown',e=>{if(e.repeat)return;if((e.code==='Space'||e.code==='ArrowUp')&&mode==='play'){e.preventDefault();jump()}if(e.code==='ArrowDown'&&mode==='play'){e.preventDefault();duckHold=true;crouch(.45)}if((e.code==='KeyX'||e.code==='ShiftLeft'||e.code==='ShiftRight'))trick();if(e.code==='Escape')mode==='pause'?resume():pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(ac)ac.suspend().catch(()=>{})}else if(ac&&!(S.mute&&S.nomus))ac.resume().catch(()=>{})});

/* play */
const put=(k,X)=>{const d=KIND[k],o={k,x:X,w:d.w,top:d.t,bot:d.b||0,st:d.st,pad:d.pad,auto:d.auto,base:0,v:d.v||0,hop:d.hop,a:0,fy:0,s:rnd(0,6),c:pick(['#e0523f','#2f9e8f','#f0a830'])};obs.push(o);return o};
/* upper route: a run of ledges with richer pickings, company on top and a chest at the end */
const ROOF=-172,route=()=>{const n=3+(Math.random()*3|0),foes=LV[lvl].foes.filter(f=>!['crow','gull','bat','bag','motor','scarab','fish','croc','rider2'].includes(f));let X=W+170;for(let i=0;i<3;i++)items.push({k:'date',x:X-110+i*38,y:-70-i*58});
 for(let i=0;i<n;i++){const w=rnd(210,330)+speed*.15;plats.push({x:X,w});for(let d=40;d<w-30;d+=38)if(Math.random()<.85)items.push({k:'date',x:X+d,y:ROOF-34});if(i&&i<n-1&&foes.length&&Math.random()<.6){const o=put(pick(foes),X+w*.62);o.base=ROOF;o.v=0}else if(i&&i<n-1&&Math.random()<.5){const o=put('jar',X+w*.62);o.base=ROOF}
  if(i===n-1)items.push({k:'chest',x:X+w-46,y:ROOF-24});X+=w+speed*rnd(.34,.5)}routeAt=seg+(X-W)/20+rnd(60,110)};
const HIGH=['wash','crow','gull','bat','bag','beam','drum','bump','tube'];
let wave=null,waveAt=1e9,half=1e9,cp=null;
const waveTick=()=>{const L=LV[lvl];if(!wave){if(seg>waveAt&&!boss&&!won&&!ev&&!job&&!chase&&!plats.length&&seg<goal()-95&&!items.some(i=>i.k==='job')){waveAt=endless?seg+400:1e9;wave={s:seg,end:seg+62,k:0};fx('warn');foe('show',2)}return}
 if(boss||won){wave=null;return}if(seg>wave.end&&!obs.some(o=>o.st&&!o.fly&&!o.done&&o.x>PX()-20)){const k=wave.k;wave=null;if(k>=4){got+=15;if(lives<maxL())lives++;meter=1;hud();fx('win');talk('st_bravo',2,1,{at:.3});cheer=2;say('كسرت الهجمة! +١٥',W*.5,G-235,'#9affc0');burst(PX()+80,G-120,26,['#ffd36b','#9affc0','#fff'])}else say('عدّت على خير!',W*.5,G-235,'#9affc0')}};
/* half way and at the boss's door the run is remembered, so a fall does not cost the whole road */
const mark=(n,b)=>{if(!D().cp||endless)return;cp={l:lvl,seg,hurtN,n,d:S.dif,b}};
let gateUp=0;const halfTick=()=>{if(endless||boss)return;if(!gateUp&&half<1e9&&seg>half-(W-PX()-60)/20){gateUp=1;obs.push({k:'gate',x:W+10,w:10,top:-10,bot:0,base:0,v:0,a:0,fy:0,s:0,done:1})}if(seg<half)return;half=1e9;if(lives<maxL())lives++;hud();fx('win');say(D().cp?'نص السكة! اتحفظت':'نص السكة!',W*.5,G-250,'#ffd36b');burst(PX()+90,G-150,26,['#ffd36b','#ff5a7a','#58d0b0','#fff']);mark('نص السكة')};
const resumeRun=()=>{const c=cp;begin(c.l,false);hurtN=c.hurtN+1;seg=c.seg;dist=seg*20;heartAt=seg+90;routeAt=seg+70;half=1e9;evAt=evAt.filter(a=>a>seg+20);jobAt=Math.max(jobAt,seg+80);if(c.b){seg=goal();evAt=[];jobAt=waveAt=1e9}cp=c;hud()};
const spawn=()=>{const L=LV[lvl],X=W+50;if(wave){if(seg>wave.end){gapAt=speed*.6;return}const F=L.foes.filter(f=>KIND[f].st&&!KIND[f].b),k=wave.f=wave.f||pick(F),o=put(k,X);gapAt=(D().g*rnd(1.1,1.35)+(lvl?.12:.35))*speed+o.w+(o.v||0)*.9;return}if(feat(1)&&seg>routeAt&&seg<goal()-110&&!wave&&!plats.length&&!obs.some(o=>HIGH.includes(o.k)&&o.x>PX()+100)){route();say('فيه سكة فوق!',W*.6,G-300,'#ffd36b')}
 const up=plats.some(p=>p.x+p.w>W-60);let k;do{const foe=seg>45&&Math.random()<D().foe;k=foe?L.foes[Math.min(L.foes.length-1,Math.random()*Math.min(L.foes.length,1+seg/90)|0)]:pick(seg<70&&!round?L.stuff.slice(0,2):L.stuff)}while(k===lastK&&Math.random()<.7);if(feat(3)&&!up&&seg>40&&Math.random()<(lvl===3?.24:.15))k='beam';if(up&&HIGH.includes(k))k=L.stuff.find(s=>!HIGH.includes(s));lastK=k;
 const o=put(k,X),w=o.w;sinceC++;
 if(seg>heartAt){heartAt+=D().life;if(lives<maxL())items.push({k:'heart',x:X+w/2+speed*.55,y:-130})}
 if(k==='beam')for(let i=0;i<3;i++)items.push({k:'date',x:X+i*30,y:-26});
 else if(k==='wash'||k==='crow'||k==='gull'||k==='bag'||up&&Math.random()<.5)for(let i=0;i<4;i++)items.push({k:'date',x:X+i*30,y:-34,v:o.v});
 else if(k==='drum'||k==='bump'||k==='tube')for(let i=0;i<9;i++)items.push({k:'date',x:X+30+(i%3)*34+(i/3|0)*20,y:-250-(i/3|0)*34});
 else if(up);
 else if(ramOn()&&Math.random()<.16)items.push({k:'fanous',x:X+w/2,y:-178,v:o.v});
 else if(sinceC>10&&Math.random()<.4){sinceC=0;items.push({k:'carrot',x:X+w/2,y:-190,v:o.v})}
 else if(Math.random()<.6)for(let i=-2;i<=2;i++)items.push({k:'date',x:X+w/2+i*34,y:-172+i*i*17,v:o.v});
 const gap=D().g*speed*rnd(1.15,1.6)+w+50+(o.v?o.v*1.3+40:0)+(o.pad?speed*.8:0);
 if(!o.v&&Math.random()<.5)for(let i=0;i<3;i++)items.push({k:'date',x:X+w+speed*.65+i*30,y:-34});
 gapAt=gap};
const phase=()=>Math.min(D().p,D().b-boss.hp);
const hitBoss=line=>{const b=boss,L=LV[lvl];if(!b||b.dead)return;b.hp--;b.hurt=.7;b.stun=0;shake=calm?0:.25;fx('bonk');burst(b.x,G-80+Math.min(0,b.fy),26,['#ffd36b','#fff','#ff6a4a']);obs=obs.filter(o=>o.k!=='shot');
 if(b.hp<=0){b.dead=.01;b.vy=-430;b.mv=null;b.q=null;won=1;obs=obs.filter(o=>!o.net);items=items.filter(i=>!i.net);say(L.k,b.x-40,G-190,'#ffd36b');fx('win');foe('mercy',3);for(let i=0;i<14;i++)items.push({k:'date',x:PX()+150+i*24,y:-34-Math.abs(Math.sin(i*.9))*40});turbo=0}
 else{foe(b.hp===1?'angry':'ay',2);say(line||pick(['آي!','راسي!','يا خرابي!']),b.x-20,G-180,'#ff9d8d');b.rage=1.5;b.cd=1.9;b.n=0;b.next='lo'}};
const shoot=(kind,x0)=>{const e=[[-34,0],[-194,-164],[-152,-84]][['lo','hi','mid'].indexOf(kind)];obs.push({k:'shot',x:x0,w:32,top:e[0],bot:e[1],base:0,net:(NET+phase()*12)*D().net,a:0,fy:0,s:0,hi:kind!=='lo'})};
/* every boss alternates attacks with his own weak moment */
const chance=b=>{const L=LV[lvl],X=W+30,m=L.m;
 if(m==='shoe')items.push({k:'shoe',x:X,y:-125,net:NET*D().net});
 if(m==='hook')items.push({k:'hook',x:X,y:-292,net:(NET-15)*D().net});
 if(m==='horn')items.push({k:'horn',x:X,y:-60,net:NET*D().net});
 if(m==='wrap'){items.push({k:'wrap',x:X,y:-20,net:NET*D().net});say('وطّي!',W*.55,G-120,'#ffd36b')}
 if(m==='scale'||m==='winch'){const o=put(m,X);o.net=NET*D().net}
 if(m==='sun')items.push({k:'mirror',x:X,y:[-125,-215,-292][phase()],net:(NET-10)*D().net});
 if(m==='cam')items.push({k:'cam',x:X,y:[-125,-60,-215][phase()],net:NET*D().net});
 if(m==='gate'){items.push({k:'valve',x:X,y:-20,net:NET*D().net});say('وطّي!',W*.55,G-120,'#ffd36b')}
 if(m==='rock'){shoot('lo',b.x-46);const o=obs[obs.length-1];o.ret=1;o.st=1}
 if(m==='swoop'||m==='ram'||m==='chomp'){b.mv={u:0,d:m==='swoop'?2.7:m==='chomp'?2.8:2.3};fx('warn');me('hasib',1,.7);say(m==='ram'?'راجع بضهره!':m==='chomp'?'غطس! بُص على الفقاقيع':'جاي فوقك!',W*.5,G-240,'#ffd36b')}
 if(m==='riddle'){b.used=b.used||[];let i;do i=Math.random()*RID.length|0;while(b.used.includes(i));b.used.push(i);b.q={r:RID[i],t:0,up:Math.random()<.5};fx('warn')}};
const bossTick=d=>{const b=boss,L=LV[lvl];b.t+=d;b.hurt=Math.max(0,b.hurt-d);b.rage=Math.max(0,b.rage-d);const home=Math.min(W,PX()+860)-([2,3,5,6,10,12].includes(L.id)?80:66),px=PX();
 if(b.dead){b.dead+=d;b.x+=150*d;b.fy+=b.vy*d;b.vy+=900*d;b.a+=d*5;if(b.dead>1.9){if(endless){boss=null;round++;won=0;seg=0;heartAt=170;routeAt=100;gapAt=W*.5;lvl=(lvl+1)%LV.length;plan();fade=1;world(LV[lvl].th);lives=Math.min(maxL(),lives+1);hud()}else finish(true)}return}
 if(b.mv){const v=b.mv;v.u+=d/v.d;const q=Math.sin(Math.min(1,v.u)*Math.PI),sw=L.m==='swoop',to=px+(sw?52:44);b.x=home+(to-home)*q;b.fy=sw?-165*Math.min(1,q*2.2):L.m==='chomp'?58*Math.min(1,Math.max(0,Math.min((v.u-.03)*9,(.42-v.u)*9,1)))+(v.u>.58?58*Math.max(0,Math.min((v.u-.6)*9,(.95-v.u)*9,1)):0):0;if(b.fy>20&&L.m==='chomp'&&Math.random()<d*40)parts.push({x:b.x+rnd(-30,30),y:G+rnd(-2,8),vx:0,vy:-50,g:0,l:.5,c:'#e8fbff',r:rnd(3,7)});b.up=1;
  if(!v.done){if(sw){if(Math.abs(b.x-px-52)<52&&y<-34){v.done=1;hitBoss('الخيط! الخيط!')}}
   else if(Math.abs(b.x-px-50)<92&&b.fy<30){if(vy>0&&y<-46){v.done=1;vy=-600;jumps=1;gr=false;hitBoss(L.m==='chomp'?'راسي يا ناس!':'السقف يا جدع!')}else if(y>-66&&turbo<=0&&inv<=0&&Math.abs(b.x-px-50)<78){v.done=1;hurt();if(mode!=='play')return}}
   if(v.done&&!b.dead)v.u=Math.max(v.u,1-v.u)}
  if(v.u>=1){b.mv=null;b.fy=0;b.up=0;b.cd=Math.max(b.cd,1)}return}
 b.x+=(home-b.x)*Math.min(1,d*2.6);if(b.t<2.4)return;
 if(b.q){const q=b.q;q.t+=d;if(!q.sent&&q.t>2.7){q.sent=1;const r=q.r;items.push({k:'ans',x:W+50,y:-212,net:185,s:q.up?r[1]:r[2],ok:q.up,hi:1},{k:'ans',x:W+50,y:-52,net:185,s:q.up?r[2]:r[1],ok:!q.up})}return}
 if(b.stun>0){b.stun-=d;return}if(b.rage>0)return;
 b.cd-=d;b.up=b.cd<.5&&b.next!=='go'?1:0;
 if(b.cd<=0){const p=phase();
  if(b.next==='go')chance(b);else if(b.next==='two'){shoot('lo',b.x-46);b.again=.98}else shoot(b.next,b.x-46);
  if(b.next!=='go')foe(pick(['show','laugh']),1,.3);if(b.next!=='go'&&Math.random()<.35)say(pick(L.s),b.x-30,G-175,'#ffd0c0');
  b.n=b.next==='go'?0:b.n+1;const pool=['lo'];if(p>0||lvl>1)pool.push('hi');if(p>0&&feat(3)&&lvl>2)pool.push('mid','mid');if(p>1)pool.push('two');
  b.next=b.n>=2?'go':pick(pool);b.cd=D().cd+(b.n===0?2.5:b.again?2:Math.max(1.05,1.5-p*.12-lv()*.03-round*.05))+(b.next==='go'?.35:0)}
 if(b.again>0){b.again-=d;if(b.again<=0){b.again=0;shoot('lo',b.x-46)}}};
const update=d=>{T+=d;const L=LV[lvl];speed=(235+lv()*10+round*14+Math.min(150,seg*(endless?.14:.085)))*D().v+(turbo>0?190:0);if(inv>1.1)speed*=.65;if(ev&&(ev.k==='dark'||ev.k==='sand'))speed*=.86;cheer=Math.max(0,cheer-d);sweep=Math.max(0,sweep-d);swing=Math.max(0,swing-d);halfTick();waveTick();street(d);evTick(d);chaseTick(d);jobTick(d);if(mode!=='play')return;const v=speed*d;dist+=v;if(!boss)seg+=v/20;
 if(!boss&&!won){gapAt-=v;if(seg>=goal()){if(!plats.length&&!obs.some(o=>!o.fly&&o.x>PX()-60)){boss={x:W+90,t:0,cd:.6,n:0,next:'lo',hp:D().b,hurt:0,rage:0,stun:0,a:0,fy:0,vy:0,up:0};turbo=0;wave=null;fx('warn');foe('stop',2);mark('عند الزعيم',1)}}else if(gapAt<=0)spawn()}
 if(boss)bossTick(d);if(mode!=='play')return;
 for(const p of plats)p.x-=v;plats=plats.filter(p=>p.x+p.w>-20);drop=Math.max(0,drop-d);
 const y0=y;vy+=2000*d;y+=vy*d;gr=false;floorY=0;const land=f=>{if(vy>300)puff(PX()+45,G+f,7,'#fff1d6');y=f;vy=0;jumps=0;gr=true};
 if(!drop)for(const p of plats)if(p.x<PX()+74&&p.x+p.w>PX()+26&&y0<=ROOF+3){floorY=ROOF;if(vy>=0&&y>=ROOF)land(ROOF)}if(y>=0)land(0);
 if(duckHold&&gr&&y===0)duck=Math.max(duck,.12);if(gr)duck=Math.max(0,duck-d);const tall=duck>0?78:solo()&&!tuk()?108:132;
 inv=Math.max(0,inv-d);turbo=Math.max(0,turbo-d);shake=Math.max(0,shake-d);fade=Math.max(0,fade-d*2);flip=Math.floor(dist/5000)%2?-1:1;
 const px=PX();if(gr&&Math.random()<d*(duck>0?40:9))puff(px+12,G+y,1,'#fff1d688',60);if(turbo>0)parts.push({x:px+10,y:G+y-rnd(5,90),vx:-260,vy:0,g:0,l:.35,c:pick(['#ffc93c','#ff8a2a']),r:rnd(2,6)});
 for(const o of obs){if(o.fly){o.a+=d*9;o.fy+=o.vy*d;o.vy+=1000*d;o.x+=220*d;continue}
  o.x-=o.net?o.net*d:v+o.v*d;if(o.k==='shot')o.a-=d*7;const hop=o.hop?-Math.abs(Math.sin(T*4.2+o.s))*46:0;if(ev&&(ev.k==='zaffa'||ev.k==='iftar')&&o.st&&o.bot===0&&!o.net)o.fy=-Math.abs(Math.sin(T*9+o.x*.01))*12;else o.fy=hop;
  if(won||o.done||o.x+4>px+84||o.x+o.w-4<px+18)continue;const top=o.top+hop+o.base,bot=o.bot+hop+o.base;
  if(y-tall>bot||y<top+(o.st||o.pad?0:8))continue;
  if(o.pad){if(o.auto&&!o.hit&&y===0){o.hit=1;vy=-880;jumps=1;fx('drum');say('مطب!',px+60,G-150,'#ffd36b');burst(px+45,G,8,['#ffd36b','#fff'])}else if(vy>0&&y<top+34){o.hit=1;y=top;vy=-1010;jumps=1;gr=false;fx('drum');burst(px+45,G+top,10,['#ffd36b','#fff']);if(o.k==='winch'&&!o.won&&boss){o.won=1;me('yes',1);shots.push({w:4,t:0,sx:0,sy:0})}if(o.k==='scale'&&!o.won&&boss){o.won=1;shots.push({w:1,t:0,sx:o.x+84,sy:G-50,x:o.x,y:G-50})}}continue}
  if(o.ret&&vy>0&&y<top+40){o.x=-999;vy=-560;jumps=1;fx('bonk');say('رجّعهاله!',px+70,G-170,'#ffd36b');shots.push({w:2,t:0,sx:px+50,sy:G-24,x:px,y:G});continue}
  if(o.st&&vy>0&&y<top+40){knock(o,o.x+o.w/2);vy=-560;jumps=1;for(let i=0;i<3;i++)items.push({k:'date',x:px+120+i*28,y:o.base-60-i*14});continue}
  if(turbo>0&&!['wash','beam'].includes(o.k)&&!o.ret){knock(o,o.x+o.w/2);continue}
  if(ev&&['zaffa','iftar'].includes(ev.k)&&o.st&&!o.net)continue;
  if(who()==='wife'&&o.st&&!o.ret&&sweep<=0&&turbo<=0&&inv<=0){knock(o,o.x+o.w/2);sweep=4.5;swing=.45;me('broom',1);say('بالمقشة!',px+80,G+y-170,'#ffd36b');continue}
  if(solo()&&sweep<=0&&turbo<=0&&inv<=0&&(GOODS.includes(o.k)||['cone','tires','stool','fishbox','rock','cactus','ram','colm','ward','buoy','crate','bollard','barrel','bush','tripod','frame','net'].includes(o.k))){knock(o,o.x+o.w/2);sweep=2.6;say('رفسة!',px+80,G+y-140,'#ffd36b');continue}if(turbo<=0&&inv<=0){o.done=1;hurt();if(mode!=='play')return;if(GOODS.includes(o.k)){knock(o,o.x+o.w/2)}}}
 for(const i of items){if(i.vy){i.y+=i.vy*d;if(i.y>-30){i.y=-30;i.vy=0}}if(i.k==='ans'){i.x-=i.net*d;if(Math.abs(i.x-px-48)<26&&i.y>y-118&&i.y<y+6&&boss&&boss.q){const ok=i.ok;for(const j of items)if(j.k==='ans')j.x=-999;boss.q=null;boss.n=0;boss.next='lo';boss.cd=1.4;if(ok)hitBoss('صح! إزاي عرفت؟');else{say('غلط!',px+70,G-190,'#ff9d8d');if(inv<=0)hurt();if(mode!=='play')return}}continue}
  i.x-=i.net?i.net*d:v+(i.v||0)*d;const near=i.k!=='date'?54:turbo>0?110:horse()||tuk()?54:82;if(Math.abs(i.x-px-48)<near&&i.y>y-150-(near-54)&&i.y<y+10){const X=px+70;if((i.k==='wrap'||i.k==='valve')&&duck<=0)continue;if(i.k==='fanous'){got+=5;S.fan=(S.fan||0)+1;meter=Math.min(1,meter+.1);fx('carrot');hud();say('فانوس! +٥',X,G+y-165,'#ffd36b')}if(i.k==='job'){takeJob(i.w)}if((i.k==='toy'||i.k==='snap')&&job){job.n++;fx('date');if(i.k==='snap'){flash=.35;me('wow',1,.4)};say(ar(job.n)+' من '+ar(4),X,G+y-165,'#ffb0d0')}if(i.k==='clock'&&job){job.time+=1.1;fx('date');say('وقت زيادة!',X,G+y-165,'#8fd0ff')}if(i.k==='date'){got+=ev&&ev.k==='rain'?2:1;if(chase)chase.g+=.05;meter=Math.min(1,meter+(who()==='juha'?.06:.045));fx('date');hud();parts.push({x:i.x,y:G+i.y,vx:0,vy:-60,g:0,l:.3,c:'#ffe9a3',r:9})}
   if(i.k==='carrot'){turbo=5;fx(horse()?'horse':'carrot');if(!horse()&&!tuk())if(!me('carrot',2))fx('bray');say(tuk()?'جزرة! التكتك طار!':horse()?'جزرة! الحصان طار!':'جزرة! الحمار اتجنن!',X+50,G+y-170,'#ffc93c')}if(i.k==='heart'){lives=Math.min(maxL(),lives+1);fx('carrot');hud();say('قلب!',X,G+y-165,'#ff9db0')}
   if(i.k==='chest'){got+=12;meter=Math.min(1,meter+.3);fx('carrot');me(who()==='juha'&&Math.random()<.6?'wow':'yes',1);hud();burst(i.x,G+i.y,20,['#ffd36b','#fff','#8a3d16']);say('صندوق! +١٢',X,G+y-165,'#ffd36b')}if(i.k==='horn'){meter=1;fx('carrot');hud();say('دوس كلاكس!',X+30,G+y-165,'#ffd36b')}
   if(i.k==='hook'&&boss){boss.netT=1.6;say('امسك الحبل!',X,G+y-150,'#ffd36b');hitBoss('الشبكة!')}if(i.k==='wrap'&&boss){say('شدّه!',X,G-130,'#ffd36b');boss.spin=1;hitBoss('الشاش يا حرامي!')}if(boss&&!boss.dead&&['mirror','cam','valve'].includes(i.k)){if(i.k==='mirror'){fx('chest');say('خد الشمس!',X,G+y-165,'#ffd36b');shots.push({w:3,t:0,sx:px+96,sy:G+y-120})}if(i.k==='cam'){fx('shoe');flash=.5;say('تشيييز!',X,G+y-165,'#fff');shots.push({w:6,t:.7,sx:px+80,sy:G+y-90})}if(i.k==='valve'){fx('warn');say('افتح العين!',X,G-130,'#8fe8ff');shots.push({w:5,t:0,sx:px+70,sy:G-40})}}if(i.k==='shoe'&&boss&&!boss.dead){fx('shoe');me('shoe',2);say('خُد البُلغة!',X,G+y-165,'#ffd36b');shots.push({x:px+80,y:G+y-90,t:0,sx:px+80,sy:G+y-90})}i.x=-999}}
 for(const s of shots){s.t+=d*2.4;const q=s.t,b=boss;if(!b){s.t=9;continue}s.x=s.sx+(b.x-s.sx)*q;s.y=s.sy+(G-70-s.sy)*q-Math.sin(q*3.14)*90;if(q>=1)hitBoss({1:'الصنجة!',3:'الشمس! الشمس!',4:'الونش يا جدعان!',5:'غرقااان!',6:'عيني!'}[s.w])}
 if(boss&&boss.q&&boss.q.sent&&!items.some(i=>i.k==='ans')){boss.q=null;boss.cd=1}if(boss&&boss.netT>0)boss.netT-=d;if(boss&&boss.spin>0)boss.spin=Math.max(0,boss.spin-d);for(const w of waves)w.r+=d*700;waves=waves.filter(w=>w.r<900);shots=shots.filter(s=>s.t<1);obs=obs.filter(o=>o.x>-230&&o.x<W+400&&o.fy<500);items=items.filter(i=>i.x>-(i.k==='ans'?90:50));$('score').textContent=endless?ar(dist/20)+' م':''};

/* draw */
const text=(s,X,Y,c,f=26,raw)=>{x.textAlign='center';x.direction='rtl';x.font=f+'px Lalezar,sans-serif';const w=x.measureText(s).width/2+8;if(!raw)X=Math.max(w,Math.min(W-w,X));x.lineJoin='round';x.lineWidth=7;x.strokeStyle='#21173a';x.strokeText(s,X,Y);x.fillStyle=c;x.fillText(s,X,Y)};
const bar=(X,Y,w,q,c)=>{R(X-3,Y-3,w+6,18,'#21173a',9);R(X,Y,w,12,'#ffffff2a',6);if(q>0)R(X,Y,Math.max(12,w*q),12,c,6)};
let last=0;
const frame=t=>{Art.clock(t);let d=Math.min(.05,(t-last)/1000);last=t;requestAnimationFrame(frame);
 if(mode==='map'||mode==='book'||mode==='intro'){music();return}
 if(mode==='play')for(let n=Math.ceil(d/.017),i=0;i<n&&mode==='play';i++)update(d/n);
 if(mode!=='play')shake=Math.max(0,shake-d);if(mode==='home'&&!calm)dist+=d*22;music();
 Art.use(x);x.setTransform(K,0,0,K,0,0);if(shake>0)x.translate(rnd(-6,6),rnd(-5,5));Art.mood.call=WHO[who()].call;Art.mood.x=mode==='play'?PX()+70:-999;Art.mood.cheer=won?1:cheer;Art.back(wd,dist,calm);if(ev&&(ev.k==='zaffa'||ev.k==='iftar')&&mode!=='home'){x.save();x.translate(ev.x,G-4);Art[ev.k]();x.restore()}
 if(chase&&mode!=='home'){const c=chase;x.save();x.translate(PX()-30-c.g*46,G);x.rotate(.1);Art.person(Object.assign({},Art.WALK[c.k],{nice:0}),t/60,Math.sin(t/130)>-.2?1:0);x.translate(18,-84);x.scale(.5,.5);Art.ITEM.shoe();x.restore()}
 for(const p of plats){x.save();x.translate(p.x,G+ROOF);Art.ledge(theme,p.w,-ROOF);x.restore()}
 for(const o of obs){x.save();x.translate(o.x,G+o.fy+o.base);if(o.bot===0&&!o.fly&&o.k!=='gate')E(o.w/2,2-o.fy,o.w*.55,5.5,'#0000003a');if(o.fly){x.translate(o.w/2,(o.top+o.bot)/2);x.rotate(o.a);x.translate(-o.w/2,-(o.top+o.bot)/2)}
  if(o.k==='shot'){x.translate(16,(o.top+o.bot)/2);if(o.ret)Art.glow(0,0,54+Math.sin(t/90)*10,'#ffe04acc');Art.shot(LV[lvl].id,o.a)}else if(o.k==='beam')Art.lowbar(theme,o);else if(o.k==='gate')Art.halfway();else if(o.k==='npc'){const h=-Math.abs(Math.sin(t/150))*8;x.translate(20,h);if(boat())Art.raft();x.scale(-1,1);Art.person(Art.WALK[o.j==='taxi'?4:o.j==='kid'?1:3],t/200,1);x.scale(-1,1);Art.bubble(o.j==='kid'?'ابني!':o.j==='photo'?'وريني الصور!':o.j==='taxi'?'هنا يا أسطى!':'الأكل وصل!',0,-118)}else Art.DRAW[o.k](o);x.restore()}
 if(boss){const b=boss;if(!b.dead&&!boat())E(b.x,G+2,44,7,'#0000003a');x.save();if(boat()&&!b.dead){x.beginPath();x.rect(-99,-99,W+299,G+105);x.clip()}x.translate(b.x,G+b.fy);if(b.dead){x.translate(0,-50);x.rotate(b.a);x.translate(0,50)}if(b.hurt>0&&Math.floor(t/60)%2)x.globalAlpha=.55;x.scale(1,1);/* runs away: faces back at Juha when he throws */if(b.mv&&LV[lvl].m==='swoop'){x.strokeStyle='#ffd36b';x.lineWidth=4;x.beginPath();x.moveTo(0,-26);x.quadraticCurveTo(Math.sin(t/90)*10,-8,0,12);x.stroke();Art.glow(0,12,36,'#ffe06acc');E(0,12,6,8,'#ffd36b')}if(b.stun>0)for(let i=0;i<3;i++)text('★',Math.cos(t/200+i*2.1)*34,-128+Math.sin(t/200+i*2.1)*8,'#ffd36b',20,1);if(b.rage>0)Art.glow(0,-60,120,'#ff3a2a66');if(b.spin>0)x.scale(Math.cos(t/45),1);x.scale(LV[lvl].m==='chomp'?-1:b.mv&&LV[lvl].m==='ram'?1:b.up||b.hurt>0||b.q?-1:1,1);Art.boss(LV[lvl].id,t/85,b.up,b.hurt>0||b.dead);if(b.netT>0){const q=Math.min(1,(1.6-b.netT)*5);x.translate(0,-260*(1-q));Art.fishnet()}x.restore()}
 for(const i of items){x.save();x.translate(i.x,G+i.y+(calm?0:Math.sin(t/250+i.x/40)*3));if(i.k==='shoe')x.scale(1.15,1.15);if(i.k==='ans')Art.answer(i.s,i.hi);else Art.ITEM[i.k]();x.restore()}
 const run=mode==='play'||mode==='over'||mode==='pause',air=mode==='play'||mode==='over'||mode==='pause'?!gr:false,z=mode==='home'?homeZ:1;
 x.save();if(mode==='home')x.translate(W/2-54*z,G);else x.translate(PX(),G);x.scale(z,z);{const h=y-floorY;if(!boat()||floorY)E(44,2+floorY,46*(1+h/500),6.5*(1+h/500),'#00000045')}x.translate(0,y);if(inv>0&&Math.floor(t/90)%2)x.globalAlpha=.45;if(turbo>0)Art.glow(50,-60,105,'#ffb03a66');Art.rider({run,air,ph:run?dist/18:0,vy,flip,turbo:turbo>0,ouch:inv>.9,horse:horse(),tuk:tuk(),boat:boat(),duck:mode==='home'?0:Math.min(1,duck*9),load:job&&mode!=='home'?(job.J.load||job.k):0,who:mode==='home'?'family':who(),swing});x.restore();
 for(const w of waves)if(w.r>0){x.strokeStyle=`rgba(255,226,120,${.8*(1-w.r/900)})`;x.lineWidth=9;x.beginPath();x.arc(w.x,w.y,w.r,-1,1);x.stroke()}
 for(const s of shots){if(s.w>=3){if(s.w<6&&boss)Art.strike(s.w,s.sx,s.sy,boss.x,G-60,Math.min(1,s.t));continue}x.save();x.translate(s.x,s.y);x.rotate(s.t*14);if(s.w===1){Art.O('M-12 10L-8 -12H8L12 10Z',Art.lg(-12,0,12,0,'#8a86a0','#3a364c'))}else if(s.w===2)Art.shot(LV[lvl].id,0);else Art.ITEM.shoe();x.restore()}
 const dd=mode==='play'?d:0;parts=parts.filter(p=>(p.l-=dd)>0);for(const p of parts){p.vy+=p.g*dd;p.x+=p.vx*dd;p.y+=p.vy*dd;x.globalAlpha=Math.min(1,p.l*3);E(p.x,p.y,p.r,p.r,p.c)}x.globalAlpha=1;
 if(ev&&mode!=='home'&&!['zaffa','iftar'].includes(ev.k))Art.weather(ev.k,W,H,G,PX()+70,G+y-70,evQ());Art.front(wd,dist);
 texts=texts.filter(p=>(p.l-=dd)>0);for(const p of texts){p.y-=32*dd;x.globalAlpha=Math.min(1,p.l*2);text(p.t,p.x,p.y,p.c)}x.globalAlpha=1;
 if(mode==='play'){const L=LV[lvl],bw=Math.min(240,W-60);
  const wrapT=(s,Y,c,f)=>{x.font=f+'px Lalezar,sans-serif';const o=[''];for(const w of s.split(' ')){const q=o[o.length-1]+(o[o.length-1]?' ':'')+w;if(x.measureText(q).width>W-50)o.push(w);else o[o.length-1]=q}o.forEach((l,i)=>text(l,W/2,Y+i*f*1.15,c,f))};
  if(boss){text(L.b,W/2,98,'#ffd0c0',24);for(let i=0;i<D().b;i++)bar(W/2-bw/2+i*(bw+8)/D().b,108,(bw+8)/D().b-8,i<boss.hp?1:0,'#ff5a48');
   if(boss.t<2.4){x.globalAlpha=Math.min(1,(2.4-boss.t)*2);text('وصلت للزعيم!',W/2,220,'#ffc93c',46);wrapT(L.h,262,'#fff4dc',27);x.globalAlpha=1}
   else if(boss.rage>0&&!boss.dead){x.globalAlpha=Math.min(1,boss.rage*2);text(boss.hp===1?'المرحلة الأخيرة!':'المرحلة '+ar(D().b-boss.hp+1),W/2,220,'#ff8a6a',44);x.globalAlpha=1}
   if(boss.q){x.font='28px Lalezar,sans-serif';R(16,168,W-32,96,'#21173ae0',18);R(20,172,W-40,88,'#fff4dc',15);const f=[];for(const w of boss.q.r[0].split(' ')){const q=f.length?f[f.length-1]+' '+w:w;if(f.length&&x.measureText(q).width<=W-64)f[f.length-1]=q;else f.push(w)}x.direction='rtl';x.textAlign='center';x.fillStyle='#7a1a2a';f.forEach((l,i)=>x.fillText(l,W/2,226-(f.length-1)*16+i*33))}}
  else{bar(W/2-bw/2,82,bw,Math.min(1,seg/goal()),'#ffc93c');if(!endless){const q=W/2-bw/2+bw*.5;R(q-1.5,74,3,22,'#fff4dc',1);x.fillStyle=seg>goal()*.5?'#58d0b0':'#e0485a';x.beginPath();x.moveTo(q+1,73);x.lineTo(q+15,78);x.lineTo(q+1,83);x.fill()}if(wave){const q=Math.min(1,(seg-wave.s)/5,Math.max(0,(wave.s+30-seg)/5));if(q>0){x.globalAlpha=q;text('هجمة أشرار!',W/2,200,'#ff8a6a',44);text('نط عليهم واحد ورا التاني',W/2,236,'#fff4dc',24);x.globalAlpha=1}text(ar(wave.k)+' طاخ',W/2,126,'#ffd36b',26)}if(job){const j=job;R(W/2-150,104,300,52,'#21173acc',16);text(j.name,W/2,126,'#9affc0',21);const m=ar(Math.max(0,j.end-seg))+' م';text(j.J.timed?ar(Math.ceil(j.time))+' ثانية، فاضل '+m:j.J.need?ar(Math.min(j.n,j.J.need))+' من '+ar(j.J.need)+'، فاضل '+m:j.J.r+'، فاضل '+m,W/2,149,j.J.timed&&j.time<4?'#ff8a6a':'#fff4dc',17)}
   else if(ev){const q=Math.min(1,ev.t*3,Math.max(0,3.2-ev.t));if(q>0){x.globalAlpha=q;text(EVT[ev.k][0],W/2,200,'#ffc93c',42);text(EVT[ev.k][1],W/2,236,'#fff4dc',24);x.globalAlpha=1}}
   if(endless&&seg<12)text(L.p,W/2,220,'#ffc93c',44)}
  if(!endless&&!boss&&seg<14)text(L.n,W/2,220,'#ffc93c',46);if(!boss&&!endless&&NEW[lvl]&&seg<32)wrapT(NEW[lvl],262,'#fff4dc',25);
  if(turbo>0)bar(W/2-60,job?166:136,120,turbo/5,'#ff8a2a')}
 if(flash>0){flash=Math.max(0,flash-d);x.globalAlpha=Math.min(1,flash*2.4);R(-9,-9,W+18,H+18,'#fff');x.globalAlpha=1}
 if(fade>0){x.globalAlpha=Math.min(1,fade);R(-9,-9,W+18,H+18,'#21173a');x.globalAlpha=1}};
/* Android back button: returns 'exit' only on the home screen */
window.juhaBack=()=>{if(mode==='home')return'exit';if(mode==='play')pause();else if(mode==='pause')resume();else if(mode==='intro'||mode==='over')map();else home();return'ok'};
window.juhaPause=()=>{pause();try{ac&&ac.suspend()}catch(e){}};
window.juhaWake=()=>{if(ac)wake()};addEventListener('pointerdown',()=>{if(ac&&ac.state!=='running')wake()});
const ln=new Image();ln.onload=()=>{Art.setLens(ln);mapDone=false;size()};ln.src='lens.jpg';[1,2,3].forEach(k=>{const p=new Image();p.onload=()=>{Art.setPhoto(k-1,p);mapDone=false;size()};p.src='photo'+k+'.jpg'});const lg=new Image();lg.onload=()=>{Art.setLogo(lg);mapDone=false;size()};lg.src='logo.jpg';
if(location.protocol!=='file:')$('rot').hidden=false;
show('home');/* signs are baked into the scenery, so repaint it once the lettering has arrived */
if(document.fonts)Promise.all([document.fonts.load('20px Lalezar','جحا'),document.fonts.load("700 15px 'Baloo Bhaijaan 2'",'جحا')]).then(()=>{mapDone=false;size()}).catch(()=>{});requestAnimationFrame(frame);
}
