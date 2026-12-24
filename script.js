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
  if (slider.value >= 90) popup.showModal();
  slider.value = 0;                                  // เด้งกลับจุดเริ่ม
  last = 0;
};
slider.onkeydown = (e) => { if (e.key === "Enter") popup.showModal(); };  // ใช้คีย์บอร์ด
document.getElementById("close").onclick = () => popup.close();       // ปิดด้วยปุ่ม ✕
popup.onclick = (e) => {                                              // ปิดเมื่อกดพื้นหลังด้านนอก
  const box = popup.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) popup.close();
};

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