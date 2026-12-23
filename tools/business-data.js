/* business sample data · Clients and Pricing · Example Air Charter · now Fri Nov 6 2026 08:00 UTC
   Clients, bookings and aircraft come from Requests, Finance (TR) and Fleet (FL). Contact details, travelers,
   organizations, credits, pricing profiles, seasons, event fees and policy versions are samples (flagged to the client). */
var BZ=(function(){
var CL=[
 {id:'c1',name:'Voss Family Office',type:'Client organization',src:'Direct',email:'travel@vossfamily.example',phone:'+1 310 555 0142',home:'VNY',pref:'Global 6000 or larger · light catering, still water · dog travels in cabin',org:'o4',travelers:[{n:'Adrian Voss',dob:'1968-03-14',nat:'US',pp:'•••• 4417',exp:'2031-05-02'},{n:'Elena Voss',dob:'1971-09-02',nat:'US',pp:'•••• 9203',exp:'2029-11-18'},{n:'Theo Voss',dob:'2004-06-21',nat:'US',pp:'•••• 1176',exp:'2027-02-09'}],pets:[{t:'Dog · Labrador',w:62,unconf:false}],note:'Adrian prefers a 09:00 local departure. Wire for trips over $50K.',quote:{rt:'LAX → ASE → LAX',d:'2026-12-27',amt:62530.26,sent:'2026-11-05'}},
 {id:'c2',name:'Hartwell Capital',type:'Client organization',src:'Direct',email:'aviation@hartwellcap.example',phone:'+1 214 555 0188',home:'DAL',pref:'Challenger 604 · Wi-Fi required · hot breakfast on morning legs',org:'o2',travelers:[{n:'Priya Hartwell',dob:'1975-01-30',nat:'US',pp:'•••• 3381',exp:'2030-08-14'},{n:'Marcus Lee',dob:'1982-12-05',nat:'US',pp:'•••• 7702',exp:'2028-04-27'}],pets:[],note:'Approver is Priya Hartwell (CFO) for anything above the limit.',req:{rt:'DAL → SJD → DAL',d:'2026-11-19',amt:48530.80,at:'2026-11-05'}},
 {id:'c3',name:'Mercer Studios',type:'Client organization',src:'ORBY app',email:'production@mercerstudios.example',phone:'+1 323 555 0119',home:'VNY',pref:'Falcon 2000 for short hops · equipment cases need the full baggage hold',org:'o5',travelers:[{n:'Dana Mercer',dob:'1979-07-11',nat:'US',pp:'•••• 5530',exp:'2032-01-15'}],pets:[],note:''},
 {id:'c4',name:'Skyline Brokers',type:'Broker',src:'Broker',email:'charters@skylinebrokers.example',phone:'+1 305 555 0167',home:'OPF',pref:'Wholesale rates · quotes to Jordan Pike',org:'o1',travelers:[],pets:[],note:'Jordan Pike is the desk contact. Net 7 on wire.',quote:{rt:'OPF → TEB',d:'2026-11-13',amt:53753.14,sent:'2026-11-04'}},
 {id:'c5',name:'Tallis Holdings',type:'Client organization',src:'Direct',email:'ops@tallisholdings.example',phone:'+1 212 555 0131',home:'TEB',pref:'Gulfstream G550 · return same day when possible',org:'o3',travelers:[{n:'Graham Tallis',dob:'1964-10-19',nat:'GB',pp:'•••• 8890',exp:'2030-03-03'},{n:'Ines Duarte',dob:'1988-02-08',nat:'PT',pp:'•••• 2214',exp:'2027-01-12'}],pets:[],note:''},
 {id:'c6',name:'Ethan Caldwell',type:'ORBY member · Gold',src:'ORBY app',email:'ethan.caldwell@mail.example',phone:'+1 917 555 0175',home:'TEB',pref:'Global 6000 · 09:00 EST departures · sparkling water',org:null,travelers:[{n:'Ethan Caldwell',dob:'1986-04-25',nat:'US',pp:'•••• 6631',exp:'2033-09-30'}],pets:[],note:'',req:{rt:'TEB → VNY',d:'2026-11-11',amt:94460.23,at:'2026-11-06'}},
 {id:'c7',name:'Harbor Point Partners',type:'Client organization',src:'Direct',email:'travel@harborpoint.example',phone:'+1 617 555 0150',home:'TEB',pref:'Falcon 50 · ground transport booked by us',org:null,travelers:[{n:'Owen Brooks',dob:'1977-08-16',nat:'US',pp:'•••• 4052',exp:'2029-06-21'}],pets:[],note:''},
 {id:'c8',name:'Calder Aviation Partners',type:'Owner and client',src:'Direct',email:'martin@calderaviation.example',phone:'+1 305 555 0109',home:'OPF',pref:'Flies their own G550 (N10QR) as charter when it is free',org:'o6',travelers:[{n:'Martin Calder',dob:'1970-11-03',nat:'US',pp:'•••• 1189',exp:'2030-12-01'}],pets:[],note:'Owner of N10QR. Owner trips are Part 91 and never go through Clients.'},
 {id:'c9',name:'Maren Strand',type:'ORBY member · Silver',src:'ORBY app',email:'maren.strand@mail.example',phone:'+1 617 555 0193',home:'BED',pref:'Phenom 300 or Learjet 75 · travels with a cat',org:null,travelers:[{n:'Maren Strand',dob:'1990-05-17',nat:'NO',pp:'•••• 7745',exp:'2028-10-10'}],pets:[{t:'Cat',w:null,unconf:true}],note:'',req:{rt:'BED → DCA',d:'2026-11-10',amt:12863.87,at:'2026-11-05'}},
 {id:'c10',name:'Ridgeline Ventures',type:'Owner and client',src:'Direct',email:'sam@ridgeline.example',phone:'+1 415 555 0126',home:'SFO',pref:'Owner of N415LJ · Learjet 75 or Challenger 350',org:null,travelers:[{n:'Sam Okoye',dob:'1983-03-29',nat:'US',pp:'•••• 3006',exp:'2031-07-07'}],pets:[],note:''},
 {id:'c11',name:'Alder Finch Family Office',type:'Owner and client',src:'Direct',email:'nora@alderfinch.example',phone:'+1 201 555 0177',home:'TEB',pref:'Owner of N50OR · Global 6000 · nut-free catering',org:null,travelers:[{n:'Nora Alder',dob:'1966-02-12',nat:'US',pp:'•••• 5521',exp:'2029-09-09'},{n:'James Finch',dob:'1963-08-30',nat:'US',pp:'•••• 8834',exp:'2030-02-28'}],pets:[],note:''},
 {id:'c12',name:'Danish Qureshi',type:'Direct client',src:'Direct',email:'danish.qureshi@mail.example',phone:'+1 914 555 0161',home:'HPN',pref:'Falcon 50 · vegetarian catering',org:null,travelers:[{n:'Danish Qureshi',dob:'1981-12-14',nat:'US',pp:'•••• 2290',exp:'2032-06-30'}],pets:[],note:'Pays by wire. Invoice INV-31842 is due before the hold releases.'},
 {id:'c13',name:'Rafael Ortiz',type:'ORBY member · Gold',src:'ORBY app',email:'rafael.ortiz@mail.example',phone:'+1 415 555 0104',home:'SFO',pref:'Falcon 2000',org:null,travelers:[{n:'Rafael Ortiz',dob:'1992-01-09',nat:'US',pp:'•••• 4470',exp:'2034-03-15'}],pets:[],note:''},
 {id:'c14',name:'Kerr Aviation',type:'Broker',src:'Broker',email:'desk@kerraviation.example',phone:'+44 20 5550 0123',home:'',pref:'',org:'o7',travelers:[],pets:[],note:'New broker. Wants wholesale rates for the Falcon 50s.'},
 {id:'c15',name:'Lucia Fernández',type:'Direct client',src:'Direct',email:'lucia.fernandez@mail.example',phone:'+1 786 555 0128',home:'MIA',pref:'',org:null,travelers:[],pets:[],note:'Asked about Art Basel week from a referral.'}
];
/* bookings not in Finance yet (requests that became bookings) */
var XB=[{ref:'ORB-24105',cl:'Danish Qureshi',rt:'HPN → MIA',tail:'N555EX',dep:'2026-11-10T15:00:00Z',sub:32480,st:'up',ch:'Direct'},
 {ref:'ORB-24112',cl:'Rafael Ortiz',rt:'SFO → LAS',tail:'N88TL',dep:'2026-11-10T00:30:00Z',sub:12790,st:'up',ch:'ORBY app'}];
var ORG=[
 {id:'o1',name:'Skyline Brokers',contact:'Jordan Pike',bill:'ap@skylinebrokers.example',status:'Broker account',kyc:'Verified',limit:null,who:'',confirm:false,self:false,credits:[]},
 {id:'o2',name:'Hartwell Capital',contact:'Priya Hartwell',bill:'ap@hartwellcap.example',status:'Approved',kyc:'Verified',limit:40000,who:'Priya Hartwell',confirm:true,self:true,credits:[{amt:1500,why:'Goodwill',note:'45-minute late departure on ORB-24036',at:'2026-10-12'}]},
 {id:'o3',name:'Tallis Holdings',contact:'Ines Duarte',bill:'accounts@tallisholdings.example',status:'Approved',kyc:'Verified',limit:60000,who:'Graham Tallis',confirm:false,self:true,credits:[]},
 {id:'o4',name:'Voss Family Office',contact:'Elena Voss',bill:'office@vossfamily.example',status:'Pending review',kyc:'Pending · documents requested',limit:null,who:'',confirm:false,self:false,credits:[]},
 {id:'o5',name:'Mercer Studios',contact:'Dana Mercer',bill:'ap@mercerstudios.example',status:'Approved',kyc:'Verified',limit:100000,who:'Dana Mercer',confirm:true,self:true,credits:[]},
 {id:'o6',name:'Calder Aviation Partners',contact:'Martin Calder',bill:'martin@calderaviation.example',status:'Approved',kyc:'Verified',limit:null,who:'',confirm:false,self:true,credits:[]},
 {id:'o7',name:'Kerr Aviation',contact:'Fiona Kerr',bill:'accounts@kerraviation.example',status:'Pending review',kyc:'Not started',limit:null,who:'',confirm:false,self:false,credits:[]}
];
/* requests in the last 90 days, by channel (from Requests, plus earlier requests that became bookings) */
var REQ90={'ORBY app':{n:9,booked:6},Direct:{n:12,booked:9},Broker:{n:4,booked:2}};

/* pricing */
var CAT={'Falcon 50':'Super-midsize jet','Falcon 2000':'Super-midsize jet','Challenger 350':'Super-midsize jet','Gulfstream G550':'Heavy jet','Global 6000':'Heavy jet','Challenger 604':'Heavy jet','Learjet 75 Liberty':'Midsize jet','Citation CJ3+':'Light jet','Phenom 300':'Light jet'};
var RULE_DEF=function(a){var heavy=CAT[a.model]==='Heavy jet',light=CAT[a.model]==='Light jet';
  return {rate:a.rate,pos:a.pos,minh:heavy?2:1,taxi:0.2,daymin:heavy?3:2,night:heavy?2000:1500,crew:heavy?750:500,land:heavy?450:350,hand:heavy?550:400,intl:heavy?2500:0,wait:light?350:0,fuel:0,deice:0,instant:!!a.instant,limit:heavy?null:(light?12000:25000)};};
var PROF=[
 {id:'p1',name:'Falcon 50 holiday peak',ac:'N555EX',type:'Retail',trips:'Charter only',to:'all',cos:[],pax:5900,pos:4600,when:'between',from:'2026-12-18',until:'2027-01-04',yearly:true,mkt:true,avi:false,active:true},
 {id:'p2',name:'Skyline wholesale · Falcon 50',ac:'N555EX',type:'Wholesale',trips:'All trips',to:'selected',cos:['Skyline Brokers'],pax:4700,pos:3700,when:'always',mkt:false,avi:true,active:true},
 {id:'p3',name:'G550 last-minute',ac:'N10QR',type:'Retail',trips:'Charter only',to:'all',cos:[],pax:13200,pos:9900,when:'within',hrs:24,mkt:true,avi:false,active:true},
 {id:'p4',name:'Global 6000 broker rate',ac:'N50OR',type:'Wholesale',trips:'All trips',to:'all',cos:[],pax:12600,pos:9500,when:'always',mkt:false,avi:true,active:true},
 {id:'p5',name:'Challenger 350 empty legs',ac:'N110B',type:'Retail',trips:'Empty legs only',to:'all',cos:[],pax:4200,pos:5800,when:'always',mkt:true,avi:true,active:true},
 {id:'p6',name:'Hartwell corporate rate',ac:'N92VT',type:'Retail',trips:'Charter only',to:'selected',cos:['Hartwell Capital'],pax:6200,pos:5000,when:'always',mkt:false,avi:false,active:true},
 {id:'p7',name:'Falcon 2000 Art Basel week',ac:'N88TL',type:'Retail',trips:'Charter only',to:'all',cos:[],pax:7900,pos:5200,when:'between',from:'2026-12-02',until:'2026-12-08',yearly:false,mkt:true,avi:true,active:false}
];
var COS=['Skyline Brokers','Hartwell Capital','Voss Family Office','Tallis Holdings','Kerr Aviation','Mercer Studios'];
var SEASONS=[
 {id:'s1',name:'Thanksgiving week',from:'2026-11-24',until:'2026-11-30',mult:1.08,ac:'all'},
 {id:'s2',name:'Holiday peak',from:'2026-12-18',until:'2027-01-04',mult:1.15,ac:'all'},
 {id:'s3',name:'Aspen ski weeks',from:'2027-02-13',until:'2027-02-21',mult:1.10,ac:'N110B'}
];
var EVENTS=[
 {id:'e1',name:'Art Basel Miami Beach',from:'2026-12-02',until:'2026-12-08',apt:['OPF','MIA','FLL'],fee:2500,el:false},
 {id:'e2',name:'Super Bowl LXI',from:'2027-02-11',until:'2027-02-15',apt:['LAX','VNY','SMO'],fee:3000,el:false},
 {id:'e3',name:'Kentucky Derby',from:'2027-04-29',until:'2027-05-03',apt:['SDF','LOU'],fee:2000,el:true}
];
var POLICY=[
 {v:1,at:'2025-06-02',by:'Morgan Ellery',credit:false,tiers:[{lb:14,u:'d',pct:0},{lb:72,u:'h',pct:50},{lb:0,u:'h',pct:100}],acc:212},
 {v:2,at:'2026-01-15',by:'Morgan Ellery',credit:true,tiers:[{lb:7,u:'d',pct:10},{lb:72,u:'h',pct:50},{lb:24,u:'h',pct:75},{lb:0,u:'h',pct:100}],acc:318},
 {v:3,at:'2026-06-01',by:'Morgan Ellery',credit:true,tiers:[{lb:7,u:'d',pct:10},{lb:72,u:'h',pct:50},{lb:0,u:'h',pct:100}],acc:41}
];
var SUB=[['Turboprop','King Air 350, Pilatus PC-12',150],['Light jet','Citation CJ3, Phenom 300',200],['Midsize jet','Learjet 60, Hawker 800XP, Citation XLS',250],['Super-midsize jet','Challenger 350, Citation X, Falcon 2000',400],['Heavy jet','Falcon 900, Gulfstream G450, Global 6000',550]];
var EXAMPLES=[
 {n:'Boutique',f:[1,1,0,0,0],fl:80,avg:12000},{n:'Regional',f:[0,2,2,0,0],fl:160,avg:18000},{n:'Growing',f:[0,1,2,2,1],fl:220,avg:25000},
 {n:'Established',f:[0,0,2,4,4],fl:300,avg:30000},{n:'Large',f:[0,3,4,4,4],fl:450,avg:35000}];
/* session overlay */
var KEY='orby-biz',S={cl:{},clNew:[],clDel:{},org:{},credits:{},notes:{},prof:{},profNew:[],profDel:{},rules:{},seasons:null,events:null,policy:null};
try{var raw=sessionStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
var save=function(){try{sessionStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
return {CL:CL,XB:XB,ORG:ORG,REQ90:REQ90,CAT:CAT,RULE_DEF:RULE_DEF,PROF:PROF,COS:COS,SEASONS:SEASONS,EVENTS:EVENTS,POLICY:POLICY,SUB:SUB,EXAMPLES:EXAMPLES,S:S,save:save};
})();
