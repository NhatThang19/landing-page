/* =========================================================
   CẤU HÌNH – chỉ cần sửa phần này
   ========================================================= */
const CONFIG = {
  // Email chủ cửa hàng nhận đơn. Lần gửi đơn đầu tiên, FormSubmit sẽ gửi
  // 1 email xác nhận tới địa chỉ này: bấm "Activate Form" là xong.
  ownerEmail: "",                                 // VD: "ngaixanhkhason@gmail.com"
  zaloPhone: "",                                  // VD: "0912345678"
  facebookUrl: "",                                // VD: "https://www.facebook.com/ten.chu.cua.hang"
  phone: "",                                      // Số cho nút "Gọi điện" (nút liên hệ nổi). Để trống sẽ dùng số Zalo
  school: "THCS Kha Sơn",                         // Tên trường (MINH HOẠ – sửa cho đúng)
  hours: "7:00 – 21:00 hằng ngày",                // Giờ nhận đơn (MINH HOẠ)
  contest: "Sản phẩm dự thi Khởi nghiệp học sinh THCS", // (MINH HOẠ)
  teamIntro: "Năm bạn học sinh lớp 8A, cùng lớn lên bên những khóm ngải ở Kha Sơn.", // (MINH HOẠ)
  teacherLine: "Giáo viên hướng dẫn: Cô Nguyễn Thị Hạnh – môn Sinh học", // (MINH HOẠ)
  // true: hiện nhãn "Nội dung minh hoạ, đang cập nhật" ở phần Cảm nhận và Đội ngũ.
  // Đổi thành false khi đã thay TEAM, REVIEWS bằng thông tin thật.
  demoContent: true,
};

/* ĐỘI NGŨ – NỘI DUNG MINH HOẠ, thay bằng tên và vai trò thật của nhóm */
const TEAM = [
  { name: "Nguyễn Minh Anh", role: "Trưởng nhóm, phụ trách Ngải Vị", icon: "utensils" },
  { name: "Trần Gia Bảo", role: "Trồng và chăm vườn ngải", icon: "sprout" },
  { name: "Lê Thu Hà", role: "Làm bánh Ngải Quy", icon: "cookie" },
  { name: "Phạm Đức Huy", role: "Túi ngâm chân, gối thảo dược", icon: "bed-double" },
  { name: "Hoàng Khánh Linh", role: "Bán hàng và chăm sóc khách", icon: "heart-handshake" },
];

/* CẢM NHẬN KHÁCH HÀNG – NỘI DUNG MINH HOẠ, thay bằng nhận xét thật trước khi dự thi */
const REVIEWS = [
  { name: "Cô Mai", who: "Phụ huynh lớp 8A", stars: 5, text: "Bánh dày dẻo, thơm mùi ngải mà không bị đắng. Cả nhà ăn hết ngay trong buổi chiều." },
  { name: "Bác Thành", who: "Xã Kha Sơn", stars: 5, text: "Tối nào cũng ngâm chân bằng túi Ngải Thư, ngủ ngon hơn hẳn. Đóng gói gọn, tiện dùng." },
  { name: "Bạn Ngọc", who: "Học sinh lớp 9", stars: 4, text: "Bánh quy Ngải Quy giòn, màu xanh rất đẹp. Mong nhóm làm thêm hộp nhỏ để mang đi học." },
  { name: "Chị Hương", who: "Phú Bình", stars: 5, text: "Mua combo Giấc ngủ xanh tặng mẹ, mẹ rất thích chiếc gối thơm mùi ngải." },
];

/* Danh sách sản phẩm: sửa giá, mô tả, ảnh, thông tin chi tiết tại đây.
   "info" hiện trong cửa sổ chi tiết khi khách bấm vào sản phẩm. */
const PRODUCTS = [
  {
    id: "ngai-vi", name: "Ngải Vị", type: "Bánh dày ngải cứu", group: "an",
    desc: "Vị ngải thơm trong từng chiếc bánh dày, vỏ dẻo, nhân bùi.",
    unit: "hộp 5 chiếc", price: 30000, img: "img/ngai-vi-banh.webp",
    // Ảnh phụ trong cửa sổ chi tiết (không bắt buộc)
    gallery: ["img/ngai-vi-banh.webp", "img/ngai-vi-banh-cat.webp", "img/ngai-vi-luoc-ngai.webp", "img/ngai-vi-do-xoi.webp"],
    info: {
      "Thành phần": "Gạo nếp, ngải cứu tươi, nhân bùi.",
      "Cách dùng": "Ăn trực tiếp; ngon hơn khi hấp nóng lại.",
      "Bảo quản": "Nơi thoáng mát, dùng trong 2 ngày.",
    },
  },
  {
    id: "ngai-quy", name: "Ngải Quy", type: "Bánh quy ngải cứu", group: "an",
    desc: "Bánh quy giòn, màu xanh tự nhiên, mùi ngải nhẹ dễ ăn.",
    unit: "hộp 200g", price: 35000, img: "img/ngai-quy-khay-banh.webp",
    gallery: ["img/ngai-quy-khay-banh.webp", "img/ngai-quy-ban-banh.webp", "img/ngai-quy-nuong-banh.webp"],
    info: {
      "Thành phần": "Bột mì, bơ, đường, trứng, ngải cứu.",
      "Cách dùng": "Ăn vặt, dùng kèm trà.",
      "Bảo quản": "Đậy kín hộp sau khi mở, để nơi khô ráo.",
    },
  },
  {
    id: "ngai-thanh", name: "Ngải Thanh", type: "Nước súc miệng thảo dược", group: "cham-soc",
    desc: "Hơi thở thanh mát từ thảo mộc. Dùng súc miệng, không nuốt.",
    unit: "chai 250ml", price: 40000, img: "img/ngai-thanh-minh-hoa.svg",
    info: {
      "Thành phần": "Nước nấu ngải cứu, muối.",
      "Cách dùng": "Súc miệng 30 giây sau khi đánh răng rồi nhổ ra.",
      "Lưu ý": "Không nuốt. Trẻ nhỏ dùng cần người lớn hướng dẫn.",
    },
  },
  {
    id: "ngai-thu", name: "Ngải Thư", type: "Túi ngâm chân thảo dược", group: "thu-gian",
    desc: "Ngải cứu, gừng, sả, tía tô. Đôi chân ấm, giấc ngủ êm.",
    unit: "hộp 10 túi", price: 50000, img: "img/ngai-thu.webp",
    info: {
      "Thành phần": "Ngải cứu, gừng, sả, tía tô phơi khô.",
      "Cách dùng": "Thả 1 túi vào 2–3 lít nước nóng, chờ ấm vừa rồi ngâm chân 15–20 phút.",
      "Lưu ý": "Không ngâm khi chân có vết thương hở.",
    },
  },
  {
    id: "ngai-an", name: "Ngải An", type: "Gối ngải cứu thảo dược", group: "thu-gian",
    desc: "Gối êm thơm mùi ngải khô, giúp thư giãn trước giấc ngủ.",
    unit: "chiếc", price: 120000, img: "img/ngai-an-minh-hoa.svg",
    info: {
      "Thành phần": "Vỏ vải, ruột ngải cứu phơi khô.",
      "Cách dùng": "Dùng làm gối ngủ hoặc gối tựa.",
      "Bảo quản": "Để nơi khô ráo, thỉnh thoảng phơi nắng nhẹ.",
    },
  },
];
const COMBO = {
  id: "combo", name: "Giấc ngủ xanh", type: "Combo quà tặng", group: "thu-gian",
  desc: "Gối Ngải An + hộp túi ngâm chân Ngải Thư. Món quà ấm áp cho ông bà, bố mẹ.",
  unit: "Ngải An + Ngải Thư", price: 150000, oldPrice: 170000,
};
const SAFETY = "Phụ nữ có thai, đang cho con bú hoặc người đang điều trị bệnh nên hỏi ý kiến bác sĩ trước khi dùng.";

/* =========================================================
   Phần dưới không cần sửa
   ========================================================= */
const money = (n) => n.toLocaleString("vi-VN") + "đ";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ALL = [...PRODUCTS, COMBO];
const byId = (id) => ALL.find((p) => p.id === id);
const fullName = (p) => (p.id === "combo" ? "Combo " + p.name : p.name);
const isIllus = (src) => /\.svg$/i.test(src || ""); // ảnh .svg = ảnh minh hoạ, chưa phải ảnh thật
const icons = (el) => window.renderIcons && renderIcons(el);

// --- Liên kết Zalo / Facebook ---
const phone = (CONFIG.phone || CONFIG.zaloPhone).replace(/\D/g, "");
const links = {
  zalo: CONFIG.zaloPhone ? `https://zalo.me/${CONFIG.zaloPhone.replace(/\D/g, "")}` : "",
  facebook: CONFIG.facebookUrl,
  tel: phone ? `tel:${phone}` : "",
  mail: CONFIG.ownerEmail ? `mailto:${CONFIG.ownerEmail}` : "",
};
const LINK_NAMES = { zalo: "Zalo", facebook: "Facebook", tel: "số điện thoại", mail: "email" };
function bindLinks(root = document) {
  $$("[data-link]", root).forEach((a) => {
    if (a.dataset.bound) return; a.dataset.bound = 1;
    const url = links[a.dataset.link];
    if (url) a.href = url;
    else a.addEventListener("click", (e) => {
      e.preventDefault();
      toast(`Chưa cài đặt ${LINK_NAMES[a.dataset.link]} (sửa CONFIG trong script.js).`);
    });
  });
}
bindLinks();
const TEXT = {
  ...CONFIG,
  phoneDisplay: phone ? phone.replace(/(\d{4})(\d{3})(\d+)/, "$1 $2 $3") : "Số điện thoại: đang cập nhật",
  emailDisplay: CONFIG.ownerEmail || "Email: đang cập nhật",
};
$$("[data-text]").forEach((el) => { const v = TEXT[el.dataset.text]; if (typeof v === "string" && v) el.textContent = v; });
if (CONFIG.demoContent) $$("[data-demo]").forEach((el) => (el.hidden = false));
$("#year").textContent = new Date().getFullYear();

// --- Thông báo nhỏ ---
let toastTimer;
function toast(msg) {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

// --- Menu điện thoại: đóng khi bấm ra ngoài / Esc, khoá cuộn trang khi mở ---
const toggle = $(".nav-toggle"), nav = $(".nav");
function setNav(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  document.body.classList.toggle("nav-open", open);
}
const navOpen = () => nav.classList.contains("open");
toggle.addEventListener("click", () => setNav(!navOpen()));
$$(".nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
document.addEventListener("click", (e) => { if (navOpen() && !e.target.closest(".nav, .nav-toggle")) setNav(false); });
matchMedia("(min-width: 761px)").addEventListener("change", (e) => e.matches && setNav(false));
window.addEventListener("scroll", () => $(".site-header").classList.toggle("scrolled", scrollY > 10), { passive: true });

// --- Nút liên hệ nổi: một nút, bấm mở Zalo / Gọi điện ---
const fab = $("#contact-fab"), fabBtn = $("#fab-main"), fabMenu = $("#fab-menu");
function setFab(open) {
  fabMenu.hidden = !open;
  fabBtn.setAttribute("aria-expanded", open);
  fab.classList.toggle("open", open);
}
fabBtn.addEventListener("click", () => setFab(fabMenu.hidden));
document.addEventListener("click", (e) => { if (!fabMenu.hidden && !e.target.closest("#contact-fab")) setFab(false); });

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (navOpen()) { setNav(false); toggle.focus(); }
  if (!fabMenu.hidden) { setFab(false); fabBtn.focus(); }
});

// --- Thẻ sản phẩm + combo ---
const illusTag = `<span class="illus-tag">Ảnh minh hoạ</span>`;
$("#product-grid").innerHTML = PRODUCTS.map((p) => `
  <article class="product-card reveal${isIllus(p.img) ? " is-illustration" : ""}" data-group="${p.group}">
    <button class="product-img" data-detail="${p.id}" aria-label="Xem chi tiết ${p.name}">
      <img src="${p.img}" alt="${p.name} – ${p.type}" width="800" height="600" loading="lazy">
      ${isIllus(p.img) ? illusTag : ""}
      <span class="detail-hint"><i data-icon="eye"></i> Xem chi tiết</span>
    </button>
    <div class="product-body">
      <p class="product-type">${p.type}</p>
      <h3><button class="link-btn" data-detail="${p.id}">${p.name}</button></h3>
      <p>${p.desc}</p>
      <div class="product-foot">
        <span class="price">${money(p.price)}<small>${p.unit}</small></span>
        <button class="btn btn-small" data-buy="${p.id}" data-card-buy><i data-icon="shopping-cart"></i> Chọn mua</button>
      </div>
    </div>
  </article>`).join("") + `
  <article class="product-card combo-card reveal" data-group="${COMBO.group}">
    <div class="combo-art" aria-hidden="true">
      <img src="${byId("ngai-an").img}" alt="" width="800" height="600" loading="lazy"><img src="${byId("ngai-thu").img}" alt="" width="800" height="600" loading="lazy">
      <span class="combo-save">Tiết kiệm ${money(COMBO.oldPrice - COMBO.price)}</span>
    </div>
    <div class="product-body">
      <p class="product-type">${COMBO.type}</p>
      <h3>${COMBO.name}</h3>
      <p>${COMBO.desc}</p>
      <div class="product-foot">
        <span class="price"><span><s>${money(COMBO.oldPrice)}</s> ${money(COMBO.price)}</span><small>${COMBO.unit}</small></span>
        <button class="btn btn-small btn-gold" data-buy="combo" data-card-buy><i data-icon="gift"></i> Chọn combo</button>
      </div>
    </div>
  </article>`;

// Bộ lọc: nút bật/tắt (aria-pressed)
$$(".chip").forEach((chip) => chip.addEventListener("click", () => {
  $$(".chip").forEach((c) => { const on = c === chip; c.classList.toggle("active", on); c.setAttribute("aria-pressed", on); });
  const f = chip.dataset.filter;
  $$(".product-card").forEach((card) => { card.hidden = f !== "all" && card.dataset.group !== f; });
}));

// --- Cửa sổ chi tiết: ảnh phụ, chọn số lượng, đóng thì trả con trỏ về chỗ cũ ---
const dlg = $("#product-dialog"), dlgImg = $("#dlg-img"), dlgQty = $("#dlg-qty");
const GROUPS = { an: ["utensils", "Để ăn"], "cham-soc": ["droplets", "Chăm sóc"], "thu-gian": ["moon", "Thư giãn"] };
const INFO_ICONS = { "Thành phần": "leaf", "Cách dùng": "sparkles", "Bảo quản": "package-check", "Lưu ý": "circle-help" };
let lastFocus = null, dlgProduct = null;
const dlgN = () => Math.min(99, Math.max(1, parseInt(dlgQty.value, 10) || 1));
function syncDlgSum() { $("#dlg-sum").textContent = money(dlgN() * dlgProduct.price); }
function showDlgImg(src, fade) {
  $("#dlg-media").classList.toggle("is-illustration", isIllus(src));
  $$("#dlg-thumbs button").forEach((b) => b.setAttribute("aria-current", b.dataset.src === src));
  if (!fade) { dlgImg.src = src; return; }
  dlgImg.classList.add("swap");
  setTimeout(() => { dlgImg.src = src; dlgImg.classList.remove("swap"); }, 180);
}
function openDetail(id) {
  const p = byId(id);
  if (!p || !p.img) return;
  dlgProduct = p;
  lastFocus = document.activeElement;
  const pics = p.gallery && p.gallery.length ? p.gallery : [p.img];
  const thumbs = $("#dlg-thumbs");
  thumbs.hidden = pics.length < 2;
  thumbs.innerHTML = pics.map((src, k) =>
    `<button type="button" data-src="${src}" aria-label="Xem ảnh ${k + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("");
  dlgImg.alt = `${p.name} – ${p.type}`;
  showDlgImg(pics[0], false);
  const [gIcon, gName] = GROUPS[p.group] || [];
  $("#dlg-group").innerHTML = gIcon ? `<i data-icon="${gIcon}"></i> ${gName}` : "";
  $("#dlg-type").textContent = p.type;
  $("#dlg-title").textContent = p.name;
  $("#dlg-price").innerHTML = `${money(p.price)} <small>/ ${p.unit}</small>`;
  $("#dlg-desc").textContent = p.desc;
  $("#dlg-info").innerHTML = Object.entries(p.info || {}).map(([k, v]) => `
    <li><span class="dlg-info-icon"><i data-icon="${INFO_ICONS[k] || "leaf"}"></i></span><div><strong>${k}</strong><p>${v}</p></div></li>`).join("");
  $("#dlg-safety").textContent = SAFETY;
  dlgQty.value = 1; syncDlgSum();
  icons(dlg);
  dlg.showModal();
  $("#dlg-body").scrollTop = 0; dlg.scrollTop = 0;
}
// Đóng có hiệu ứng mờ dần
function closeDetail() {
  if (!dlg.open || dlg.classList.contains("closing")) return;
  dlg.classList.add("closing");
  setTimeout(() => { dlg.classList.remove("closing"); dlg.close(); }, 190);
}
$("#dlg-close").addEventListener("click", closeDetail);
dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDetail(); });
dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeDetail(); }); // phím Esc
dlg.addEventListener("close", () => {
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  lastFocus = null;
});
$("#dlg-thumbs").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-src]");
  if (b && b.getAttribute("aria-current") !== "true") showDlgImg(b.dataset.src, true);
});
$(".dlg-qty").addEventListener("click", (e) => {
  const b = e.target.closest("[data-dstep]");
  if (!b) return;
  dlgQty.value = Math.min(99, Math.max(1, dlgN() + Number(b.dataset.dstep)));
  syncDlgSum();
});
dlgQty.addEventListener("input", syncDlgSum);
dlgQty.addEventListener("blur", () => { dlgQty.value = dlgN(); syncDlgSum(); });
$("#dlg-buy").addEventListener("click", () => { addToOrder(dlgProduct.id, dlgN()); closeDetail(); });

// --- Form đặt hàng ---
const itemsBox = $("#order-items");
itemsBox.innerHTML = ALL.map((p) => `
  <div class="order-item is-zero" data-item="${p.id}">
    <label for="qty-${p.id}"><strong>${fullName(p)}</strong><small>${money(p.price)} / ${p.unit}</small></label>
    <div class="qty">
      <button type="button" data-step="-1" data-for="${p.id}" aria-label="Bớt ${p.name}">−</button>
      <input type="number" id="qty-${p.id}" name="${p.id}" min="0" max="99" value="0" inputmode="numeric">
      <button type="button" data-step="1" data-for="${p.id}" aria-label="Thêm ${p.name}">+</button>
    </div>
  </div>`).join("");

// Nút "Chọn mua" trên thẻ đổi thành "Đã thêm · n" khi sản phẩm đã có trong đơn
function syncBuyButtons() {
  $$("[data-card-buy]").forEach((b) => {
    if (!b.dataset.label) b.dataset.label = b.innerHTML;
    const n = qty(b.dataset.buy), state = n > 0 ? "n" + n : "0";
    if (b.dataset.state === state) return;
    b.dataset.state = state;
    b.classList.toggle("is-added", n > 0);
    if (n > 0) {
      b.innerHTML = `<i data-icon="check"></i> Đã thêm · ${n}`;
      b.setAttribute("aria-label", `Đã thêm ${n} ${fullName(byId(b.dataset.buy))} vào đơn, bấm để thêm nữa`);
    } else {
      b.innerHTML = b.dataset.label;
      b.removeAttribute("aria-label");
    }
    icons(b);
  });
}

let cartHasItems = false, orderVisible = false;
const qty = (id) => Math.min(99, Math.max(0, parseInt($(`#qty-${id}`).value, 10) || 0));
function updateTotal() {
  const total = ALL.reduce((s, p) => s + qty(p.id) * p.price, 0);
  const count = ALL.reduce((s, p) => s + qty(p.id), 0);
  $("#order-total").textContent = money(total);
  $("#cart-count").textContent = `${count} món`;
  $("#cart-total").textContent = money(total);
  $$(".order-item").forEach((row) => {
    const has = qty(row.dataset.item) > 0;
    row.classList.toggle("has-qty", has); row.classList.toggle("is-zero", !has);
  });
  if (count) $("#err-items").textContent = "";
  cartHasItems = count > 0;
  syncCartBar();
  syncBuyButtons();
  return total;
}
itemsBox.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]");
  if (!b) return;
  $(`#qty-${b.dataset.for}`).value = Math.min(99, Math.max(0, qty(b.dataset.for) + Number(b.dataset.step)));
  updateTotal();
});
itemsBox.addEventListener("input", updateTotal);

// Nút "Chọn mua" và "Xem chi tiết"
document.addEventListener("click", (e) => {
  const d = e.target.closest("[data-detail]");
  if (d) { if (d.tagName === "A") e.preventDefault(); return openDetail(d.dataset.detail); }
  const b = e.target.closest("[data-buy]");
  if (b) addToOrder(b.dataset.buy, 1);
});
function addToOrder(id, n) {
  const input = $(`#qty-${id}`);
  input.value = Math.min(99, qty(id) + n);
  updateTotal();
  const row = input.closest(".order-item");
  row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
  toast(`Đã thêm ${n > 1 ? n + " " : ""}${fullName(byId(id))} vào đơn`);
}

// --- Thanh giỏ hàng nổi: hiện khi có hàng và form đang khuất ---
const cartBar = $("#cart-bar");
function syncCartBar() {
  const show = cartHasItems && !orderVisible;
  cartBar.hidden = !show;
  document.body.classList.toggle("has-cart", show);
  document.body.classList.toggle("order-in-view", orderVisible);
}
new IntersectionObserver(([en]) => { orderVisible = en.isIntersecting; syncCartBar(); }, { threshold: 0.15 })
  .observe($("#dat-hang"));

// --- Kiểm tra từng ô, báo lỗi ngay dưới ô ---
const form = $("#order-form"), statusEl = $("#form-status"), submitBtn = $("#order-submit");
function showStatus(msg, kind) { statusEl.textContent = msg; statusEl.className = "form-status " + (kind || ""); }
// Cho phép gõ "0912 345 678", "0912.345.678", "+84 912 345 678"
function normPhone(v) {
  let d = v.replace(/[\s.\-()]/g, "");
  if (d.startsWith("+84")) d = "0" + d.slice(3);
  else if (/^84\d{9}$/.test(d)) d = "0" + d.slice(2);
  return d;
}
const RULES = {
  ho_ten: (v) => (v.trim() ? "" : "Vui lòng nhập họ và tên."),
  so_dien_thoai: (v) => (!v.trim() ? "Vui lòng nhập số điện thoại."
    : /^0\d{9}$/.test(normPhone(v)) ? "" : "Số điện thoại cần đủ 10 chữ số, bắt đầu bằng 0."),
  dia_chi: (v) => (v.trim() ? "" : "Vui lòng nhập địa chỉ nhận hàng."),
};
function checkField(name) {
  const input = form.elements[name], msg = RULES[name](input.value);
  $(`#err-${name}`).textContent = msg;
  if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  return !msg;
}
let triedSubmit = false;
Object.keys(RULES).forEach((name) => {
  const input = form.elements[name];
  input.addEventListener("blur", () => { if (triedSubmit || input.value.trim()) checkField(name); });
  input.addEventListener("input", () => { if (input.hasAttribute("aria-invalid")) checkField(name); });
});

// --- Gửi đơn ---
let lastSummary = "";
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  triedSubmit = true;
  const total = updateTotal();
  const chosen = ALL.filter((p) => qty(p.id) > 0);
  $("#err-items").textContent = chosen.length ? "" : "Bạn chưa chọn sản phẩm nào. Bấm dấu + để thêm.";
  const bad = Object.keys(RULES).filter((n) => !checkField(n));
  if (!chosen.length || bad.length) {
    showStatus("Đơn chưa đủ thông tin, bạn xem lại các mục báo đỏ nhé.", "error");
    (chosen.length ? form.elements[bad[0]] : $("#order-items [data-step='1']")).focus();
    return;
  }
  if (form._honey.value) return;
  if (!CONFIG.ownerEmail) return showStatus("Chưa cài email nhận đơn (sửa CONFIG trong script.js).", "error");

  const tel = normPhone(form.so_dien_thoai.value);
  const lines = chosen.map((p) => `- ${fullName(p)} x ${qty(p.id)} = ${money(p.price * qty(p.id))}`);
  const data = {
    "Họ tên": form.ho_ten.value.trim(),
    "Số điện thoại": tel,
    "Địa chỉ": form.dia_chi.value.trim(),
    "Sản phẩm": lines.join("; "),
    "Tổng tiền": money(total),
    "Ghi chú": form.ghi_chu.value.trim() || "(không)",
    _subject: `Đơn hàng mới Ngải xanh – ${form.ho_ten.value.trim()} – ${money(total)}`,
    _template: "table",
    _captcha: "false",
  };
  lastSummary = `ĐƠN HÀNG NGẢI XANH\n${lines.join("\n")}\nTổng: ${money(total)}\n\n${data["Họ tên"]} · ${tel}\n${data["Địa chỉ"]}` +
    (form.ghi_chu.value.trim() ? `\nGhi chú: ${form.ghi_chu.value.trim()}` : "");

  submitBtn.disabled = true;
  showStatus("Đang gửi đơn...", "");
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.ownerEmail)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === "false" || json.success === false) throw new Error(json.message || res.status);
    showDone();
  } catch (err) {
    showStatus("Gửi đơn chưa được. Bạn thử lại, hoặc nhắn Zalo cho chúng em nhé.", "error");
    console.error(err);
  } finally {
    submitBtn.disabled = false;
  }
});

function showDone() {
  $("#order-summary").textContent = lastSummary;
  form.hidden = true;
  $("#order-done").hidden = false;
  form.reset();
  $$("#order-items input").forEach((i) => (i.value = 0));
  showStatus("", "");
  triedSubmit = false;
  updateTotal();
  $("#order-done").scrollIntoView({ behavior: "smooth", block: "center" });
}
$("#new-order").addEventListener("click", () => { $("#order-done").hidden = true; form.hidden = false; });
$("#copy-zalo").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(lastSummary); toast("Đã sao chép đơn. Dán vào tin nhắn Zalo nhé!"); }
  catch { toast("Không sao chép được, bạn chụp màn hình đơn nhé."); }
  if (links.zalo) window.open(links.zalo, "_blank", "noopener");
});

// --- Đội ngũ, cảm nhận, footer (dữ liệu ở đầu file) ---
const initials = (n) => n.split(" ").slice(-1)[0][0];
$("#team-grid").innerHTML = TEAM.map((m) => `
  <li class="member reveal"><span class="avatar">${initials(m.name)}</span>
    <div><h3>${m.name}</h3><p><i data-icon="${m.icon}"></i> ${m.role}</p></div></li>`).join("");
const starRow = (n) => Array.from({ length: 5 }, (_, i) => `<i data-icon="star" class="${i < n ? "on" : "off"}"></i>`).join("");
$("#review-track").innerHTML = REVIEWS.map((r) => `
  <figure class="review reveal">
    <div class="stars" role="img" aria-label="${r.stars} trên 5 sao">${starRow(r.stars)}</div>
    <blockquote>“${r.text}”</blockquote>
    <figcaption><span class="avatar small" aria-hidden="true">${initials(r.name)}</span><span><strong>${r.name}</strong><br><small>${r.who}</small></span></figcaption>
  </figure>`).join("");
$("#footer-products").innerHTML = ALL.map((p) =>
  `<li><a href="#san-pham" ${p.id === "combo" ? "" : `data-detail="${p.id}"`}>${fullName(p)} – ${p.type.toLowerCase()}</a></li>`).join("");

// --- Slider đầu trang: tự chuyển 6 giây, dừng khi rê chuột / bấm nút tạm dừng ---
(function slider() {
  const root = $("#hero-slider"), slides = $$(".slide", root), dotsBox = $(".slider-dots", root), pauseBtn = $("#slider-pause");
  let i = 0, timer, paused = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) paused = true; // máy bật giảm chuyển động: không tự chuyển
  dotsBox.innerHTML = slides.map((_, k) => `<button role="tab" aria-label="Slide ${k + 1}"></button>`).join("");
  const dots = $$("button", dotsBox);
  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle("is-active", k === i); s.setAttribute("aria-hidden", k !== i); s.inert = k !== i; });
    dots.forEach((d, k) => d.setAttribute("aria-selected", k === i));
  }
  const stop = () => clearInterval(timer);
  const play = () => { stop(); if (!paused) timer = setInterval(() => go(i + 1), 6000); };
  function setPaused(p) {
    paused = p; root.classList.toggle("paused", p);
    pauseBtn.setAttribute("aria-label", p ? "Chạy tiếp slide" : "Tạm dừng slide");
    p ? stop() : play();
  }
  pauseBtn.addEventListener("click", () => setPaused(!paused));
  $(".prev", root).addEventListener("click", () => { go(i - 1); play(); });
  $(".next", root).addEventListener("click", () => { go(i + 1); play(); });
  dots.forEach((d, k) => d.addEventListener("click", () => { go(k); play(); }));
  root.addEventListener("mouseenter", stop); root.addEventListener("mouseleave", play);
  root.addEventListener("focusin", stop); root.addEventListener("focusout", play);
  let x0 = null;
  root.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  root.addEventListener("touchend", (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); play();
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
  go(0); setPaused(paused);
})();

// --- Menu tô sáng mục đang xem + thanh tiến độ đọc ---
(function scrollSpy() {
  const navLinks = $$(".nav [data-spy]");
  const sections = navLinks.map((a) => document.getElementById(a.dataset.spy)).filter(Boolean);
  const bar = $("#read-progress");
  function update() {
    const y = scrollY + 120;
    let current = "";
    [...sections].sort((a, b) => a.offsetTop - b.offsetTop).forEach((s) => { if (s.offsetTop <= y) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.spy === current));
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

icons();
bindLinks();
updateTotal();

// --- Hiệu ứng khi cuộn: hiện dần / trượt vào lần lượt từng khối, con số chạy ---
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function countUp(el) {
  const m = el.textContent.trim().match(/^(\d+)(.*)$/);
  if (!m || reduceMotion) return;
  const end = +m[1], suffix = m[2], t0 = performance.now(), dur = 1400;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = "0" + suffix;
  requestAnimationFrame(step);
}
const REVEAL_CLASSES = ["reveal", "reveal-left", "reveal-right", "reveal-zoom", "in"];
const io = new IntersectionObserver((entries) => {
  let k = 0; // các khối hiện cùng lúc sẽ nối đuôi nhau, cách 100ms
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, delay = Math.min(k++, 5) * 100;
    io.unobserve(el);
    el.style.transitionDelay = delay + "ms";
    el.classList.add("in");
    if (el.matches(".stat")) setTimeout(() => countUp($("strong", el)), delay);
    // Xong hiệu ứng thì bỏ class, để hiệu ứng rê chuột của thẻ trở lại bình thường
    setTimeout(() => { el.classList.remove(...REVEAL_CLASSES); el.style.transitionDelay = ""; }, 900 + delay);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => io.observe(el));
