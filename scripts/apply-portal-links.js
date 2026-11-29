// Applies researched official-portal links to data/country-data.js (never touches fee data).
const fs=require('fs'),path=require('path');
const SP=process.argv[2];const TODAY='2026-11-28';
const file=path.join(__dirname,'..','data','country-data.js');
const txt=fs.readFileSync(file,'utf8');
const marker='window.PASSPORT_COUNTRIES = ';
const i=txt.indexOf(marker)+marker.length;
const arr=JSON.parse(txt.slice(i,txt.lastIndexOf(']')+1));
const rules=require('../data/country-rules.json');
function stats(c){let t=0,v=0;const seen=new Set();Object.values(c.services||{}).forEach(sv=>{const f=sv&&sv.fees;const recs=Array.isArray(f)?f:(f&&Array.isArray(f.fee_records)?f.fee_records:[]);recs.forEach(r=>{const k=[r.applicant_category,r.application_channel,r.total_payable!==undefined?r.total_payable:r.amount].join('|');if(seen.has(k))return;seen.add(k);t++;if(r.verification_status!=='unverified')v++;});});return{t,v};}
const res={};
fs.readdirSync(SP).filter(f=>/^result\d+\.txt$/.test(f)).forEach(f=>fs.readFileSync(path.join(SP,f),'utf8').split('\n').forEach(l=>{const p=l.split('|');if(p.length<4||!/^[A-Z]{2}$/.test(p[0].trim()))return;if(res[p[0].trim()]&&res[p[0].trim()].url&&!p[1].trim())return;res[p[0].trim()]={url:p[1].trim(),label:p[2].trim(),st:p[3].trim()};}));
let linked=0,none=0;
arr.forEach(c=>{
  const r=rules[c.alpha2];
  if(r){const s=stats(r);c.fees_total=s.t;c.fees_confirmed=s.v;
    if(r.rule_pack_status==='review_pending'||(c.portal_status==='verified'&&s.v<s.t))c.portal_status='partially_verified';
    if(c.portal_status==='partially_verified'&&s.t>0&&s.v===s.t&&r.rule_pack_status==='verified')c.portal_status='verified';
    return;}
  const x=res[c.alpha2];if(!x)return;
  if(x.url&&/^https:\/\//.test(x.url)&&x.st!=='NONE'){
    c.authority_url=x.url;c.authority_label=x.label;
    c.portal_status='official_portal_linked_rules_not_fully_audited';
    c.last_source_reviewed=TODAY;
    c.link_checked=x.st==='LINKED';
    if(x.st.startsWith('ISSUED_BY_OTHER'))c.notes='Passports for this territory are issued by '+x.st.split(':')[1]+'; link goes to that authority.';
    linked++;
  } else {if(x.label&&!c.authority_label)c.authority_label=x.label;none++;}
});
fs.writeFileSync(file,txt.slice(0,i)+JSON.stringify(arr,null,2)+';\n'+(txt.slice(txt.lastIndexOf(']')+1).replace(/^;?\s*/,'')));
const cnt={};arr.forEach(c=>cnt[c.portal_status]=(cnt[c.portal_status]||0)+1);
console.log({linked,none,cnt});
// --- keep derived files in sync: index.html heading, countries.json, coverage CSV ---
{
  const root=path.join(__dirname,'..');
  const h=`${cnt.verified||0} Fully Verified · ${cnt.partially_verified||0} Partially Verified · ${cnt.official_portal_linked_rules_not_fully_audited||0} Official Portal Linked · ${cnt.official_source_needs_research||0} Awaiting Research`;
  const ip=path.join(root,'index.html');
  fs.writeFileSync(ip,fs.readFileSync(ip,'utf8').replace(/(<h2 id="dirMainHeading">)[^<]*(<\/h2>)/,`$1${h}$2`));
  fs.writeFileSync(path.join(root,'countries.json'),JSON.stringify(arr));
  const by={};arr.forEach(c=>by[c.alpha2]=c);
  const cp=path.join(root,'country-coverage-tracker.csv');
  const out=fs.readFileSync(cp,'utf8').trim().split('\n').map((l,i)=>{
    if(!i)return l;
    return l.replace(/^(.*?,([A-Z]{2}),[A-Z]{3},)[a-z_]+/,(m,pre,a2)=>by[a2]?pre+by[a2].portal_status:m);
  });
  fs.writeFileSync(cp,out.join('\n')+'\n');
}
