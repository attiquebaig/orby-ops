/* ---------- sample data: consistent with Overview, Schedule and Fleet (Fri, Nov 6, 2026 · 08:00 UTC) ---------- */
var NOW=Date.parse('2026-11-06T08:00:00Z'),TODAY='2026-11-06',PUB='2026-11-20';
var C=[
 {id:'hale',name:'Marcus Hale',role:'Captain',seat:'PIC',base:'TEB',types:['Falcon 50','Global 6000'],email:'marcus.hale@exampleair.com',mobile:'+1 201 555 0181',avail:'duty',now:'Flying ORB-24118 · TEB → VNY · boarding',
  alert:{lvl:'action',t:'Company duty limit (GOM 14 h)',s:'Would reach 16.0 h at release on TEB → MIA (ORB-24104). That departure is held.',val:'16.0 / 14 h',rule:'Company policy · GOM',ref:'ORB-24104'},
  duty:{on:true,now:3.2,report:'04:43',rel:16.0,relAt:'20:40',ft:0.0,ftPlan:2.8,rest:11.6,finish:'20:40',from:'Sat, Nov 7 · 06:40',fit:'Fit for duty · declared 04:38 UTC',app:'Crew App last synced 07:58 UTC · iPhone'},
  caps:{q:186.4,q2:352.0,y:701.3},d7:14.2,offq:11,restq:9,
  rec:[{type:'Falcon 50',day:[9,9],night:[4,4],lapse:'Fri, Jan 29, 2027'},{type:'Global 6000',day:[5,5],night:[3,3],lapse:'Mon, Jan 4, 2027'}],
  exp:{total:9410,pic:6120,type:2340,l90:118.6,ldg:27,l12:512.4},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings DA-50, BD-700',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Apr 2, 2026 · age 48',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Fri, Apr 30, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Tue, Aug 14, 2029'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Sat, Sep 12, 2026',by:'Check airman P. Lindgren'},{t:'135.299 line check',d:'Tue, Jun 9, 2026',by:'Check airman P. Lindgren'},{t:'Recurrent ground training · GOM rev 13',d:'Mon, Mar 2, 2026',by:'Training manager'}],app:true},
 {id:'vasquez',name:'Elena Vasquez',role:'First Officer',seat:'SIC',base:'TEB',types:['Falcon 50','Global 6000'],email:'elena.vasquez@exampleair.com',mobile:'+1 201 555 0164',avail:'duty',now:'Flying ORB-24118 · TEB → VNY · boarding',
  alert:{lvl:'action',t:'Company duty limit (GOM 14 h)',s:'Would reach 16.0 h at release on TEB → MIA (ORB-24104). That departure is held.',val:'16.0 / 14 h',rule:'Company policy · GOM',ref:'ORB-24104'},
  duty:{on:true,now:3.2,report:'04:43',rel:16.0,relAt:'20:40',ft:0.0,ftPlan:2.8,rest:11.6,finish:'20:40',from:'Sat, Nov 7 · 06:40',fit:'Fit for duty · declared 04:40 UTC',app:'Crew App last synced 07:56 UTC · Android'},
  caps:{q:181.9,q2:340.2,y:668.0},d7:14.2,offq:11,restq:9,
  rec:[{type:'Falcon 50',day:[8,8],night:[3,3],lapse:'Sat, Jan 23, 2027'},{type:'Global 6000',day:[4,4],night:[3,3],lapse:'Mon, Jan 4, 2027'}],
  exp:{total:3820,pic:410,type:1260,l90:116.2,ldg:12,l12:498.7},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · SIC privileges DA-50, BD-700',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Nov 21, 2025 · age 34',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Mon, Nov 30, 2026'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Sun, Mar 3, 2030'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check',d:'Thu, Aug 20, 2026',by:'Check airman P. Lindgren'},{t:'Recurrent ground training · GOM rev 13',d:'Mon, Mar 2, 2026',by:'Training manager'}],app:true},
 {id:'okafor',name:'Daniel Okafor',role:'Captain',seat:'PIC',base:'OPF',types:['Gulfstream G550','Falcon 50'],email:'daniel.okafor@exampleair.com',mobile:'+1 305 555 0147',avail:'duty',now:'On duty since 00:01 UTC · OPF → TEB at 11:15',
  alert:{lvl:'action',t:'Company duty limit (GOM 14 h)',s:'Reaches 14.4 h at release 14:25 UTC on OPF → TEB (ORB-24110). That departure is held.',val:'14.4 / 14 h',rule:'Company policy · GOM',ref:'ORB-24110'},
  duty:{on:true,now:7.9,report:'00:01',rel:14.4,relAt:'14:25',ft:0.0,ftPlan:2.7,rest:12.0,finish:'14:25',from:'Sat, Nov 7 · 00:25',fit:'Fit for duty · declared 23:52 UTC',app:'Crew App last synced 07:49 UTC · iPhone'},
  caps:{q:241.7,q2:455.3,y:903.6},d7:21.6,offq:9,restq:7,
  rec:[{type:'Gulfstream G550',day:[11,11],night:[5,5],lapse:'Thu, Jan 28, 2027'},{type:'Falcon 50',day:[3,3],night:[3,3],lapse:'Sun, Dec 20, 2026'}],
  exp:{total:12480,pic:8960,type:3410,l90:142.3,ldg:31,l12:701.8},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings GV, DA-50',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Jul 14, 2026 · age 52',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, Jan 31, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Wed, May 22, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Wed, Jul 22, 2026',by:'Check airman P. Lindgren'},{t:'Recurrent simulator · FlightSafety',d:'Tue, Nov 13, 2026 · booked',by:'FlightSafety Miami'}],app:true},
 {id:'carver',name:'Ben Carver',role:'Captain',seat:'PIC',base:'OPF',types:['Gulfstream G550','Global 6000'],email:'ben.carver@exampleair.com',mobile:'+1 305 555 0172',avail:'duty',now:'On duty since 04:43 UTC · OPF → TEB at 11:15 (SIC)',
  alert:{lvl:'action',t:'Rest requirement (135.273)',s:'Company duty limit (GOM 14 h) on TEB → MIA (ORB-24104): 16.0 h at release. That departure is held.',val:'16.0 / 14 h',rule:'Company policy · GOM',ref:'ORB-24104'},
  duty:{on:true,now:3.2,report:'04:43',rel:16.0,relAt:'20:40',ft:0.0,ftPlan:2.7,rest:11.6,finish:'20:40',from:'Sat, Nov 7 · 06:40',fit:'Fit for duty · declared 04:35 UTC',app:'Crew App last synced 07:31 UTC · iPhone'},
  caps:{q:238.2,q2:447.9,y:889.1},d7:20.9,offq:10,restq:8,
  rec:[{type:'Gulfstream G550',day:[7,7],night:[3,3],lapse:'Mon, Jan 11, 2027'},{type:'Global 6000',day:[4,4],night:[3,3],lapse:'Sat, Dec 26, 2026'}],
  exp:{total:10950,pic:7300,type:2890,l90:139.0,ldg:22,l12:688.2},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings GV, BD-700',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Sep 3, 2026 · age 45',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Fri, Sep 30, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Thu, Feb 7, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Mon, Jun 15, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'reyes',name:'Tomas Reyes',role:'Captain',seat:'PIC',base:'TEB',types:['Global 6000','Falcon 2000'],email:'tomas.reyes@exampleair.com',mobile:'+1 201 555 0133',avail:'rest',now:'In rest until 09:40 UTC · reports 16:20 for TEB → MIA',
  duty:{on:false,report:'16:20',rel:4.4,relAt:'20:45',ft:0.0,ftPlan:2.9,rest:10.3,finish:'Sat, Nov 7 · 06:45',from:'09:40 UTC today',fit:'Not declared yet · asked at report',app:'Crew App last synced 07:12 UTC · Android'},
  caps:{q:212.0,q2:398.5,y:811.4},d7:16.8,offq:10,restq:8,
  rec:[{type:'Global 6000',day:[8,8],night:[4,4],lapse:'Wed, Jan 20, 2027'},{type:'Falcon 2000',day:[3,3],night:[3,3],lapse:'Fri, Dec 18, 2026'}],
  exp:{total:8870,pic:5410,type:2120,l90:128.4,ldg:19,l12:640.0},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings BD-700, DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam May 19, 2026 · age 41',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, May 31, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Sat, Oct 12, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Fri, Oct 2, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'bennett',name:'Noah Bennett',role:'First Officer',seat:'SIC',base:'TEB',types:['Global 6000','Falcon 2000'],email:'noah.bennett@exampleair.com',mobile:'+1 201 555 0190',avail:'rest',now:'In rest until 09:40 UTC · reports 16:20 for TEB → MIA',
  issue:{c:'warn',t:'Day off Tue, Nov 10 conflicts with ORB-24105 HPN → MIA'},
  duty:{on:false,report:'16:20',rel:4.4,relAt:'20:45',ft:0.0,ftPlan:2.9,rest:10.3,finish:'Sat, Nov 7 · 06:45',from:'09:40 UTC today',fit:'Not declared yet · asked at report',app:'Crew App last synced 06:58 UTC · iPhone'},
  caps:{q:205.3,q2:377.1,y:760.2},d7:16.8,offq:11,restq:9,
  rec:[{type:'Global 6000',day:[6,6],night:[3,3],lapse:'Sun, Jan 10, 2027'},{type:'Falcon 2000',day:[3,3],night:[3,3],lapse:'Fri, Dec 18, 2026'}],
  exp:{total:2960,pic:240,type:880,l90:124.9,ldg:10,l12:612.3},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · SIC privileges BD-700, DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Feb 10, 2026 · age 29',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, Feb 28, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Mon, Jul 1, 2031'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check',d:'Tue, Sep 1, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'whitaker',name:'James Whitaker',role:'Captain',seat:'PIC',base:'LAX',types:['Falcon 2000'],email:'james.whitaker@exampleair.com',mobile:'+1 310 555 0126',avail:'avail',now:'Reports 13:40 UTC · LAX → SFO at 14:40',
  duty:{on:false,report:'13:40',rel:2.8,relAt:'16:25',ft:0.0,ftPlan:1.3,rest:29.0,finish:'Sat, Nov 7 · 03:40',from:'Now',fit:'Not declared yet · asked at report',app:'Crew App last synced 07:40 UTC · iPhone'},
  caps:{q:166.8,q2:310.0,y:622.7},d7:9.4,offq:12,restq:10,
  rec:[{type:'Falcon 2000',day:[10,10],night:[4,4],lapse:'Tue, Jan 26, 2027'}],
  exp:{total:7640,pic:5020,type:2480,l90:101.7,ldg:24,l12:530.8},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type rating DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Aug 8, 2026 · age 44',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Tue, Aug 31, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Fri, Nov 8, 2030'}],
  quals:[{t:'135.243 status',s:'PIC qualified · 135.243(b) minimums on file',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Thu, Jul 30, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'lindqvist',name:'Sofia Lindqvist',role:'First Officer',seat:'SIC',base:'LAX',types:['Falcon 2000'],email:'sofia.lindqvist@exampleair.com',mobile:'+1 310 555 0158',avail:'block',now:'Not vetted · TSA renewal pending',
  issue:{c:'alert',t:'Not vetted: TSA renewal pending. Blocks LAX → SFO (ORB-24116) at 14:40.'},
  duty:{on:false,report:'13:40',rel:2.8,relAt:'16:25',ft:0.0,ftPlan:1.3,rest:29.0,finish:'Sat, Nov 7 · 03:40',from:'Now',fit:'Reported sick for tomorrow · 07:10 UTC',app:'Crew App last synced 07:10 UTC · iPhone'},
  caps:{q:160.2,q2:298.4,y:590.9},d7:9.4,offq:10,restq:8,
  rec:[{type:'Falcon 2000',day:[7,7],night:[3,3],lapse:'Fri, Jan 15, 2027'}],
  exp:{total:2310,pic:120,type:940,l90:98.2,ldg:9,l12:501.1},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · SIC privileges DA-2000',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Mar 25, 2026 · age 31',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Wed, Mar 31, 2027'},{t:'Passport',st:'ok',sub:'Sweden',basis:'Printed date on the passport',exp:'Thu, Jun 6, 2030'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA renewal pending · submitted Oct 28',st:'no',p:'Not vetted'}],
  train:[{t:'135.293 competency check',d:'Wed, Aug 5, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'brooks',name:'Hannah Brooks',role:'First Officer',seat:'SIC',base:'DAL',types:['Challenger 604','Challenger 350'],email:'hannah.brooks@exampleair.com',mobile:'+1 214 555 0119',avail:'avail',now:'Reports 13:05 UTC · DAL → BUR by airline, then VNY → LAS',
  alert:{lvl:'watch',t:'Not night-current',s:'Day-current only (Challenger 604, DAL). No night legs until recency is restored.',val:'1 of 3',rule:'61.55',ref:''},
  duty:{on:false,report:'13:05',rel:8.4,relAt:'21:30',ft:0.0,ftPlan:0.8,rest:38.5,finish:'Sat, Nov 7 · 07:30',from:'Now',fit:'Not declared yet · asked at report',app:'Crew App last synced 06:22 UTC · Android'},
  caps:{q:120.5,q2:240.6,y:481.0},d7:6.1,offq:11,restq:9,
  rec:[{type:'Challenger 604',day:[6,6],night:[1,1],lapse:'Wed, Oct 28, 2026',nightLapsed:true},{type:'Challenger 350',day:[4,4],night:[0,0],lapse:'Mon, Oct 12, 2026',nightLapsed:true}],
  exp:{total:2140,pic:90,type:760,l90:61.0,ldg:10,l12:402.5},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · SIC privileges CL-604, CL-350',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Jun 30, 2026 · age 30',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Wed, Jun 30, 2027'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Tue, Apr 1, 2031'}],
  quals:[{t:'135.243 status',s:'SIC seat · 135.245 qualifications on file',st:'ok',p:'SIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check',d:'Fri, May 15, 2026',by:'Check airman P. Lindgren'}],app:true},
 {id:'lindgren',name:'Peter Lindgren',role:'Chief Pilot',seat:'PIC',base:'TEB',types:['Falcon 50','Global 6000'],email:'peter.lindgren@exampleair.com',mobile:'+1 201 555 0123',avail:'avail',now:'Ground duty · Chief Pilot office',
  duty:{on:false,report:'—',rel:0,relAt:'',ft:0.0,ftPlan:0,rest:14.0,finish:'—',from:'Now',fit:'Fit for duty · declared 06:30 UTC',app:'Crew App last synced 07:50 UTC · iPhone'},
  caps:{q:88.0,q2:160.3,y:312.5},d7:3.1,offq:12,restq:10,
  rec:[{type:'Falcon 50',day:[4,4],night:[3,3],lapse:'Thu, Dec 31, 2026'},{type:'Global 6000',day:[3,3],night:[3,3],lapse:'Tue, Dec 15, 2026'}],
  exp:{total:15200,pic:11800,type:4100,l90:46.3,ldg:7,l12:240.0},
  docs:[{t:'Pilot certificate',st:'ok',sub:'ATP · type ratings DA-50, BD-700 · check airman',basis:'Airman certificate · does not expire'},{t:'Medical',st:'due',sub:'Class 1st · exam Nov 12, 2025 · age 58',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Mon, Nov 30, 2026'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Sat, Sep 9, 2028'}],
  quals:[{t:'135.243 status',s:'PIC qualified · check airman (135.337)',st:'ok',p:'PIC'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'},{t:'Security threat assessment',s:'TSA vetting current',st:'ok',p:'Vetted'}],
  train:[{t:'135.293 competency check and 135.297 PIC check',d:'Mon, Apr 20, 2026',by:'FAA inspector'}],app:true},
 {id:'pryce',name:'Owen Pryce',role:'First Officer',seat:'SIC',base:'TEB',types:['Falcon 50'],email:'owen.pryce@exampleair.com',mobile:'+1 201 555 0102',avail:'inelig',now:'Initial training · ground school',
  alert:{lvl:'watch',t:'Not eligible yet',s:'Pre-employment test result and PRD review pending. Cannot be assigned.',val:'2 of 8',rule:'Part 120',ref:''},
  duty:null,caps:{q:0,q2:0,y:0},d7:0,offq:null,restq:null,rec:[],
  exp:{total:1480,pic:310,type:0,l90:0,ldg:0,l12:0},
  docs:[{t:'Pilot certificate',st:'ok',sub:'Commercial · multi-engine, instrument',basis:'Airman certificate · does not expire'},{t:'Medical',st:'ok',sub:'Class 1st · exam Oct 6, 2026 · age 27',basis:'Derived from exam date, class and age (14 CFR 61.23)',exp:'Sun, Oct 31, 2027'},{t:'Passport',st:'missing',sub:'',basis:'Printed date on the passport'}],
  quals:[{t:'135.243 status',s:'135.245 SIC qualifications not on file',st:'pending',p:'Pending'},{t:'Part 120 drug and alcohol',s:'Pre-employment result not on file',st:'pending',p:'Pending'}],
  elig:[{t:'Part 120 pre-employment test · negative result',on:false},{t:'Prior-employer drug and alcohol records review (49 CFR 40.25)',on:false},{t:'Pilot Records Database review (Part 111)',on:false},{t:'Pilot certificate verified',on:true},{t:'Medical verified',on:true},{t:'Initial training',on:false,s:'In progress · ground school'},{t:'135.293(a) knowledge test and (b) competency check',on:false},{t:'135.245 SIC qualifications',on:false}],
  train:[{t:'Initial ground training · indoctrination',d:'Started Mon, Nov 2, 2026',by:'Training manager'}],app:true},
 {id:'holloway',name:'Grace Holloway',role:'Flight Attendant',seat:'FA',base:'TEB',types:['Global 6000','Gulfstream G550'],email:'grace.holloway@exampleair.com',mobile:'+1 201 555 0177',avail:'avail',now:'Reports 16:20 UTC · TEB → MIA (cabin)',
  duty:{on:false,fa:true,report:'16:20',rel:4.4,relAt:'20:45',rest:16.0,finish:'Sat, Nov 7 · 06:45',from:'Now',fit:'Not declared yet · asked at report',app:'Crew App last synced 07:20 UTC · iPhone'},
  offq:12,restq:null,
  docs:[{t:'FA training record',st:'due',sub:'135.295 initial · recurrent Nov 2025',basis:'Validity period · 12 months from completion',exp:'Fri, Nov 27, 2026'},{t:'Passport',st:'ok',sub:'United States',basis:'Printed date on the passport',exp:'Wed, Jan 15, 2031'}],
  quals:[{t:'135.295 initial training and competency check',s:'Completed Nov 2023',st:'ok',p:'On file'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'}],
  train:[{t:'Recurrent cabin training · emergency equipment',d:'Fri, Nov 28, 2025',by:'Training manager'}],app:true},
 {id:'moreno',name:'Lucía Moreno',role:'Flight Attendant',seat:'FA',base:'OPF',types:['Gulfstream G550','Falcon 50'],email:'lucia.moreno@exampleair.com',mobile:'+1 305 555 0109',avail:'off',now:'Day off · back Sun, Nov 8',
  duty:{on:false,fa:true,report:'—',rel:0,relAt:'',rest:52.0,finish:'—',from:'Sun, Nov 8 · 00:00',fit:'—',app:'Crew App last synced Thu 21:14 UTC · Android'},
  offq:13,restq:null,
  docs:[{t:'FA training record',st:'ok',sub:'135.295 recurrent Jun 2026',basis:'Validity period · 12 months from completion',exp:'Wed, Jun 30, 2027'},{t:'Passport',st:'ok',sub:'Spain',basis:'Printed date on the passport',exp:'Sat, Mar 22, 2031'}],
  quals:[{t:'135.295 initial training and competency check',s:'Completed Jan 2024',st:'ok',p:'On file'},{t:'Part 120 drug and alcohol',s:'In the random testing pool',st:'ok',p:'On file'}],
  train:[{t:'Recurrent cabin training · emergency equipment',d:'Tue, Jun 16, 2026',by:'Training manager'}],app:true}
];
/* calendar: k = trip · rsv · rest · off · pto · ptoq · sick · trn · gd · dh · offer */
var EV=[];
function ev(c,k,s,e,t,x){EV.push(Object.assign({id:'v'+EV.length,c:c,k:k,s:s,e:e||s,t:t||''},x||{}));}
(function(){var d=function(n){return '2026-11-'+(n<10?'0':'')+n;};
 var pat=function(c,list){list.forEach(function(x){ev(c,x[0],d(x[1]),d(x[2]||x[1]),x[3],x[4]);});};
 pat('lindgren',[['gd',2,6,'Chief Pilot · office'],['off',7,8],['rsv',9,13],['off',14,15],['gd',16,20,'Chief Pilot · office'],['pto',23,25,'Thanksgiving',{approved:'Peter Lindgren'}]]);
 pat('okafor',[['rsv',2],['trip',3,3,'OPF → HPN',{ref:'ORB-24087',to:'HPN'}],['rest',4],['off',5],['trip',6,6,'OPF → TEB · 11:15',{ref:'ORB-24110',to:'TEB',held:true}],['rest',7],['off',8,9],['rsv',10,12],['trn',13,13,'Recurrent simulator · FlightSafety'],['off',14,15],['rsv',16,20]]);
 pat('carver',[['rsv',2,4],['off',5],['trip',6,6,'OPF → TEB · 11:15 (SIC)',{ref:'ORB-24110',to:'TEB',held:true}],['rest',7],['rsv',8,10],['ptoq',11,12,'Time off · Family event'],['rsv',13],['off',14,15],['rsv',16,20]]);
 pat('hale',[['rsv',2,3],['off',4,5],['trip',6,6,'TEB → VNY · 08:30',{ref:'ORB-24118',to:'VNY'}],['dh',7,7,'BUR → JFK · B6 624'],['off',8,9],['rsv',10,13],['off',14,15],['rsv',16,20]]);
 pat('vasquez',[['rsv',2,3],['off',4,5],['trip',6,6,'TEB → VNY · 08:30',{ref:'ORB-24118',to:'VNY'}],['dh',7,7,'BUR → JFK · B6 624'],['off',8,9],['rsv',10,15],['off',16,17],['rsv',18,20]]);
 pat('reyes',[['trip',3,3,'TEB → PBI',{ref:'ORB-24091',to:'PBI'}],['rest',4],['off',5],['trip',6,6,'TEB → MIA · 17:20',{ref:'ORB-24104',to:'MIA',held:true}],['trip',7,7,'MIA → TEB · 15:00',{ref:'ORB-24104-2',to:'TEB'}],['off',8,9],['trip',10,10,'HPN → MIA · 15:00',{ref:'ORB-24105',to:'MIA'}],['rest',11],['rsv',12,13],['off',14,15],['rsv',16,20]]);
 pat('bennett',[['rsv',2,4],['off',5],['trip',6,6,'TEB → MIA · 17:20',{ref:'ORB-24104',to:'MIA',held:true}],['trip',7,7,'MIA → TEB · 15:00',{ref:'ORB-24104-2',to:'TEB'}],['off',8],['off',10,10,'Day off',{approved:'Peter Lindgren'}],['trip',10,10,'HPN → MIA · 15:00',{ref:'ORB-24105',to:'MIA'}],['rsv',11,13],['off',14,15],['rsv',16,20]]);
 pat('whitaker',[['rsv',2,4],['trip',5,5,'VNY → LAX · positioning',{ref:'ORB-24065-2',to:'LAX'}],['trip',6,6,'LAX → SFO · 14:40',{ref:'ORB-24116',to:'SFO',held:true}],['off',7,8],['trip',9,9,'SFO → HPN · positioning',{ref:'ORB-24105',to:'HPN'}],['dh',10,10,'HPN → LAX · DL 1180'],['off',11,12],['rsv',13],['off',14,15],['rsv',16,20],['pto',23,25,'Thanksgiving',{approved:'Peter Lindgren'}]]);
 pat('lindqvist',[['rsv',2,4],['trip',5,5,'VNY → LAX · positioning',{ref:'ORB-24065-2',to:'LAX'}],['trip',6,6,'LAX → SFO · 14:40',{ref:'ORB-24116',to:'SFO',held:true}],['sick',7,7,'Reported sick · 07:10 UTC'],['trip',9,9,'SFO → HPN · positioning',{ref:'ORB-24105',to:'HPN'}],['dh',10,10,'HPN → LAX · DL 1180'],['off',11,12],['rsv',13],['off',14,15],['rsv',16,20]]);
 pat('brooks',[['rsv',2,5],['dh',6,6,'DAL → BUR · AA 2417'],['trip',6,6,'VNY → LAS · 20:10 (SIC)',{ref:'ORB-24122',to:'LAS'}],['rest',7],['dh',7,7,'LAS → DAL · WN 1874'],['off',8,9],['rsv',10,13],['off',14,15],['rsv',16,20]]);
 pat('pryce',[['trn',2,6,'Initial training · ground school'],['off',7,8],['trn',9,13,'Initial training · simulator'],['off',14,15],['trn',16,18,'135.293 checks']]);
 pat('holloway',[['rsv',2,4],['off',5],['trip',6,6,'TEB → MIA · 17:20 (cabin)',{ref:'ORB-24104',to:'MIA',held:true}],['trip',7,7,'MIA → TEB · 15:00 (cabin)',{ref:'ORB-24104-2',to:'TEB'}],['off',8,9],['rsv',10,13],['off',14,15],['rsv',16,20],['ptoq',23,27,'Vacation']]);
 pat('moreno',[['rsv',2,5],['off',6,7],['rsv',8,12],['offer',13,13,'OPF → TEB · tentative',{ref:'ORB-24117',to:'TEB'}],['off',14,15],['rsv',16,20]]);
})();
var REQ=[
 {id:'r1',c:'carver',type:'Time off',s:'2026-11-11',e:'2026-11-12',note:'Family event',sent:'Thu, Nov 5 · 18:20 UTC',st:'pending'},
 {id:'r2',c:'holloway',type:'Vacation',s:'2026-11-23',e:'2026-11-27',note:'Family holiday',sent:'Wed, Nov 4 · 09:12 UTC',st:'pending'},
 {id:'r3',c:'lindqvist',type:'Sick',s:'2026-11-07',e:'2026-11-07',note:'Reported in the crew app',sent:'Fri, Nov 6 · 07:10 UTC',st:'effective'},
 {id:'r4',c:'bennett',type:'Day off',s:'2026-11-10',e:'2026-11-10',note:'No reason given',sent:'Mon, Nov 2 · 14:03 UTC',st:'approved',by:'Peter Lindgren'},
 {id:'r5',c:'whitaker',type:'Vacation',s:'2026-11-23',e:'2026-11-25',note:'Thanksgiving',sent:'Fri, Oct 23 · 16:40 UTC',st:'approved',by:'Peter Lindgren'}
];
var DOCQ=[
 {id:'q1',c:'vasquez',t:'Medical',sub:'Class 1st · exam Nov 4, 2026',up:'Thu, Nov 5, 2026',exp:'Tue, Nov 30, 2027',basis:'Derived from exam date, class and age (14 CFR 61.23)',file:'Photo · 2.1 MB'},
 {id:'q2',c:'holloway',t:'FA training record',sub:'135.295 recurrent · completed Oct 30, 2026',up:'Wed, Nov 4, 2026',exp:'Sun, Oct 31, 2027',basis:'Validity period · 12 months from completion',file:'PDF · 310 KB'}
];
var TRV=[
 {id:'t1',c:'brooks',k:'Airline',det:'AA 2417 · DAL → BUR',when:'2026-11-06T13:05:00Z',why:'Positioning for ORB-24122',ref:'AA 2417 · conf QX7P2L'},
 {id:'t2',c:'brooks',k:'Hotel',det:'Hyatt Regency · Las Vegas · 1 night',when:'2026-11-06T21:30:00Z',why:'Rest after ORB-24122',ref:'Conf 88310472'},
 {id:'t3',c:'brooks',k:'Airline',det:'WN 1874 · LAS → DAL',when:'2026-11-07T15:10:00Z',why:'Return to base',ref:'WN 1874 · conf 9KD3FA'},
 {id:'t4',c:'hale',k:'Airline',det:'B6 624 · BUR → JFK',when:'2026-11-07T16:00:00Z',why:'Return after ORB-24118',ref:'B6 624 · conf HN4Z1Q',with:'vasquez'},
 {id:'t5',c:'whitaker',k:'Airline',det:'DL 1180 · HPN → LAX',when:'2026-11-10T12:30:00Z',why:'Return after positioning ORB-24105',ref:'DL 1180 · conf GG82LM',with:'lindqvist'}
];
var NOTE=[
 {id:'n1',subj:'N10QR cabin PA inoperative (MEL 23-31)',body:'Brief passengers by voice before taxi. Placard is in place. Maintenance plans the fix before Sun, Nov 15.',pri:true,ack:true,sent:'Thu, Nov 5 · 16:40 UTC',by:'Morgan Ellery',
  to:[['okafor','ack','17:02 UTC'],['carver','opened','18:15 UTC'],['moreno','delivered','16:41 UTC']]},
 {id:'n2',subj:'GOM revision 14: winter operations',body:'De-icing holdover tables and cold-weather altimeter corrections are updated. Read section 8.4 before your next duty.',pri:false,ack:true,sent:'Mon, Nov 2 · 10:00 UTC',by:'Peter Lindgren',
  to:[['hale','ack','Nov 2'],['vasquez','ack','Nov 2'],['okafor','ack','Nov 3'],['carver','ack','Nov 2'],['reyes','ack','Nov 3'],['bennett','ack','Nov 4'],['whitaker','ack','Nov 2'],['lindqvist','opened','Nov 5'],['brooks','ack','Nov 3'],['pryce','delivered','Nov 2']]}
];
var RULES={reg:[['Flight time in any 24 consecutive hours · one pilot','135.267(b)','8','h'],['Flight time in any 24 consecutive hours · two pilots','135.267(b)','10','h'],['Rest: 10 consecutive hours in the 24 h before planned completion','135.267(d)','10','h'],['Regularly assigned duty period, only under the 135.267(c) scheme','135.267(c)','14','h'],['Flight time in a calendar quarter','135.267(a)','500','h'],['Flight time in two consecutive quarters','135.267(a)','800','h'],['Flight time in a calendar year','135.267(a)','1,400','h'],['Rest periods of 24 consecutive hours per quarter','135.267(f)','13',''],['Extended rest after a beyond-control exceedance (≤ 30 / 30 to 60 / > 60 min over)','135.267(e)','11 / 12 / 16','h'],['Flight attendant scheduled duty period','135.273','14','h'],['Flight attendant rest after a duty period of 14 h or less','135.273','9','h']],
 co:[{t:'Duty period',v:14,u:'h',a:'Block release'},{t:'Flight time in 7 days',v:34,u:'h',a:'Block release'},{t:'Report before departure',v:45,u:'min',a:'Warn dispatch'}],fatigue:true,sic:'By aircraft type and seats (135.99)'};
