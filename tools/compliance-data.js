/* ---------- compliance sample data: Overview is the source of truth for flights and crew (Fri, Nov 6, 2026 · 08:00 UTC) ---------- */
var ME={name:'Morgan Ellery',role:'Operations'};
/* release queue: accepted and confirmed Part 135 legs, today and tomorrow */
var Q=[
 {id:'orb-24123',ref:'ORB-24123',from:'OPF',to:'TEB',dep:'2026-11-06T08:15:00Z',arr:'2026-11-06T11:00:00Z',tz:['EST','EST'],off:[-5,-5],reg:'N555EX',model:'Falcon 50',client:'Tallis Holdings',pic:null,sic:null,
  crewWhy:'No Falcon 50 crew is free for the 08:15 UTC departure',loc:'IFR flight plan · ADS-B position',
  log:[['06:02','Blocked · crew not assigned','System']]},
 {id:'orb-24118',ref:'ORB-24118',from:'TEB',to:'VNY',dep:'2026-11-06T08:30:00Z',arr:'2026-11-06T14:20:00Z',tz:['EST','PST'],off:[-5,-8],reg:'N50HV',model:'Falcon 50',client:'Harbor Point Partners',pic:'hale',sic:'vasquez',status:'Boarding',
  frat:{by:'hale',at:'07:31',items:[[10,'2D']]},loc:'IFR flight plan · ADS-B position',
  rel:{by:'Peter Lindgren, Chief Pilot',at:'07:49',acc:'07:52'},
  log:[['07:31','FRAT entered by Marcus Hale · 4, low','Crew app'],['07:49','Released by Peter Lindgren, Chief Pilot','Ops'],['07:52','Accepted by Marcus Hale (PIC)','Crew app']]},
 {id:'orb-24110',ref:'ORB-24110',from:'OPF',to:'TEB',dep:'2026-11-06T11:15:00Z',arr:'2026-11-06T14:00:00Z',tz:['EST','EST'],off:[-5,-5],reg:'N10QR',model:'Gulfstream G550',client:'Calder Aviation Partners',pic:'okafor',sic:'carver',
  duty:{okafor:'Daniel Okafor reaches 14.4 h at release 14:25 UTC, over the company duty limit (GOM 14 h). 135.267 is within limits.'},
  frat:{by:'okafor',at:'07:10',items:[[3,'2D'],[4,'3D']]},loc:'IFR flight plan · ADS-B position',
  log:[['07:10','FRAT entered by Daniel Okafor · 10, low','Crew app'],['07:12','Held · company duty policy (GOM 14 h)','System']]},
 {id:'orb-24123-2',ref:'ORB-24123-2',from:'TEB',to:'OPF',dep:'2026-11-06T13:30:00Z',arr:'2026-11-06T16:15:00Z',tz:['EST','EST'],off:[-5,-5],reg:'N555EX',model:'Falcon 50',client:'Tallis Holdings',pic:null,sic:null,note:'Added leg',
  crewWhy:'Crew not assigned on the added leg',loc:'IFR flight plan · ADS-B position',
  log:[['06:40','Leg added to ORB-24123','Ops'],['06:40','Blocked · crew not assigned','System']]},
 {id:'orb-24116',ref:'ORB-24116',from:'LAX',to:'SFO',dep:'2026-11-06T14:40:00Z',arr:'2026-11-06T15:55:00Z',tz:['PST','PST'],off:[-8,-8],reg:'N88TL',model:'Falcon 2000',client:'Mercer Studios',pic:'whitaker',sic:'lindqvist',
  loc:'IFR flight plan · ADS-B position',
  log:[['05:58','Blocked · crew qualifications (Sofia Lindqvist not vetted)','System']]},
 {id:'orb-24104',ref:'ORB-24104',from:'TEB',to:'MIA',dep:'2026-11-06T17:20:00Z',arr:'2026-11-06T20:15:00Z',tz:['EST','EST'],off:[-5,-5],reg:'N50OR',model:'Global 6000',client:'Alder Finch Family Office',pic:'hale',sic:'vasquez',
  duty:{hale:'Marcus Hale would reach 16.0 h at release 20:40 UTC, over the company duty limit (GOM 14 h). 135.267 is within limits.',vasquez:'Elena Vasquez would reach 16.0 h at release 20:40 UTC, over the company duty limit (GOM 14 h).'},
  frat:{by:'hale',at:'07:35',items:[[3,'2D'],[4,'3D'],[10,'2D']]},loc:'IFR flight plan · ADS-B position',
  log:[['07:35','FRAT entered by Marcus Hale · 14, medium','Crew app'],['07:36','Held · company duty policy (GOM 14 h)','System']]},
 {id:'orb-24122',ref:'ORB-24122',from:'VNY',to:'LAS',dep:'2026-11-06T20:10:00Z',arr:'2026-11-06T21:00:00Z',tz:['PST','PST'],off:[-8,-8],reg:'N110B',model:'Challenger 350',client:'Ridgeline Ventures',pic:null,sic:'brooks',
  crewWhy:'PIC not assigned. Two-pilot crew under the OpSpecs',loc:'IFR flight plan · ADS-B position',
  log:[['06:15','Blocked · PIC not assigned','System']]},
 {id:'orb-24104-2',ref:'ORB-24104-2',from:'MIA',to:'TEB',dep:'2026-11-07T15:00:00Z',arr:'2026-11-07T17:50:00Z',tz:['EST','EST'],off:[-5,-5],reg:'N50OR',model:'Global 6000',client:'Alder Finch Family Office',pic:'hale',sic:'vasquez',note:'Return leg',
  loc:'IFR flight plan · ADS-B position',log:[]}
];
/* FRAT: parameters version 5 (Example Air) */
var FRAT={ver:5,since:'Thu, Oct 1, 2026',med:12,high:20,
 items:{3:'Flight conducted beyond 12 hours of duty time',4:'Fourth or subsequent leg during the duty period',10:'Filed destination alternate more than 1 hour away'},
 versions:[{v:5,st:'Active',eff:'Thu, Oct 1, 2026',by:'Peter Lindgren, Chief Pilot',appr:'Director of Safety',why:'Score bands set to medium 12, high 20'},{v:4,st:'Replaced',eff:'Mon, Jun 1, 2026',by:'Peter Lindgren, Chief Pilot',appr:'Director of Safety',why:'Added the alternate-distance item'}]};
/* colour of each likelihood (5..1) x severity (A..E) cell */
var ZONE={5:['red','red','red','yellow','yellow'],4:['red','red','yellow','green','green'],3:['yellow','yellow','green','green','green'],2:['yellow','green','green','blue','blue'],1:['green','green','blue','blue','blue']};
var ZNAME={red:'Not acceptable without approval',yellow:'Acceptable with mitigation',green:'Acceptable · monitor',blue:'Acceptable'};
/* permits: company-file records, not tied to a leg or aircraft */
var PERMITS=[
 {id:'p1',t:'Mexico landing permit · DAL → SJD → DAL',ref:'ORB-24109 · Hartwell Capital',st:'Pending',s:'Not applied · needs 3 working days'},
 {id:'p2',t:'DCA access (DASSP) · BED → DCA',ref:'ORB-24120',st:'Pending',s:'With TSA · usually 24 hours'}
];
/* hazard reports (SMS). Reporter identity is stored separately and never shown in lists or the audit log */
var HZ=[
 {id:'HZ-3119',t:'Laser illumination on departure from LAX',cat:'Flight operations',reg:'N88TL',where:'LAX',filed:'Thu, Nov 5 · 02:40',l:2,s:'C',owner:'Safety Manager',ntsb:'Not reportable',st:'Under review',rev:'Safety Manager',root:'',fix:'',due:'',desc:'Green laser on the climb-out through 3,000 ft. Reported to ATC; no crew injury.',taken:'Reported to ATC and the FAA laser reporting line.',rep:'whitaker',anon:false},
 {id:'HZ-3115',t:'Cabin PA inoperative, passenger briefing by voice',cat:'Cabin',reg:'N10QR',where:'OPF',filed:'Thu, Nov 5 · 14:05',l:2,s:'D',owner:'Safety Manager',ntsb:'Not reportable',st:'Corrective action open',rev:'Safety Manager',root:'PA amplifier fault, deferred under MEL Cat C',fix:'Replace the PA amplifier before the deferral expires',due:'2026-11-15',desc:'Briefing given by voice in a full cabin. Some passengers in the aft cabin asked for it to be repeated.',taken:'Crew briefed each passenger individually.',rep:'holloway',anon:false},
 {id:'HZ-3107',t:'Pushback started without a wing walker at TEB',cat:'Ground ops',reg:'N50OR',where:'TEB',filed:'Wed, Nov 4 · 22:15',l:3,s:'C',owner:'Safety Manager',ntsb:'Not determined',st:'Open',rev:'',root:'',fix:'',due:'',desc:'Tug started the pushback before the wing walker was in position on the left side.',taken:'Pushback stopped by the crew.',rep:'pryce',anon:true},
 {id:'HZ-3098',t:'Bird strike on approach to VNY, no damage found',cat:'Flight operations',reg:'N50HV',where:'VNY',filed:'Sat, Oct 31 · 19:20',l:2,s:'D',owner:'Safety Manager',ntsb:'Not reportable',st:'Risk accepted · closed',rev:'Safety Manager',root:'Seasonal bird activity on the approach',fix:'Inspection found no damage. Crews briefed on the VNY bird activity notice.',due:'',desc:'Single bird strike on the nose at 800 ft. Inspection after landing.',taken:'Post-flight inspection by maintenance.',rep:'hale',anon:false}
];
var HZLOG=[['Fri, Nov 6 · 07:20','HZ-3119 reviewer set to Safety Manager'],['Thu, Nov 5 · 14:05','HZ-3115 filed · category Cabin'],['Thu, Nov 5 · 16:30','HZ-3115 corrective action opened · due Sun, Nov 15'],['Thu, Nov 5 · 02:40','HZ-3119 filed · category Flight operations'],['Wed, Nov 4 · 22:15','HZ-3107 filed anonymously · category Ground ops'],['Mon, Nov 2 · 10:05','HZ-3098 risk accepted and closed']];
var IDLOG=[];
/* manuals */
var MAN=[{id:'gom',t:'General Operations Manual',sub:'GOM',rev:'Rev 13',eff:'Mon, Feb 2, 2026',who:'All crew',within:14,
  ack:{hale:'Feb 3',vasquez:'Feb 3',okafor:'Feb 4',carver:'Feb 4',reyes:'Feb 5',bennett:'Feb 5',whitaker:'Feb 6',lindqvist:'Feb 6',brooks:'Feb 9',lindgren:'Feb 2',holloway:'Feb 10',moreno:'Feb 11'},
  since:{pryce:'Mon, Oct 26, 2026'},due:{pryce:'Mon, Nov 9, 2026'}}];
/* operations specifications (Part 135) */
var OPS=[
 {p:'A001',t:'Issuance and applicability',w:'Certificate EXAA000D · Part 135 on-demand operations',st:'Current'},
 {p:'A003',t:'Aircraft authorizations',w:'The aircraft types on your fleet list',st:'Current'},
 {p:'A008',t:'Operational control',w:'Director of Operations holds operational control; releases by authorized persons',st:'Current'},
 {p:'B050',t:'Areas of en route operation',w:'48 contiguous states, Canada and Mexico',st:'Current'},
 {p:'D085',t:'Aircraft listing',w:'Each aircraft by registration and serial number',st:'Current'},
 {p:'D095',t:'Minimum equipment list',w:'Use of your MEL by aircraft model',st:'Current'}
];
