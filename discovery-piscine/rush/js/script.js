// ===== Christmas Wish Card =====
const $ = (id) => document.getElementById(id);
const MAX_MESSAGE = 300;

const form = $('wish-form');
const messageInput = $('message');
let pendingCard = null; // ข้อมูลการ์ดที่รอเปิดซอง

// 1) นับตัวอักษรแบบ real-time
function updateCharCounter() {
  const len = messageInput.value.length;
  const counter = $('char-count');
  counter.textContent = len + ' / ' + MAX_MESSAGE;
  counter.classList.toggle('warn', len >= MAX_MESSAGE - 20);
}

// 2) ตรวจฟอร์ม: ไม่ว่าง และข้อความไม่ยาวเกินกำหนด
function setError(inputId, text) {
  $('err-' + inputId).textContent = text;
  $(inputId).parentElement.classList.toggle('invalid', text !== '');
  return text === '';
}
function validateForm() {
  const sender = $('sender').value.trim();
  const receiver = $('receiver').value.trim();
  const message = messageInput.value.trim();
  const a = setError('sender', sender ? '' : 'กรุณากรอกชื่อผู้ส่ง');
  const b = setError('receiver', receiver ? '' : 'กรุณากรอกชื่อผู้รับ');
  let c = setError('message', message ? '' : 'กรุณาเขียนคำอวยพร');
  if (message.length > MAX_MESSAGE) c = setError('message', 'ข้อความยาวเกิน ' + MAX_MESSAGE + ' ตัวอักษร');
  return a && b && c;
}

// 3) กด Submit
function handleSubmit(event) {
  event.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลด
  if (!validateForm()) return;
  showEnvelope({
    from: $('sender').value.trim(),
    to: $('receiver').value.trim(),
    message: messageInput.value.trim(),
    theme: form.elements.theme.value,
  });
}

// 4) ซ่อนฟอร์ม แสดงซองจดหมาย
function showEnvelope(data) {
  pendingCard = data;
  form.classList.add('hidden');
  $('result').classList.remove('hidden');
  $('envelope-stage').classList.remove('hidden');
  $('card-area').classList.add('hidden');
  $('envelope').classList.remove('open');
  $('copy-status').textContent = '';
  $('write').scrollIntoView({ behavior: 'smooth' });
  $('envelope').focus({ preventScroll: true });
}

// 5) คลิกซอง → ฝาเปิด → แสดงการ์ด
function openEnvelope() {
  const env = $('envelope');
  if (env.classList.contains('open') || !pendingCard) return;
  env.classList.add('open');
  setTimeout(() => {
    $('envelope-stage').classList.add('hidden');
    renderCard(pendingCard);
    $('card-area').classList.remove('hidden');
  }, 900);
}

// 6) ใส่ข้อมูลลงการ์ด (ใช้ textContent กัน XSS)
function renderCard(data) {
  $('card-to').textContent = data.to;
  $('card-from').textContent = data.from;
  $('card-message').textContent = data.message;
  $('card').className = 'card theme-' + data.theme;
  $('card-art').src = 'images/deco-' + data.theme + '.svg'; // ลายประจำธีม
}

// 7) เขียนการ์ดใบใหม่
function resetForm() {
  pendingCard = null;
  form.reset();
  updateCharCounter();
  ['sender', 'receiver', 'message'].forEach((id) => setError(id, ''));
  $('result').classList.add('hidden');
  form.classList.remove('hidden');
  history.replaceState(null, '', location.pathname);
  $('sender').focus();
}

// 8) โบนัส: แชร์ลิงก์การ์ด (เก็บข้อมูลใน query string)
function copyShareLink() {
  const params = new URLSearchParams({
    from: pendingCard.from, to: pendingCard.to,
    msg: pendingCard.message, theme: pendingCard.theme,
  });
  const url = location.href.split('#')[0].split('?')[0] + '?' + params.toString();
  const done = () => { $('copy-status').textContent = 'คัดลอกลิงก์แล้ว ส่งให้เพื่อนได้เลย 🎁'; };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(url).then(done).catch(() => window.prompt('คัดลอกลิงก์นี้:', url));
  } else {
    window.prompt('คัดลอกลิงก์นี้:', url);
  }
}
function loadFromUrl() {
  const p = new URLSearchParams(location.search);
  if (!p.get('msg') || !p.get('from') || !p.get('to')) return;
  const theme = ['classic', 'snow', 'gold'].includes(p.get('theme')) ? p.get('theme') : 'classic';
  showEnvelope({
    from: p.get('from').slice(0, 40),
    to: p.get('to').slice(0, 40),
    message: p.get('msg').slice(0, MAX_MESSAGE),
    theme: theme,
  });
}

// 9) โบนัส: หิมะตก
function makeSnow() {
  const box = $('snow');
  for (let i = 0; i < 30; i++) {
    const f = document.createElement('span');
    f.className = 'flake';
    f.textContent = '❄';
    f.style.left = Math.random() * 100 + '%';
    f.style.fontSize = 10 + Math.random() * 16 + 'px';
    f.style.animationDuration = 8 + Math.random() * 10 + 's';
    f.style.animationDelay = -Math.random() * 18 + 's';
    f.style.opacity = 0.4 + Math.random() * 0.5;
    box.appendChild(f);
  }
}

// 10) เลือกธีมจาก Gallery
function pickTheme(event) {
  const btn = event.target.closest('.theme-pick');
  if (!btn) return;
  const radio = form.querySelector('input[name="theme"][value="' + btn.dataset.theme + '"]');
  if (radio) radio.checked = true;
  if (form.classList.contains('hidden')) resetForm();
  $('write').scrollIntoView({ behavior: 'smooth' });
}

// ผูก event
form.addEventListener('submit', handleSubmit);
messageInput.addEventListener('input', updateCharCounter);
$('envelope').addEventListener('click', openEnvelope);
$('reset').addEventListener('click', resetForm);
$('copy-link').addEventListener('click', copyShareLink);
document.querySelector('.gallery-grid').addEventListener('click', pickTheme);

updateCharCounter();
makeSnow();
loadFromUrl();
