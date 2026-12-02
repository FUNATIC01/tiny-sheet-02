import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const DV={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CC={e:'#CIRC!'};
const X=v=>v&&typeof v=='object';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([\w][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const fin=x=>isFinite(x)?x:NU;
const C=s=>s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
function P(s){const t=[];let m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);let i=0;
const o=v=>t[i]?.[5]===v;
const b=(n,q)=>()=>{let a=n();while(t[i]&&q.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const q=()=>{const x=t[i++];if(!x)throw 0;if(x[1]!=null)return['l',+x[1]];if(x[2]!=null)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!=null){const[a,r]=x[3].replaceAll('$','').split(':').map(at);return r?['g',Math.min(a[0],r[0]),Math.min(a[1],r[1]),Math.max(a[0],r[0]),Math.max(a[1],r[1])]:['r',a[0],a[1]];}if(x[4]!=null){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a];}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['n',w];}if(x[5]=='('){const e=c();if(!o(')'))throw 0;i++;return e;}throw 0;};
const u=()=>{let a=o('-')||o('+')?['u',t[i++][5],u()]:q();while(o('%')){i++;a=['p',a];}return a;};
const c=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
const r=c();if(i<t.length)throw 0;return r;}
function wb(text){const A=new Map(),od=[];for(const l of text.split('\n')){if(!l)continue;const t=l.indexOf('\t'),w=l.slice(0,t),s=l.slice(t+1),[c,r]=at(w),y=s[0]=='=';if(y)od.push(w);A.set(r*32+c,{c,r,a:y?P(s.slice(1)):null,v:y?undefined:C(s)});}
const fs=[...A.values()].filter(x=>x.a);
const wk=(n,o)=>{const k=n[0];if(k=='r'){const g=A.get(n[2]*32+n[1]);g&&g.a&&o.add(g);}else if(k=='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);}else if(k=='b'){wk(n[2],o);wk(n[3],o);}else if(k=='u')wk(n[2],o);else if(k=='p')wk(n[1],o);else if(k=='f')for(const a of n[2])wk(a,o);};
for(const f of fs){const o=new Set();wk(f.a,o);f.d=o;}
const ci=new Set();for(const f of fs){const s=new Set,q=[f];let x;while(x=q.pop())for(const y of x.d)!s.has(y)&&q.push(y)&&s.add(y);s.has(f)&&ci.add(f);}
const val=(c,r)=>{const x=A.get(r*32+c)||{v:null};if(!x.a)return x.v;if(ci.has(x))return CC;if(x.v==null){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(X(v))throw v;if(typeof v!='string')return+v;const m=NT.exec(v);if(!m)throw VL;return+m[1]/(m[2]?100:1);};
const toT=v=>{if(typeof v=='string')return v;if(X(v))throw v;return v==null?'':v===true?'TRUE':v===false?'FALSE':''+(+v.toPrecision(15));};
const toB=v=>{if(typeof v!='string'){if(X(v))throw v;return !!v;}const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw VL;};
const N=a=>toN(ev(a));
const W=a=>Math.trunc(N(a));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{a=a??bl(b);b=b??bl(a);const x=rk(a),y=rk(b);if(x!==y)return(x>y)-(x<y);if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m);}return(+a>+b)-(+a<+b);};
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cl(q)){if(X(v))throw v;typeof v=='number'&&o.push(v);}}else o.push(N(x));}return o;};
const lk=(v,l,t)=>{let f=-1;const w=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||rk(x)-w)continue;const o=ord(x,v);if(!t&&!o)return k;if(t){if(t*o>0)break;f=k;}}return f;};
const pk=(q,r,c)=>r<1||c<1?VL:r>q[3]-q[1]+1||c>q[2]-q[0]+1?RF:val(q[0]+c-1,q[1]+r-1);
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11,LEFT:12,RIGHT:12};
const F={
SUM:a=>fin(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=ns(a);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):DV;},
MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0;},
MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))n+=typeof v=='number';continue;}try{const v=ev(x);if(v!=null){toN(v);n++;}}catch{}}return n;},
IF:a=>toB(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false,
VLOOKUP:a=>{const v=ev(a[0]);if(X(v))throw v;if(v==null)return NA;const q=rc(a[1]);if(!q)return VL;const c=W(a[2]),p=a.length==4?toB(ev(a[3])):true,w=q[2]-q[0]+1,k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?(c<1?VL:c>w?RF:NA):pk(q,k+1,c);},
INDEX:a=>{const q=rc(a[0]);if(!q)return VL;let r=W(a[1]),c=1;if(a.length==3)c=W(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}return pk(q,r,c);},
MATCH:a=>{const v=ev(a[0]);if(X(v))throw v;if(v==null)return NA;const q=rc(a[1]);if(!q)return VL;const t=a.length==3?Math.sign(W(a[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,cl(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])s+=toT(v);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>toT(ev(a[0])).length,
DATE:a=>{const[y,m,d]=a.map(W);if(y<1900||y>9999)return NU;const mo=y*12+m-1,yy=Math.floor(mo/12),s=new Date(0).setUTCFullYear(yy,mo-yy*12,1)/864e5+d-1+25569;return s<61||s>2958465?NU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=toT(ev(a[0])),n=a.length==2?W(a[1]):1;if(n<0)return VL;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){let n=W(a[0]);return n<61||n>2958465?NU:new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k];}
function ev(n){const[k,a,b,c]=n;if(k=='l')return a;if(k=='r')return val(a,b);if(k=='g')throw VL;if(k=='n')throw NM;if(k=='u'){const v=ev(b);return a=='+'?v:-toN(v)||0;}if(k=='p')return toN(ev(a))/100;if(k=='f'){const g=F[a],r=AR[a];if(!g)throw NM;if(r&&(b.length<(r/10|0)||b.length>r%10))throw VL;return g(b);}return bn(a,sv(b),sv(c));}
const sv=n=>{try{return ev(n)}catch(e){return e}};
function bn(op,a,b){if(op=='&')return toT(a)+toT(b);if(/^[=<>]/.test(op)){if(X(a))throw a;if(X(b))throw b;const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=toN(a),y=toN(b);return{'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y===0?DV:fin(x/y),'^':x?fin(Math.pow(x,y)):y===0?NU:y<0?DV:0}[op];}
const fmt=v=>X(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return od.map(r=>r+'\t'+fmt(val(...at(r)))+'\n').join('');}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
