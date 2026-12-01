// ระบบสมาชิก (Supabase Auth) — ใช้ร่วมกันทุกหน้า
// ต้องโหลดหลัง supabase-js (CDN) และ supabase-config.js
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// แปลงข้อความ error ของ Supabase เป็นภาษาไทย
function authErrorText(err) {
  const msg = (err && err.message) || String(err);
  const map = [
    [/invalid login credentials/i, "อีเมลหรือรหัสผ่านไม่ถูกต้อง"],
    [/email not confirmed/i, "ยังไม่ได้ยืนยันอีเมล กรุณาตรวจสอบกล่องจดหมาย"],
    [/user already registered/i, "อีเมลนี้สมัครสมาชิกแล้ว"],
    [/password should be at least/i, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"],
    [/unable to validate email|invalid format|email address .* is invalid/i, "รูปแบบอีเมลไม่ถูกต้อง"],
    [/rate limit|too many requests|for security purposes/i, "ส่งคำขอบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่"],
    [/failed to fetch|network/i, "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ต"],
  ];
  for (const [re, th] of map) if (re.test(msg)) return th;
  return "เกิดข้อผิดพลาด: " + msg;
}

function showMessage(el, text, type = "error") {
  el.textContent = text;
  el.className = "form-msg " + type;
  el.hidden = false;
}

// แสดงสถานะการเข้าสู่ระบบในเมนูด้านบน (ช่อง <div id="auth-nav">)
async function renderAuthNav() {
  const box = document.getElementById("auth-nav");
  if (!box) return;
  const { data: { session } } = await sb.auth.getSession();
  box.textContent = "";

  if (!session) {
    box.insertAdjacentHTML("beforeend",
      `<a href="login.html" class="nav-btn">Login</a>
       <a href="register.html" class="nav-btn primary">Register</a>`);
    return;
  }

  const user = session.user;
  const name = (user.user_metadata && user.user_metadata.username) || user.email;
  const who = document.createElement("span");
  who.className = "nav-user";
  who.textContent = "👤 " + name;
  const out = document.createElement("button");
  out.className = "nav-btn";
  out.textContent = "Logout";
  out.addEventListener("click", async () => {
    await sb.auth.signOut();
    location.href = "login.html";
  });
  box.append(who, out);
}

// ===== บังคับเข้าสู่ระบบ =====
// หน้าที่มี <body data-require-auth> จะถูกพาไปหน้า login.html ถ้ายังไม่ได้เข้าสู่ระบบ
// (เนื้อหาถูกซ่อนด้วย CSS จนกว่าจะตรวจเสร็จ)
const PROTECTED = document.body.hasAttribute("data-require-auth");

function goToLogin() {
  const here = location.pathname.split("/").pop() + location.search;
  location.replace("login.html?next=" + encodeURIComponent(here));
}

// หน้าที่จะกลับไปหลังเข้าสู่ระบบ (อนุญาตเฉพาะไฟล์ในเว็บเรา กันการพาไปเว็บอื่น)
function nextPage() {
  const next = new URLSearchParams(location.search).get("next") || "";
  return /^[\w-]+\.html(\?[\w=&%-]*)?$/.test(next) ? next : "index.html";
}

async function checkAuthGuard() {
  if (!PROTECTED) return;
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return goToLogin();
  document.body.removeAttribute("data-require-auth"); // แสดงเนื้อหา
}

sb.auth.onAuthStateChange((event) => {
  if (event === "SIGNED_OUT" && PROTECTED) return goToLogin();
  renderAuthNav();
});
checkAuthGuard();
renderAuthNav();
