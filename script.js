// ===== 1) นับถอยหลังถึงเที่ยงคืนของวันที่ 12 ม.ค. 2027 (เวลาไทย) =====
const eventDay = new Date("2027-01-12T00:00:00+07:00");

function countdown() {
  const left = eventDay - new Date();            // เวลาที่เหลือ (มิลลิวินาที)
  if (left <= 0) {                               // ถึงวันงานแล้ว ให้ซ่อนตัวนับ
    document.getElementById("countdown").hidden = true;
    document.querySelector(".soon").hidden = true;
    return;
  }
  const sec = Math.floor(left / 1000);
  document.getElementById("d").textContent = Math.floor(sec / 86400);
  document.getElementById("h").textContent = Math.floor(sec / 3600) % 24;
  document.getElementById("m").textContent = Math.floor(sec / 60) % 60;
  document.getElementById("s").textContent = sec % 60;
}
countdown();
setInterval(countdown, 1000);                    // อัปเดตทุก 1 วินาที

// ===== 2) ป๊อปอัป =====
const popup = document.getElementById("popup");
// แถบเลื่อน: ลากสุดทางแล้วเปิดป๊อปอัป
const slider = document.getElementById("slider");
let last = 0;                                        // ตำแหน่งก่อนหน้า
slider.oninput = () => {
  if (slider.value - last > 40) slider.value = 0;    // กันการแตะข้ามไปท้ายแถบ
  last = Number(slider.value);
};
slider.onchange = () => {                            // ตอนปล่อยมือ
  if (slider.value >= 90) openStory();
  slider.value = 0;                                  // เด้งกลับจุดเริ่ม
  last = 0;
};
slider.onkeydown = (e) => { if (e.key === "Enter") openStory(); };  // ใช้คีย์บอร์ด
document.getElementById("close").onclick = () => popup.close();       // ปิดด้วยปุ่ม ✕

// ===== สตอรี่ 4 หน้า =====
const pages = document.querySelectorAll(".page");
const bars = document.querySelectorAll(".bars i");
let now = 0;                                         // หน้าที่กำลังดู

function show(n) {
  now = Math.max(0, Math.min(n, pages.length - 1));
  pages.forEach((p, i) => p.classList.toggle("on", i === now));
  bars.forEach((b, i) => b.classList.toggle("on", i <= now));
  document.getElementById("prev").hidden = now === 0;                 // หน้าแรกไม่มีย้อนกลับ
  document.getElementById("next").hidden = now === pages.length - 1;  // หน้าสุดท้ายไม่มีถัดไป
  document.getElementById("done").hidden = now !== pages.length - 1;  // เรียบร้อย มีเฉพาะหน้าสุดท้าย
}

function openStory() {
  show(0);
  popup.showModal();
  // พิกเซลสีกระจายออกรอบ ๆ
  const box = document.getElementById("pixels");
  box.innerHTML = "";
  for (let i = 0; i < 40; i++) {
    const dot = document.createElement("i");
    dot.style.background = ["#fff", "#f8e52c", "#f8921a", "#1565a8"][i % 4];
    dot.style.setProperty("--x", (Math.random() - 0.5) * 90 + "vw");
    dot.style.setProperty("--y", (Math.random() - 0.3) * 80 + "vh");
    box.appendChild(dot);
  }
}

document.getElementById("prev").onclick = () => show(now - 1);
document.getElementById("next").onclick = () => show(now + 1);
document.getElementById("done").onclick = () => popup.close();       // กดแล้วปิดป๊อปอัป
popup.onkeydown = (e) => {                           // ปุ่มลูกศรบนคีย์บอร์ด
  if (e.key === "ArrowRight") show(now + 1);
  if (e.key === "ArrowLeft") show(now - 1);
};

// ปัดซ้ายขวา หรือแตะที่หน้าเพื่อเปลี่ยนหน้า
let startX = 0, startY = 0;
const story = document.getElementById("story");
story.onpointerdown = (e) => { startX = e.clientX; startY = e.clientY; };
story.onpointerup = (e) => {
  const dx = e.clientX - startX;
  if (e.target.closest(".flip")) return;             // กดการ์ดไม่ต้องเปลี่ยนหน้า
  if (Math.abs(dx) > 50) return show(now + (dx < 0 ? 1 : -1));
  if (Math.abs(dx) < 8 && Math.abs(e.clientY - startY) < 8) {
    const box = story.getBoundingClientRect();
    show(now + (e.clientX < box.left + box.width / 3 ? -1 : 1));
  }
};

// ===== การ์ด: กดเพื่อพลิก เอียงตามเมาส์ =====
document.querySelectorAll(".flip").forEach((card) => {
  card.onclick = () => card.setAttribute("aria-pressed", card.getAttribute("aria-pressed") !== "true");
  card.onpointermove = (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  };
  card.onpointerleave = () => { card.style.transform = ""; };
});

// ===== 3) มาสคอตมองตามเมาส์หรือนิ้ว =====
function look(event) {
  document.querySelectorAll(".eye").forEach(function (eye) {
    const box = eye.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    const angle = Math.atan2(y, x);              // ทิศที่เมาส์อยู่
    const move = box.width * 0.18;               // ระยะที่ลูกตาขยับ
    eye.style.transform = `translate(${Math.cos(angle) * move}px, ${Math.sin(angle) * move}px)`;
  });
}
document.addEventListener("pointermove", look);
document.addEventListener("pointerdown", look);