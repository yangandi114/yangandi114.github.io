/* Hong Kong civil dates. Arithmetic is on UTC date labels, never on browser-local hours. */
const Calendar = (() => {
  const zone = 'Asia/Hong_Kong';
  const fmt = new Intl.DateTimeFormat('en-CA', {timeZone: zone, year:'numeric', month:'2-digit', day:'2-digit'});
  const parts = (f,d) => Object.fromEntries(f.formatToParts(d).map(p=>[p.type,p.value]));
  function today(now = new Date()) {
    const {year,month,day} = parts(fmt,now);
    return year+'-'+month+'-'+day;
  }
  const iso = t => new Date(t).toISOString().slice(0,10);
  const ordinal = day => Date.parse(day+'T00:00:00Z')/86400000;
  const add = (day,n) => iso((ordinal(day)+n)*86400000);
  function valid(d) {
    return /^20\d\d-\d\d-\d\d$/.test(d) && Number.isFinite(ordinal(d)) && add(d,0) === d;
  }
  // Gregorian Easter Sunday (Meeus/Jones/Butcher).
  function easter(y) {
    const f = Math.floor, a=y%19,b=f(y/100),c=y%100;
    const h=(19*a+b-f(b/4)-f((b-f((b+8)/25)+1)/3)+15)%30;
    const l=(32+2*(b%4)+2*f(c/4)-h-c%4)%7;
    const v=h+l-7*f((a+11*h+22*l)/451)+114;
    return iso(Date.UTC(y,f(v/31)-1,v%31+1));
  }
  // Compare the computed start with a local 2000–2099 reference. Older ICU
  // builds can be a civil day out, including in 2027 and 2030. See README.
  // Values are civil month/day pairs, not observed public holidays.
  const fallback='0205 0124 0212 0201 0122 0209 0129 0218 0207 0126 0214 0203 0123 0210 0131 0219 0208 0128 0216 0205 0125 0212 0201 0122 0210 0129 0217 0206 0126 0213 0203 0123 0211 0131 0219 0208 0128 0215 0204 0124 0212 0201 0122 0210 0130 0217 0206 0126 0214 0202 0123 0211 0201 0219 0208 0128 0215 0204 0124 0212 0202 0121 0209 0129 0217 0205 0126 0214 0203 0123 0211 0131 0219 0207 0127 0215 0205 0124 0212 0202 0122 0209 0129 0217 0206 0126 0214 0203 0124 0210 0130 0218 0207 0127 0215 0205 0125 0212 0201 0121'.split(' ');
  const cache=new Map();
  function lunarNewYear(y) {
    if(cache.has(y)) return cache.get(y);
    let start;
    try {
      const lunar = new Intl.DateTimeFormat('en-u-ca-chinese-nu-latn', {timeZone:zone,month:'numeric',day:'numeric'});
      if(lunar.resolvedOptions().calendar==='chinese'){
        for(let i=0;i<31;i++) {
          const noon = new Date(Date.UTC(y,0,21+i,4));
          const p=parts(lunar,noon);
          if(Number(p.month)===1 && Number(p.day)===1) { start=iso(noon);break; }
        }
      }
    } catch { /* calendar data unavailable */ }
    const md=fallback[y-2000];
    const ref=md && y+'-'+md.slice(0,2)+'-'+md.slice(2);
    if(ref && start!==ref) start=ref;
    cache.set(y,start);
    return start;
  }
  const names={ordinary:'Standard',birthday:'Birthday',first:'First lights',eve:'Christmas Eve',christmas:'Christmas Day',boxing:'Boxing Day',last:'Unwrapped',newyear:'New Year',lunar:'Chinese New Year',easter:'Easter'};
  function edition(d) {
    const y=Number(d.slice(0,4)), m=d.slice(5);
    let id=({'12-15':'birthday','12-23':'first','12-24':'eve','12-25':'christmas','12-26':'boxing','12-27':'last','12-31':'newyear','01-01':'newyear','01-02':'newyear'})[m] || 'ordinary';
    let offset=0;
    if(m<='02-23') {
      const l=lunarNewYear(y);
      if(l) {
        const n=ordinal(d)-ordinal(l);
        if(n>=-1 && n<=2) {id='lunar';offset=n}
      }
    } else if(m>='03-20' && m<='04-26') {
      const n=ordinal(d)-ordinal(easter(y));
      if(n>=-2 && n<=1) {id='easter';offset=n}
    }
    if(id==='newyear') offset=m==='12-31'?-1:m==='01-01'?0:1;
    return {id,date:d,offset,year:m==='12-31'?y+1:y,name:names[id]};
  }
  return {zone, names, today, add, valid, lunarNewYear, easter, edition};
})();
if(typeof module!=='undefined') module.exports=Calendar;
