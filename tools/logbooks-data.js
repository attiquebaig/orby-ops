/* ---------- logbooks sample data: built on Crew (C), Schedule and Fleet (FL) · Fri, Nov 6, 2026 · 08:00 UTC ---------- */
var GOLIVE='Mon, Nov 3, 2025';
var r1=function(n){return Math.round(n*10)/10;},r10=function(n){return Math.round(n/10)*10;};
/* flight times per pilot: historical times (before ORBY) + legs logged in ORBY = the totals shown on Crew */
var PL=C.filter(function(c){return c.seat==='PIC'||c.seat==='SIC';}).map(function(c){
  var e=c.exp,new_=!e.l12,o={t:r1(e.l12),p:c.seat==='PIC'?r1(e.l12):0,ty:r1(e.l12*0.6),n:r1(e.l12*0.21),i:r1(e.l12*0.09),l90:e.l90,l12:e.l12,d90:e.ldg,d12:e.l90?Math.round(e.ldg*e.l12/e.l90):0};
  var tot=e.total,pic=e.pic,se=new_?620:r10(Math.min(tot*0.07,950)),sep=Math.min(se,r10(pic*0.6)),me=tot-se,mep=pic-sep;
  var h={asOf:new_?'Mon, Nov 2, 2026':GOLIVE,
    me:[r1(me-o.t),r1(mep-o.p)],se:[se,sep],he:[0,0],ot:[0,0],
    ins:[r1(Math.round(tot*0.11)-o.i),r1(Math.round(pic*0.1)-(c.seat==='PIC'?o.i:0))],tu:[r1(r10(me*0.93)-o.t),r1(r10(mep*0.95)-o.p)],ni:[r1(Math.round(tot*0.16)-o.n),r1(Math.round(pic*0.15)-(c.seat==='PIC'?o.n:0))],ty:r1(e.type-o.ty)};
  return {id:c.id,h:h,o:o,consent:null,upd:'Thu, Nov 5 · 21:40 UTC'};});
/* flight logs the crew submit from the Crew App, one per leg */
var LOGS=[
 {id:'orb-24065-2',ref:'ORB-24065-2',reg:'N88TL',from:'VNY',to:'LAX',what:'Return positioning after ORB-24065 · Part 91 · no passengers',date:'2026-11-05',
  out:'01:55',off:'02:03',on:'02:33',inn:'02:39',block:0.7,air:0.5,fuel:['4,100','3,300'],
  crew:[{id:'whitaker',seat:'PIC',pf:true,dl:0,nl:1,night:0.7,ins:0},{id:'lindqvist',seat:'SIC',pf:false,dl:0,nl:0,night:0.7,ins:0}],
  eng:[['Engine 1',0.5,1],['Engine 2',0.5,1],['APU',0.9,1]],sub:'Thu, Nov 5 · 03:05 UTC',by:'whitaker',st:'await',hist:[['Thu, Nov 5 · 03:05 UTC','Submitted from the Crew App','James Whitaker']]}];
/* client and insurer standards: none set yet in this workspace */
var STD=[];
var DISP=[];
var LBLOG=[];
