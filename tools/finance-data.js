/* finance sample data · Example Air Charter · now Fri Nov 6 2026 08:00 UTC
   Booking ids, clients, aircraft, owners and the HPN → MIA / SFO → LAS prices come from Requests, Schedule, Crew and Fleet.
   Earlier October bookings, amounts, payouts and expenses are samples (flagged to the client). */
var NOW_ISO='2026-11-06T08:00:00Z';
var FEE={start:'Sep 1, 2026',now:1,steps:'1% of trip value today, then 0.5% from Jan 1, 2027, then 1% from Jan 1, 2028'};
var SEG=5.30;
/* st: flown | up (booked, not flown) | cx (cancelled)
   pay.st: captured | auth | wire_rcv | wire_due | refunded_part */
var TR=[
 {ref:'ORB-24031',cl:'Voss Family Office',ch:'Direct',rt:'VNY → ASE',tail:'N110B',dep:'2026-10-09T16:00:00Z',h:1.9,pax:5,legs:1,sub:24860,st:'flown',pay:{m:'Card',card:'Amex •••• 1009',at:'2026-10-06',st:'captured'},inv:'INV-31788',po:'PO-5501'},
 {ref:'ORB-24036',cl:'Hartwell Capital',ch:'Direct',rt:'DAL → TEB',tail:'N92VT',dep:'2026-10-11T13:30:00Z',h:3.4,pax:4,legs:1,sub:38420,st:'flown',pay:{m:'Wire',at:'2026-10-07',st:'wire_rcv',ref:'Fed ref 20261007-118'},inv:'INV-31791',po:'PO-5502'},
 {ref:'ORB-24040',cl:'Mercer Studios',ch:'ORBY app',rt:'LAX → TEB',tail:'N50OR',dep:'2026-10-13T17:00:00Z',h:4.9,pax:8,legs:1,sub:71940,st:'flown',pay:{m:'Wire',at:'2026-10-08',st:'wire_rcv',ref:'Fed ref 20261008-441'},inv:'INV-31795',po:'PO-5502'},
 {ref:'ORB-24043',cl:'Skyline Brokers',ch:'Broker',rt:'OPF → HPN',tail:'N555EX',dep:'2026-10-15T15:00:00Z',h:2.7,pax:6,legs:1,sub:29750,st:'flown',pay:{m:'Card',card:'Visa •••• 5521',at:'2026-10-12',st:'captured'},inv:'INV-31798',po:'PO-5503'},
 {ref:'ORB-24047',cl:'Tallis Holdings',ch:'Direct',rt:'TEB → PBI',tail:'N10QR',dep:'2026-10-17T14:00:00Z',h:2.6,pax:9,legs:1,sub:52380,st:'flown',pay:{m:'Wire',at:'2026-10-13',st:'wire_rcv',ref:'Fed ref 20261013-207'},inv:'INV-31802',po:'PO-5504'},
 {ref:'ORB-24051',cl:'Ethan Caldwell',ch:'ORBY app',rt:'TEB → VNY',tail:'N50OR',dep:'2026-10-19T15:00:00Z',h:5.6,pax:6,legs:1,sub:80710,st:'flown',pay:{m:'Wire',at:'2026-10-14',st:'wire_rcv',ref:'Fed ref 20261014-962'},inv:'INV-31806',po:'PO-5504'},
 {ref:'ORB-24054',cl:'Harbor Point Partners',ch:'Direct',rt:'VNY → SFO',tail:'N415LJ',dep:'2026-10-22T18:00:00Z',h:1.2,pax:3,legs:1,sub:11640,st:'flown',pay:{m:'Card',card:'Visa •••• 7710',at:'2026-10-19',st:'captured'},inv:'INV-31811',po:'PO-5505'},
 {ref:'ORB-24057',cl:'Calder Aviation Partners',ch:'Direct',rt:'OPF → TEB',tail:'N10QR',dep:'2026-10-24T13:00:00Z',h:2.8,pax:7,legs:1,sub:55920,st:'flown',pay:{m:'Wire',at:'2026-10-20',st:'wire_rcv',ref:'Fed ref 20261020-033'},inv:'INV-31814',po:'PO-5505'},
 {ref:'ORB-24060',cl:'Maren Strand',ch:'ORBY app',rt:'BED → ACK',tail:'N555EX',dep:'2026-10-26T14:30:00Z',h:0.9,pax:4,legs:1,sub:14380,st:'flown',pay:{m:'Card',card:'Mastercard •••• 0418',at:'2026-10-23',st:'captured'},inv:'INV-31818',po:'PO-5506'},
 {ref:'ORB-24062',cl:'Ridgeline Ventures',ch:'Direct',rt:'VNY → SJC',tail:'N110B',dep:'2026-10-28T16:00:00Z',h:1.3,pax:4,legs:1,sub:15260,st:'flown',pay:{m:'Card',card:'Amex •••• 3004',at:'2026-10-25',st:'captured'},inv:'INV-31822',po:'PO-5506'},
 {ref:'ORB-24064',cl:'Alder Finch Family Office',ch:'Direct',rt:'TEB → PBI',tail:'N50OR',dep:'2026-10-30T14:00:00Z',h:2.7,pax:6,legs:1,sub:49870,st:'flown',pay:{m:'Wire',at:'2026-10-26',st:'wire_rcv',ref:'Fed ref 20261026-580'},inv:'INV-31825',po:'PO-5508'},
 {ref:'ORB-24078',cl:'Harbor Point Partners',ch:'Direct',rt:'TEB → BOS',tail:'N50HV',dep:'2026-11-01T13:00:00Z',h:1.1,pax:4,legs:1,sub:13220,st:'flown',pay:{m:'Card',card:'Visa •••• 7710',at:'2026-10-29',st:'captured'},inv:'INV-31829',po:null},
 {ref:'ORB-24087',cl:'Skyline Brokers',ch:'Broker',rt:'OPF → HPN',tail:'N10QR',dep:'2026-11-03T14:00:00Z',h:2.6,pax:8,legs:1,sub:46980,st:'flown',pay:{m:'Wire',at:'2026-10-30',st:'wire_rcv',ref:'Fed ref 20261030-716'},inv:'INV-31833',po:null},
 {ref:'ORB-24091',cl:'Voss Family Office',ch:'Direct',rt:'TEB → PBI',tail:'N50OR',dep:'2026-11-03T15:30:00Z',h:2.7,pax:5,legs:1,sub:48640,st:'flown',pay:{m:'Card',card:'Amex •••• 1009',at:'2026-10-31',st:'captured'},inv:'INV-31834',po:null,ver:2},
 {ref:'ORB-24065',cl:'Mercer Studios',ch:'ORBY app',rt:'SFO → VNY',tail:'N88TL',dep:'2026-11-04T22:30:00Z',h:1.4,pax:5,legs:1,sub:18940,st:'flown',pay:{m:'Card',card:'Visa •••• 6610',at:'2026-11-01',st:'captured'},inv:'INV-31836',po:null},
 /* cancelled: Standard v3, 10 days out, ≥ 7 days tier · 10% */
 {ref:'ORB-24071',cl:'Hartwell Capital',ch:'Direct',rt:'DAL → ASE',tail:'N92VT',dep:'2026-11-12T15:00:00Z',h:2.1,pax:4,legs:1,sub:31400,st:'cx',pay:{m:'Wire',at:'2026-10-30',st:'refunded_part',ref:'Fed ref 20261030-204'},inv:'INV-31831',po:null,cx:{at:'2026-11-02T16:20:00Z',by:'client',tier:'≥ 7 days',pct:10,why:'Client’s board meeting moved; trip no longer needed',cn:'CN-4102'}},
 /* booked, flying today or later (Schedule / Requests) */
 {ref:'ORB-24123',cl:'Tallis Holdings',ch:'Direct',rt:'OPF → TEB → OPF',tail:'N555EX',dep:'2026-11-06T08:15:00Z',h:5.5,pax:6,legs:2,sub:41860,st:'up',pay:{m:'Card',card:'Visa •••• 2290',at:'2026-11-03',st:'captured'},inv:'INV-31844',po:null},
 {ref:'ORB-24118',cl:'Harbor Point Partners',ch:'Direct',rt:'TEB → VNY',tail:'N50HV',dep:'2026-11-06T08:30:00Z',h:5.8,pax:5,legs:1,sub:47310,st:'up',pay:{m:'Wire',at:'2026-11-02',st:'wire_rcv',ref:'Fed ref 20261102-318'},inv:'INV-31839',po:null},
 {ref:'ORB-24110',cl:'Calder Aviation Partners',ch:'Direct',rt:'OPF → TEB',tail:'N10QR',dep:'2026-11-06T11:15:00Z',h:2.75,pax:6,legs:1,sub:44590,st:'up',pay:{m:'Card',card:'Amex •••• 8830',at:'2026-11-03',st:'captured'},inv:'INV-31838',po:null},
 {ref:'ORB-24116',cl:'Mercer Studios',ch:'ORBY app',rt:'LAX → SFO',tail:'N88TL',dep:'2026-11-06T14:40:00Z',h:1.25,pax:4,legs:1,sub:12480,st:'up',pay:{m:'Card',card:'Visa •••• 6610',at:'2026-11-03',st:'captured'},inv:'INV-31840',po:null},
 {ref:'ORB-24104',cl:'Alder Finch Family Office',ch:'Direct',rt:'TEB → MIA → TEB',tail:'N50OR',dep:'2026-11-06T17:20:00Z',h:5.9,pax:6,legs:2,sub:86420,st:'up',pay:{m:'Wire',at:'2026-11-03',st:'wire_rcv',ref:'Fed ref 20261103-552'},inv:'INV-31837',po:null},
 {ref:'ORB-24122',cl:'Ridgeline Ventures',ch:'Direct',rt:'VNY → LAS',tail:'N110B',dep:'2026-11-06T20:10:00Z',h:0.8,pax:3,legs:1,sub:9870,st:'up',pay:{m:'Card',card:'Amex •••• 3004',at:'2026-11-03',st:'captured'},inv:'INV-31845',po:null},
 {ref:'ORB-24105',cl:'Danish Qureshi',ch:'Direct',rt:'HPN → MIA',tail:'N88TL',dep:'2026-11-10T15:00:00Z',h:2.8,pax:4,legs:1,sub:32511.20,seg:21.20,st:'up',pay:{m:'Wire',due:'2026-11-09',st:'wire_due'},inv:'INV-31842',po:null},
 {ref:'ORB-24112',cl:'Rafael Ortiz',ch:'ORBY app',rt:'SFO → LAS',tail:'N415LJ',dep:'2026-11-10T00:30:00Z',h:1.4,pax:3,legs:1,sub:12813.20,seg:15.90,st:'up',pay:{m:'Card',card:'Card •••• 4242',at:'2026-11-05',st:'captured'},inv:'INV-31846',po:null}
];
/* payouts already claimed and paid (runs Mon and Thu) */
var PO=[
 {id:'PO-5501',at:'2026-10-12',paid:'2026-10-12'},{id:'PO-5502',at:'2026-10-15',paid:'2026-10-15'},
 {id:'PO-5503',at:'2026-10-19',paid:'2026-10-19'},{id:'PO-5504',at:'2026-10-22',paid:'2026-10-22'},
 {id:'PO-5505',at:'2026-10-26',paid:'2026-10-26'},{id:'PO-5506',at:'2026-10-29',paid:'2026-10-29'},
 {id:'PO-5508',at:'2026-11-05',paid:'2026-11-05'}];
var PRIOR30=356000;
/* incidental already sent on ORB-24091 (shows on its invoice as version 2) */
var INC=[
 {id:'IN-1038',ref:'ORB-24060',type:'Hangar',what:'Hangar at ACK · overnight',airport:'ACK',vendor:'ACK Jet Center',amt:480,fet:36,msg:'The aircraft was hangared overnight at ACK because of forecast freezing rain.',sent:'2026-10-26T20:10:00Z',st:'charged',done:'2026-10-28',po:'PO-5506'},
 {id:'IN-1041',ref:'ORB-24065',type:'Crew waiting time',what:'Crew waiting time at SFO · 2 h',airport:'SFO',vendor:'Example Air Charter',amt:650,fet:48.75,msg:'The passengers arrived 2 hours after the booked departure, so the crew waited at SFO.',sent:'2026-11-05T10:20:00Z',st:'questioned',q:{at:'2026-11-05T18:05:00Z',text:'Our assistant told your team about the new time the day before.'}},
 {id:'IN-1042',ref:'ORB-24091',type:'De-icing',what:'De-icing at TEB',airport:'TEB',vendor:'Signature TEB',amt:1850,fet:138.75,msg:'De-icing was needed before departure at TEB: Type I and Type IV fluid.',sent:'2026-11-05T16:40:00Z',st:'review'}];
var INCSET={win:48,dmg:7,cap:2500,open:30,auto:true,signed:'2026-10-02',fet:{'De-icing':true,'Additional catering':true,'Landing, handling or FBO fees':true,'Hangar':true,'Ground transport change':false,'Crew hotel (separately stated)':false,'Crew waiting time':true,'Other':false}};
/* owners (Fleet) and October statements */
var OWN=[
 {id:'ow-eah',name:'Example Aircraft Holdings LLC',contact:'Lena Ortiz',email:'lena@exampleholdings.example',tails:['N555EX'],fee:10},
 {id:'ow-cal',name:'Calder Aviation Partners',contact:'Martin Calder',email:'martin@calderaviation.example',tails:['N10QR'],fee:10},
 {id:'ow-afo',name:'Alder Finch Family Office',contact:'Nora Alder',email:'nora@alderfinch.example',tails:['N50OR'],fee:10},
 {id:'ow-rv',name:'Ridgeline Ventures',contact:'Sam Okoye',email:'sam@ridgeline.example',tails:['N415LJ'],fee:8}];
var OWN_H91={'2026-10':{N555EX:4.1,N10QR:0,N50OR:9.6,N415LJ:2.2},'2026-11':{N555EX:6.2,N10QR:0,N50OR:11.4,N415LJ:3.1}};
var OS=[
 {id:'OS-1031',owner:'ow-eah',per:'2026-10',st:'issued',at:'2026-11-02',exp:9840},
 {id:'OS-1032',owner:'ow-cal',per:'2026-10',st:'issued',at:'2026-11-02',exp:21300},
 {id:'OS-1033',owner:'ow-afo',per:'2026-10',st:'issued',at:'2026-11-02',exp:34650},
 {id:'OS-1034',owner:'ow-rv',per:'2026-10',st:'issued',at:'2026-11-02',exp:3120}];
/* crew expenses (Crew App) */
var EXP=[
 {id:'EX-881',by:'Tomas Reyes',tail:'N50OR',trip:'ORB-24091',cat:'Crew Meals',note:'Crew lunch at PBI, 2 pilots',amt:64.80,owner:false,st:'wait',at:'2026-11-04'},
 {id:'EX-882',by:'Daniel Okafor',tail:'N10QR',trip:'ORB-24087',cat:'Ground Transportation',note:'Hotel to HPN FBO',amt:48.25,owner:false,st:'wait',at:'2026-11-04',pol:true},
 {id:'EX-879',by:'Noah Bennett',tail:'N50OR',trip:'ORB-24091',cat:'Catering',note:'Passenger catering top-up, owner request',amt:412.00,owner:true,st:'ok',at:'2026-11-03'},
 {id:'EX-876',by:'James Whitaker',tail:'N88TL',trip:'ORB-24065',cat:'Hotel',note:'VNY overnight, 1 night',amt:219.00,owner:false,st:'ok',at:'2026-11-05'},
 {id:'EX-874',by:'Sofia Lindqvist',tail:'N88TL',trip:'ORB-24065',cat:'Ground Transportation',note:'Home to SFO FBO',amt:36.40,owner:false,st:'ok',at:'2026-11-04',pol:true},
 {id:'EX-870',by:'Marcus Hale',tail:'N555EX',trip:'',cat:'Aircraft Parking',note:'Ramp fee ACK, overnight',amt:150.00,owner:true,st:'ok',at:'2026-10-27'},
 {id:'EX-866',by:'Owen Pryce',tail:'',trip:'',cat:'Other',note:'Personal headset repair',amt:180.00,owner:false,st:'rej',at:'2026-10-25',why:'Personal equipment isn’t reimbursable under the expense policy'}];
var DISP=[];
