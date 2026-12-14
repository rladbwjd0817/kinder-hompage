// 홈페이지(index.html)와 관리자(admin.html)가 같이 쓰는 설정
// 좌석예매 사이트와 같은 Supabase 프로젝트를 써요. (publishable 키는 공개용이라 괜찮아요)
const SUPABASE_URL = "https://whsptyyzqszsqchtsejy.supabase.co";
const SUPABASE_KEY = "sb_publishable_cI5aQY5Y_mG6DcIbAKoIkQ_NUbOpR7h";
// (인터넷이 끊겨 Supabase를 못 불러와도 홈페이지 나머지는 보이도록)
// 로그인 정보는 sessionStorage에 보관 → 브라우저 창을 닫으면 자동 로그아웃 (원내 공용 PC 대비)
const supa = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { storage: window.sessionStorage, persistSession: true, autoRefreshToken: true }
}) : null;

const ALBUM_BUCKET = 'hp-album';
const DAYS = [['mon','월'],['tue','화'],['wed','수'],['thu','목'],['fri','금']];
const MEALS = [['am','오전간식'],['lunch','점심'],['pm','오후간식']];

// 날짜 → 'YYYY-MM-DD' (한국 시간 기준)
function ymd(d){ return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
// 그 날짜가 속한 주의 월요일
function mondayOf(d){ const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const w = (x.getDay()+6)%7; x.setDate(x.getDate()-w); return x; }
function parseYmd(s){ const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); }
function weekLabel(mon){ const f = new Date(mon); f.setDate(f.getDate()+4); return `${mon.getMonth()+1}월 ${mon.getDate()}일(월) ~ ${f.getMonth()+1}월 ${f.getDate()}일(금)`; }
function photoUrl(path){ return supa.storage.from(ALBUM_BUCKET).getPublicUrl(path).data.publicUrl; }
function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function dotDate(s){ return s ? s.slice(0,10).replaceAll('-','.') : ''; }
