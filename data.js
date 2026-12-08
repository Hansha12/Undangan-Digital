// Fungsi pengolah tabel. Dipakai halaman dan tes.
function parseCSV(text){
  const rows=[];let row=[],f='',q=false;
  text=String(text).replace(/^﻿/,'');
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){f+='"';i++}else q=false } else f+=c }
    else if(c==='"') q=true;
    else if(c===','){row.push(f);f=''}
    else if(c==='\n'){row.push(f);rows.push(row);row=[];f=''}
    else if(c!=='\r') f+=c;
  }
  if(f||row.length){row.push(f);rows.push(row)}
  return rows;
}
function toData(rows){
  const o=Object.create(null);
  for(const [k,v] of rows){const key=(k||'').trim().toLowerCase();if(key&&key!=='data')o[key]=(v||'').trim()}
  return o;
}
function parseTanggal(s){
  let m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s||''),y,b,d;
  if(m)[,y,b,d]=m.map(Number);
  else{m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s||'');if(!m)return null;[,d,b,y]=m.map(Number)}
  const t=new Date(Date.UTC(y,b-1,d));
  return t.getUTCMonth()===b-1&&t.getUTCDate()===d?{y,m:b,d}:null;
}
// '' = bawaan; null = tidak dikenali
function bacaZona(s){
  s=(s||'').trim().toUpperCase();
  const nama={'':'+07:00',WIB:'+07:00',WITA:'+08:00',WIT:'+09:00'}[s];
  if(nama)return nama;
  const x=/^([+-])(\d{1,2})[:.](\d{2})$/.exec(s);
  return x&&+x[2]<=14&&+x[3]<60?`${x[1]}${x[2].padStart(2,'0')}:${x[3]}`:null;
}
function bacaJam(s){
  const x=/^(\d{1,2})[:.](\d{2})(?:[:.]00)?(?:\s*(?:WIB|WITA|WIT))?$/i.exec((s||'').trim());
  return x&&+x[1]<24&&+x[2]<60?`${x[1].padStart(2,'0')}:${x[2]}`:null;
}
function validasi(data){
  const kurang=['nama_wanita','nama_pria'].filter(k=>!data[k]);
  if(!parseTanggal(data.tanggal_acara))kurang.push('tanggal_acara');
  for(const k of ['jam_mulai','jam_selesai'])if(data[k]&&!bacaJam(data[k]))kurang.push(k);
  if(bacaZona(data.zona)===null)kurang.push('zona');
  return kurang;
}
function waktuAcara(data){
  const {y,m,d}=parseTanggal(data.tanggal_acara),p=n=>String(n).padStart(2,'0');
  const zona=bacaZona(data.zona)||'+07:00';
  const waktu=s=>{const j=bacaJam(s);return j?new Date(`${y}-${p(m)}-${p(d)}T${j}:00${zona}`):null};
  const mulai=waktu(data.jam_mulai)||waktu('08:00');
  let selesai=waktu(data.jam_selesai);
  if(!selesai||selesai<=mulai)selesai=new Date(mulai.getTime()+7200000);
  return {mulai,selesai};
}
function linkKalender(data){
  const {mulai,selesai}=waktuAcara(data),f=t=>t.toISOString().replace(/[-:]|\.\d{3}/g,'');
  const judul=encodeURIComponent(`Pernikahan ${data.nama_wanita} & ${data.nama_pria}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${judul}&dates=${f(mulai)}/${f(selesai)}`;
}
function amanUrl(s){
  s=(s||'').replace(/[\u0000-\u001f]/g,'').trim();
  if(/^https:\/\//i.test(s))return s;
  return s&&!/^[a-z][a-z0-9+.-]*:/i.test(s)&&!/^[\\/]{2}/.test(s)?s:'';
}
function namaTamu(search){return Array.from((new URLSearchParams(search).get('to')||'').trim()).slice(0,80).join('')}
function linkPeta(s){
  s=(s||'').trim().replace(/^http:\/\//i,'https://');
  if(/^[a-z0-9-]+(\.[a-z0-9-]+)+\//i.test(s))s='https://'+s;
  const u=amanUrl(s);return /^https:\/\//i.test(u)?u:'';
}
// ambil nomor pertama saja
function nomorWA(s){return String(s||'').split(/[\/,;]/)[0].replace(/\D/g,'').replace(/^(62)?0?(?=8)/,'62')}
if(typeof module!=='undefined')module.exports={parseCSV,toData,parseTanggal,validasi,waktuAcara,linkKalender,amanUrl,namaTamu,linkPeta,nomorWA};
