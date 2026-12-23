/* ---------- maintenance sample data: built on Fleet (FL), Schedule and Logbooks · Fri, Nov 6, 2026 · 08:00 UTC ---------- */
var SQ=[
 {id:'SQ-3318',reg:'N92VT',ata:'ATA 79',text:'Engine oil pressure fluctuation',where:'Engine 2',found:'Post-flight',by:'James Whitaker (PIC)',opened:'Thu, Nov 5 · 21:40 UTC',aw:true,sdr:false,mi:false,st:'open',disp:null,note:'Scheduled inspection booked Sun, Nov 8 – Mon, Nov 9 (in-house).',
  hist:[['Thu, Nov 5 · 21:40 UTC','Squawk logged from the Crew App','James Whitaker'],['Thu, Nov 5 · 22:05 UTC','Grounded until return to service','Maintenance']]},
 {id:'SQ-3309',reg:'N10QR',ata:'ATA 23-31',text:'Cabin PA system inoperative',where:'Cabin',found:'Preflight',by:'Daniel Okafor (PIC)',opened:'Thu, Nov 5 · 12:10 UTC',aw:true,sdr:false,mi:false,st:'deferred',
  disp:{kind:'mel',item:'23-31',cat:'C',from:'2026-11-05',exp:'2026-11-15',placard:true,by:'Ray Dunn, A&P',at:'Thu, Nov 5 · 14:30 UTC'},note:'Corrective action not yet scheduled.',
  hist:[['Thu, Nov 5 · 12:10 UTC','Squawk logged','Daniel Okafor'],['Thu, Nov 5 · 14:30 UTC','Deferred under MEL 23-31 (category C) · placard installed','Ray Dunn, A&P']]},
 {id:'SQ-3302',reg:'N10QR',ata:'ATA 32',text:'Left main tire worn to limits',where:'Left main gear',found:'Preflight',by:'Daniel Okafor (PIC)',opened:'Wed, Nov 4 · 19:50 UTC',aw:true,sdr:false,mi:false,st:'closed',
  disp:{kind:'fix',action:'Tire replaced; pressure and wear checked',by:'Ray Dunn, A&P',at:'Thu, Nov 5 · 09:20 UTC',rts:true},
  hist:[['Wed, Nov 4 · 19:50 UTC','Squawk logged','Daniel Okafor'],['Thu, Nov 5 · 09:20 UTC','Corrected · returned to service','Ray Dunn, A&P']]}];
/* operator MEL under OpSpec D095, by model */
var MEL={'Gulfstream G550':[{item:'23-31',sys:'Cabin public address system',cat:'C',proc:'(O)',placard:true,lim:'Crew briefs passengers in person; flight attendant call system must work.'}]};
var MELDAYS={B:3,C:10,D:120};
/* inspections and items due (from Fleet) */
var DUE=[
 {id:'d1',reg:'N555EX',t:'Phase 2 inspection',prog:'Manufacturer’s program (CAMP)',due:'Due in 41 h (airframe hours)',left:41,unit:'h',used:86},
 {id:'d2',reg:'N50OR',t:'Phase 1 inspection',prog:'Manufacturer’s program (CAMP)',due:'Due in 38 h (airframe hours)',left:38,unit:'h',used:88},
 {id:'d3',reg:'N92VT',t:'Scheduled inspection',prog:'Manufacturer’s program (CAMP)',due:'Booked Sun, Nov 8 – Mon, Nov 9 (in-house)',left:2,unit:'d',used:95,booked:true},
 {id:'d4',reg:'N88TL',t:'Reweigh (135.185)',prog:'Weight and balance program',due:'Due Thu, Dec 31, 2026',left:55,unit:'d',used:70},
 {id:'d5',reg:'N110B',t:'Engine figures to review',prog:'Engine and APU log',due:'From ORB-24121 flight log: maintenance accepts or corrects them',kind:'review'},
 {id:'d6',reg:'N27CJ',t:'Inspection program not set',prog:'—',due:'Set it before the first release',kind:'prog'}];
var AD=[];var SDR=[];var COMP=[];
var PROGS=['Approved aircraft inspection program (135.419)','Manufacturer’s program (CAMP)','Progressive inspection program'];
/* engine and APU rows come from each approved flight log */
var ENGLOG=[{reg:'N88TL',ref:'ORB-24065-2',date:'2026-11-05',from:'VNY',to:'LAX',rows:[['Engine 1',0.5,1],['Engine 2',0.5,1],['APU',0.9,1]],st:'Flight log awaiting approval in Logbooks',link:'logbooks#orb-24065-2'}];
