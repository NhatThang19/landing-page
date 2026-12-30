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
  school: "Trường THCS Kha Sơn 2",
  hours: "7:00 – 21:00 hằng ngày",
  contest: "Dự án Khởi nghiệp học sinh Trường THCS Kha Sơn 2",
  teamIntro: "Năm bạn học sinh lớp 9A1 Trường THCS Kha Sơn 2, cùng nghiên cứu, thử nghiệm và chế biến cây ngải cứu quê nhà thành 5 sản phẩm xanh.",
  teacherLine: "Giáo viên hướng dẫn: Cô Dương Thị Huyền · Cô Nguyễn Kim Huệ",
  advisorLine: "Cố vấn khoa học (Nước súc miệng): TS. Nguyễn Văn Trung – Nguyên giảng viên Khoa Hoá học, Trường ĐHSP Thái Nguyên",
  // true: hiện nhãn "Nội dung minh hoạ" ở riêng phần Cảm nhận khách hàng.
  // Đổi thành false khi đã thay REVIEWS bằng phản hồi thật của khách.
  demoReviews: true,
};

/* ĐỘI NGŨ CHÍNH THỨC – Lớp 9A1, Trường THCS Kha Sơn 2 */
const TEAM = [
  { name: "Sái Chí Dũng", role: "Lớp 9A1 · Chưng cất nước súc miệng Ngải Thanh", icon: "flask-conical" },
  { name: "Đào Quang Thái", role: "Lớp 9A1 · Nguyên liệu & cuốn nhang Ngải Hương", icon: "flame" },
  { name: "Đỗ Quỳnh Phương", role: "Lớp 9A1 · Chế biến bánh dày Ngải Vị", icon: "utensils" },
  { name: "Dương Minh Tâm", role: "Lớp 9A1 · Phối trộn túi ngâm chân Ngải Thư", icon: "footprints" },
  { name: "Phạm Ngô Trường Hải", role: "Lớp 9A1 · Hoàn thiện gối thảo mộc Ngải An", icon: "bed-double" },
];

/* CẢM NHẬN KHÁCH HÀNG – NỘI DUNG MINH HOẠ, thay bằng nhận xét thật trước khi dự thi */
const REVIEWS = [
  { name: "Cô Mai", who: "Phụ huynh lớp 9A1", stars: 5, text: "Bánh dày nếp cái hoa vàng dẻo mịn, thơm mùi ngải non mà không hề bị đắng, nhân lạc vừng đường đỏ rất bùi." },
  { name: "Bác Thành", who: "Xã Kha Sơn", stars: 5, text: "Tối nào cũng thả 1 gói Ngải Thư vào nước nóng ngâm chân, hương sả gừng lá lốt ấm áp giúp ngủ ngon hơn hẳn." },
  { name: "Chú Hùng", who: "Phú Bình", stars: 5, text: "Nhang ngải cứu Ngải Hương cuốn giấy bản cháy đều hơn 2 tiếng, thơm dịu mùi ngải và sả, rất dễ chịu." },
  { name: "Chị Hương", who: "Thái Nguyên", stars: 5, text: "Mua combo Giấc ngủ xanh tặng mẹ, mẹ rất ưng chiếc gối thơm nhẹ mùi ngải cứu, đinh lăng, quế hồi." },
];

/* Danh sách 5 sản phẩm chuẩn hồ sơ dự thi: sửa giá, mô tả, ảnh, công thức và quy trình tại đây. */
const PRODUCTS = [
  {
    id: "ngai-thanh",
    name: "Ngải Thanh",
    type: "Nước súc miệng ngải cứu chưng cất",
    group: "cham-soc",
    icon: "flask-conical",
    desc: "Chưng cất lôi cuốn hơi nước 7–8 giờ qua 3 ống sinh hàn từ ngải cứu, trà xanh, trầu không tươi dưới sự hướng dẫn của TS. Nguyễn Văn Trung.",
    unit: "chai 250ml",
    price: 40000,
    img: "img/ngai-thanh-chung-cat.webp",
    gallery: [
      "img/ngai-thanh-chung-cat.webp",
      "img/ngai-thanh-dong-chai.webp",
      "img/ngai-thanh-so-che.webp",
      "img/ngai-thanh-noi-33l.webp",
      "img/ngai-thanh-phong-lab.webp",
    ],
    formulaNote: "Mẻ chưng cất nồi 33L + 15L nước trong 7–8 giờ thu 13–15L dịch chiết, pha nước muối bão hòa tỷ lệ 40 ml / 1 lít.",
    formula: [
      { label: "Trầu không tươi", amount: "3,5 kg", pct: 37, color: "#3B5E31" },
      { label: "Ngải cứu tươi", amount: "3,0 kg", pct: 31.5, color: "#5F8D4E" },
      { label: "Trà xanh tươi", amount: "3,0 kg", pct: 31.5, color: "#8DB580" },
    ],
    steps: [
      {
        title: "1. Sơ chế thảo dược tươi",
        desc: "Chuẩn bị 3,0 kg ngải cứu tươi, 3,0 kg trà xanh tươi và 3,5 kg trầu không tươi; rửa sạch kỹ rồi băm nhỏ.",
        img: "img/ngai-thanh-so-che.webp",
      },
      {
        title: "2. Lắp đặt nồi chưng cất 33L",
        desc: "Cho toàn bộ thảo dược vào nồi 33 lít, thêm 15 lít nước sạch, đặt lên bếp và kết nối bộ chưng cất.",
        img: "img/ngai-thanh-noi-33l.webp",
      },
      {
        title: "3. Chưng cất 7–8 giờ qua 3 ống sinh hàn",
        desc: "Đun sôi thoát hơi, xả nước làm lạnh qua hệ thống 3 ống sinh hàn, hạ lửa vừa trong 7–8 giờ thu 13–15 lít nước súc miệng.",
        img: "img/ngai-thanh-chung-cat.webp",
      },
      {
        title: "4. Phối nước muối bão hòa & đóng chai",
        desc: "Pha nước muối bão hòa tỷ lệ 40 ml cho mỗi 1 lít nước súc miệng (600 ml cho 15 lít), chiết rót đóng chai và dán nhãn.",
        img: "img/ngai-thanh-dong-chai.webp",
      },
    ],
    info: {
      "Thành phần": "Dịch chưng cất từ ngải cứu tươi (3,0 kg), trà xanh tươi (3,0 kg), trầu không tươi (3,5 kg) và nước muối bão hòa (40 ml/lít).",
      "Cố vấn khoa học": "TS. Nguyễn Văn Trung – Nguyên giảng viên Khoa Hoá học, Trường ĐH Sư phạm Thái Nguyên.",
      "Cách dùng": "Súc miệng 30 giây sau khi đánh răng rồi nhổ ra.",
      "Lưu ý": "Không nuốt. Trẻ nhỏ dùng cần có người lớn hướng dẫn.",
    },
  },
  {
    id: "ngai-thu",
    name: "Ngải Thư",
    type: "Túi ngâm chân thảo dược 6 vị",
    group: "thu-gian",
    icon: "footprints",
    desc: "Phối trộn chuẩn 6 thảo mộc sấy khô 60°C trong 36–48 giờ: ngải cứu, muối rang, sả, lá lốt, hương nhu và gừng già.",
    unit: "túi 20 gói × 20g",
    price: 65000,
    img: "img/ngai-thu.webp",
    gallery: [
      "img/ngai-thu.webp",
      "img/ngai-thu-5-met-thao-moc.webp",
      "img/ngai-thu-la-lot.webp",
      "img/ngai-thu-huong-nhu.webp",
      "img/ngai-thu-muoi-rang.webp",
    ],
    formulaNote: "Định lượng chuẩn 20 gam/túi lọc (20 gói/túi lớn). Sấy khô 60°C trong 36–48 giờ, thái nhỏ 2–3 cm.",
    formula: [
      { label: "Ngải cứu", amount: "6g (30%)", pct: 30, color: "#3B5E31" },
      { label: "Muối ăn rang", amount: "4g (20%)", pct: 20, color: "#B89B72" },
      { label: "Sả khô", amount: "3g (15%)", pct: 15, color: "#D9A441" },
      { label: "Lá lốt", amount: "3g (15%)", pct: 15, color: "#5F8D4E" },
      { label: "Hương nhu", amount: "2g (10%)", pct: 10, color: "#7B9E6B" },
      { label: "Gừng già", amount: "2g (10%)", pct: 10, color: "#C87D32" },
    ],
    steps: [
      {
        title: "1. Sơ chế & sấy khô 60°C (36–48 giờ)",
        desc: "Rửa sạch ngải cứu, lá lốt, hương nhu; thái lát mỏng gừng già và sả rồi phơi/sấy khô 60°C, cắt nhỏ 2–3 cm; rang vàng nghiền nhỏ muối ăn.",
        img: "img/ngai-thu-5-met-thao-moc.webp",
      },
      {
        title: "2. Cân đo & phối trộn 6 vị chuẩn tỷ lệ",
        desc: "Phối trộn đều theo công thức 20g/túi lọc: Ngải cứu 6g (30%), Muối rang 4g (20%), Sả 3g (15%), Lá lốt 3g (15%), Hương nhu 2g (10%), Gừng 2g (10%).",
        img: "img/ngai-thu-muoi-rang.webp",
      },
      {
        title: "3. Đóng túi lọc 20 gói & hướng dẫn ngâm",
        desc: "Đóng 20 gói túi lọc vào túi zip chống ẩm. Khi dùng thả 1 gói vào 1–2 lít nước > 90°C ủ 10 phút rồi pha ấm 40°C–50°C ngâm ngập bàn chân.",
        img: "img/ngai-thu.webp",
      },
    ],
    info: {
      "Thành phần": "Ngải cứu 30% (6g), muối ăn rang 20% (4g), sả 15% (3g), lá lốt 15% (3g), hương nhu 10% (2g), gừng già 10% (2g).",
      "Cách dùng": "Thả 1 túi lọc vào 1–2 lít nước > 90°C khoảng 10 phút (hoặc đun sôi), pha thêm nước mát đến 40°C–50°C rồi ngâm ngập bàn chân.",
      "Bảo quản": "Nơi khô ráo, thoáng mát, tránh ẩm mốc.",
      "Lưu ý": "Không ngâm khi chân có vết thương hở.",
    },
  },
  {
    id: "ngai-an",
    name: "Ngải An",
    type: "Gối ngải cứu thảo mộc 4 vị",
    group: "thu-gian",
    icon: "bed-double",
    desc: "Ruột gối phối trộn cân bằng 4 thảo mộc khô: 50% ngải cứu, 40% lá đinh lăng, 5% quế và 5% hoa hồi thơm dịu, êm ái.",
    unit: "chiếc",
    price: 120000,
    img: "img/ngai-an-thanh-pham.webp",
    gallery: [
      "img/ngai-an-thanh-pham.webp",
      "img/ngai-an-can-dinh-luong.webp",
      "img/ngai-an-que-hoi.webp",
      "img/nhom-5-san-pham.webp",
    ],
    formulaNote: "Thảo mộc phơi/sấy khô hoàn toàn, băm kích thước 2–5 cm tạo độ êm phồng và lưu hương thảo mộc lâu dài.",
    formula: [
      { label: "Ngải cứu khô", amount: "50%", pct: 50, color: "#3B5E31" },
      { label: "Lá đinh lăng", amount: "40%", pct: 40, color: "#6E9A5B" },
      { label: "Quế khô", amount: "5%", pct: 5, color: "#B86B2B" },
      { label: "Hoa hồi", amount: "5%", pct: 5, color: "#7A4424" },
    ],
    steps: [
      {
        title: "1. Thu hái & phơi sấy thảo mộc",
        desc: "Chọn ngải cứu và lá đinh lăng loại bỏ lá úa, rửa sạch để ráo; làm sạch quế và hoa hồi rồi phơi hoặc sấy khô hoàn toàn.",
        img: "img/ngai-an-que-hoi.webp",
      },
      {
        title: "2. Băm 2–5 cm & phối trộn chuẩn tỷ lệ",
        desc: "Băm thảo mộc khô kích thước 2–5 cm, cân định lượng theo tỷ lệ 50% ngải cứu : 40% đinh lăng : 5% quế : 5% hoa hồi, dàn đều vào ruột gối và khâu kín.",
        img: "img/ngai-an-can-dinh-luong.webp",
      },
      {
        title: "3. Lồng vỏ & kiểm tra hoàn thiện",
        desc: "Lồng ruột gối vào vỏ vải đã thiết kế (mẫu gối ngủ hoặc gối cổ chữ U), kiểm tra đường may, độ phồng và mùi hương trước khi đóng gói.",
        img: "img/ngai-an-thanh-pham.webp",
      },
    ],
    info: {
      "Thành phần": "Ngải cứu khô 50%, lá đinh lăng 40%, quế 5%, hoa hồi 5%; vỏ vải mềm thoáng.",
      "Cách dùng": "Dùng làm gối ngủ, gối kê cổ chữ U hoặc gối tựa giúp thư giãn.",
      "Bảo quản": "Để nơi khô ráo, thỉnh thoảng phơi nắng nhẹ để giữ mùi thơm và tránh ẩm.",
    },
  },
  {
    id: "ngai-huong",
    name: "Ngải Hương",
    type: "Nhang ngải cứu giấy bản",
    group: "thu-gian",
    icon: "flame",
    desc: "Điếu nhang kích thước 20 × 1,8 cm cuốn thủ công bằng giấy bản từ 80% bột ngải cứu, cháy đều 2–3 giờ/que.",
    unit: "hộp 10 que",
    price: 45000,
    img: "img/ngai-huong-cuon-nhang.webp",
    gallery: [
      "img/ngai-huong-cuon-nhang.webp",
      "img/ngai-huong-bot-ngai.webp",
      "img/nhom-5-san-pham.webp",
    ],
    formulaNote: "Kích thước 20 cm × 1,8 cm, cuốn giấy bản lõi hơi xốp giúp cháy liên tục 2–3 giờ/que (đóng gói 10 que).",
    formula: [
      { label: "Bột ngải cứu khô", amount: "80%", pct: 80, color: "#4F7942" },
      { label: "Bột than hoa", amount: "15%", pct: 15, color: "#524E4A" },
      { label: "Bột sả", amount: "5%", pct: 5, color: "#D9A441" },
    ],
    steps: [
      {
        title: "1. Phơi sấy & nghiền bột ngải cứu mịn",
        desc: "Thu hái ngải cứu tươi, loại bỏ tạp chất, rửa sạch để ráo rồi phơi hoặc sấy khô hoàn toàn và nghiền thành bột nhỏ mịn.",
        img: "img/ngai-huong-bot-ngai.webp",
      },
      {
        title: "2. Phối trộn 80:15:5 & cuốn giấy bản",
        desc: "Trộn bột ngải cứu : bột than hoa : bột sả theo tỷ lệ 80 : 15 : 5. Dùng giấy bản cuốn kích thước 20 × 1,8 cm, dàn đều bột và tránh nén quá chặt để lõi xốp dễ cháy đều.",
        img: "img/ngai-huong-cuon-nhang.webp",
      },
      {
        title: "3. Kiểm tra độ cháy & đóng gói 10 que",
        desc: "Kiểm tra độ chặt và khả năng cháy liên tục 2–3 giờ/que, đóng hộp mỗi gói 10 que nhang và dán nhãn thương hiệu.",
        img: "img/nhom-5-san-pham.webp",
      },
    ],
    info: {
      "Thành phần": "Bột ngải cứu khô 80%, bột than hoa 15%, bột sả 5%, giấy bản cuốn tự nhiên.",
      "Quy cách": "Hộp 10 que nhang (kích thước 20 cm × 1,8 cm), mỗi que cháy liên tục 2–3 giờ.",
      "Cách dùng": "Đốt đầu que nhang đặt trên đĩa chịu nhiệt ở nơi thoáng khí để xông ấm không gian, khử mùi ẩm mốc và thư giãn.",
      "Bảo quản": "Đậy kín hộp ở nơi khô ráo, tránh ẩm ướt.",
    },
  },
  {
    id: "ngai-vi",
    name: "Ngải Vị",
    type: "Bánh dày ngải cứu nếp cái hoa vàng",
    group: "an",
    icon: "utensils",
    desc: "Nếp cái hoa vàng đồ xôi giã tay cùng ngải cứu non theo tỷ lệ 1 kg : 800 g, nhân lạc vừng rang quyện đường đỏ, lót lá chuối.",
    unit: "hộp 5 chiếc",
    price: 30000,
    img: "img/ngai-vi-banh.webp",
    gallery: [
      "img/ngai-vi-banh.webp",
      "img/ngai-vi-banh-cat.webp",
      "img/ngai-vi-gia-banh.webp",
      "img/ngai-vi-boc-nhan.webp",
      "img/ngai-vi-luoc-ngai.webp",
      "img/ngai-vi-do-xoi.webp",
    ],
    formulaNote: "Tỷ lệ vỏ bánh: 1,0 kg gạo nếp cái hoa vàng : 800 g lá & ngọn ngải cứu non tươi (luộc 15–20 phút giữ sắc xanh, giảm vị đắng).",
    formula: [
      { label: "Gạo nếp cái hoa vàng", amount: "1,0 kg", pct: 55.5, color: "#D9A441" },
      { label: "Lá & ngọn ngải non", amount: "800 g", pct: 44.5, color: "#3B5E31" },
    ],
    steps: [
      {
        title: "1. Ngâm nếp 6–8 giờ & luộc ngải non",
        desc: "Vo sạch và ngâm gạo nếp cái hoa vàng 6–8 tiếng. Chọn lá và ngọn ngải cứu non (800g/1kg nếp), rửa sạch, luộc 15–20 phút cho bớt đắng giữ màu xanh rồi vắt ráo thái nhỏ.",
        img: "img/ngai-vi-vo-gao-rua-ngai.webp",
      },
      {
        title: "2. Làm nhân lạc, vừng đường đỏ",
        desc: "Rang chín thơm lạc (đậu phộng) và mè/vừng, giã dập vừa tới; đun chảy đường đỏ với ít nước rồi đảo đều cho nhân quyện bùi thơm.",
        img: "img/ngai-vi-gia-nhan.webp",
      },
      {
        title: "3. Đồ xôi chín & giã tay truyền thống",
        desc: "Đồ xôi cách thủy đến khi hạt nếp chín dẻo bóng. Khi xôi còn nóng, trộn đều lá ngải cứu vào và giã nhanh tay đến khi quyện mịn dẻo quánh.",
        img: "img/ngai-vi-gia-banh.webp",
      },
      {
        title: "4. Nặn bánh, bọc nhân & lót lá chuối",
        desc: "Đeo găng tay, ngắt từng phần bột xôi ngải cứu còn ấm, dàn nhẹ, đặt nhân lạc vừng đường đỏ vào giữa, bọc kín nặn tròn dẹt và lót lá chuối tươi.",
        img: "img/ngai-vi-boc-nhan.webp",
      },
    ],
    info: {
      "Thành phần": "Gạo nếp cái hoa vàng (1,0 kg), lá và ngọn ngải cứu non tươi (800 g), nhân lạc, mè/vừng rang và đường đỏ.",
      "Cách dùng": "Ăn trực tiếp; ngon hơn khi hấp nóng hoặc làm ấm nhẹ trước khi thưởng thức.",
      "Bảo quản": "Không chất bảo quản, để nơi thoáng mát và dùng ngon nhất trong 2 ngày.",
    },
  },
];

const COMBO = {
  id: "combo",
  name: "Giấc ngủ xanh",
  type: "Combo quà tặng",
  group: "thu-gian",
  desc: "Gối thảo mộc 4 vị Ngải An + Túi lớn 20 gói ngâm chân Ngải Thư. Món quà ấm áp cho ông bà, bố mẹ.",
  unit: "Ngải An + Ngải Thư (20 gói)",
  price: 165000,
  oldPrice: 185000,
};

const SAFETY = "Phụ nữ có thai, đang cho con bú hoặc người đang điều trị bệnh nên hỏi ý kiến bác sĩ trước khi dùng. Sản phẩm thảo dược hỗ trợ chăm sóc và thư giãn, không thay thế thuốc chữa bệnh.";

/* =========================================================
   Phần dưới không cần sửa
   ========================================================= */
const money = (n) => n.toLocaleString("vi-VN") + "đ";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ALL = [...PRODUCTS, COMBO];
const byId = (id) => ALL.find((p) => p.id === id);
const fullName = (p) => (p.id === "combo" ? "Combo " + p.name : p.name);
const isIllus = (src) => /\.svg$/i.test(src || "");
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
if (CONFIG.demoReviews) $$("[data-demo-reviews]").forEach((el) => (el.hidden = false));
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
      <span class="detail-hint"><i data-icon="eye"></i> Xem công thức & chi tiết</span>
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

// --- Khu vực Tab Quy trình & Biểu đồ Tỷ lệ Công thức 5 Sản phẩm ---
function renderFormulaHtml(p, compact = false) {
  if (!p.formula || !p.formula.length) return "";
  const segs = p.formula.map((f) =>
    `<span class="formula-seg" style="--w:${f.pct}%;--c:${f.color}" title="${f.label}: ${f.amount}"></span>`
  ).join("");
  const legend = p.formula.map((f) =>
    `<li><span class="formula-dot" style="--c:${f.color}" aria-hidden="true"></span><strong>${f.label}</strong><span>${f.amount}</span></li>`
  ).join("");
  return `
    <div class="formula-box${compact ? " is-compact" : ""}">
      <div class="formula-head">
        <strong><i data-icon="scale"></i> Tỷ lệ công thức ${p.name}</strong>
        ${p.formulaNote ? `<p>${p.formulaNote}</p>` : ""}
      </div>
      <div class="formula-bar" role="img" aria-label="Biểu đồ tỷ lệ thành phần ${p.name}">${segs}</div>
      <ul class="formula-legend">${legend}</ul>
    </div>`;
}

(function initProcessTabs() {
  const tabsBox = $("#process-tabs"), panel = $("#process-panel");
  if (!tabsBox || !panel) return;
  tabsBox.innerHTML = PRODUCTS.map((p, idx) => `
    <button type="button" class="process-tab" role="tab" id="ptab-${p.id}"
      aria-controls="process-panel" aria-selected="${idx === 0}" tabindex="${idx === 0 ? 0 : -1}" data-pid="${p.id}">
      <i data-icon="${p.icon || "leaf"}"></i><span>${p.name}</span>
    </button>`).join("");
  const tabBtns = $$(".process-tab", tabsBox);

  function showProcess(id) {
    const p = byId(id);
    if (!p) return;
    tabBtns.forEach((b) => {
      const on = b.dataset.pid === id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `ptab-${id}`);
    const cols = p.steps.length === 3 ? 3 : 4;
    panel.innerHTML = `
      <div class="process-panel-inner">
        ${renderFormulaHtml(p, false)}
        <ol class="process-grid" data-cols="${cols}">
          ${p.steps.map((s) => `
            <li>
              <img src="${s.img}" alt="${s.title} – ${p.name}" width="800" height="600" loading="lazy">
              <h3>${s.title}</h3>
              <p>${s.desc}</p>
            </li>`).join("")}
        </ol>
        <div class="process-cta">
          <p><strong>${p.name}</strong> · ${p.type} — <span>${money(p.price)} / ${p.unit}</span></p>
          <div class="process-cta-actions">
            <button type="button" class="btn btn-small btn-ghost" data-detail="${p.id}"><i data-icon="eye"></i> Xem chi tiết</button>
            <button type="button" class="btn btn-small" data-buy="${p.id}"><i data-icon="shopping-cart"></i> Thêm vào đơn</button>
          </div>
        </div>
      </div>`;
    icons(panel);
  }

  tabsBox.addEventListener("click", (e) => {
    const b = e.target.closest(".process-tab");
    if (b) showProcess(b.dataset.pid);
  });
  tabsBox.addEventListener("keydown", (e) => {
    const idx = tabBtns.indexOf(document.activeElement);
    if (idx < 0) return;
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % tabBtns.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + tabBtns.length) % tabBtns.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabBtns.length - 1;
    else return;
    e.preventDefault();
    tabBtns[next].focus();
    showProcess(tabBtns[next].dataset.pid);
  });

  showProcess(PRODUCTS[0].id);
})();

// --- Cửa sổ chi tiết: ảnh phụ, tỷ lệ công thức, chọn số lượng ---
const dlg = $("#product-dialog"), dlgImg = $("#dlg-img"), dlgQty = $("#dlg-qty");
const GROUPS = { an: ["utensils", "Ẩm thực"], "cham-soc": ["droplets", "Chăm sóc"], "thu-gian": ["moon", "Thư giãn & Không gian"] };
const INFO_ICONS = {
  "Thành phần": "leaf",
  "Cố vấn khoa học": "award",
  "Quy cách": "package-check",
  "Cách dùng": "sparkles",
  "Bảo quản": "package-check",
  "Lưu ý": "circle-help",
};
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
  const formulaEl = $("#dlg-formula");
  if (p.formula && p.formula.length) {
    formulaEl.innerHTML = renderFormulaHtml(p, true);
    formulaEl.hidden = false;
  } else {
    formulaEl.innerHTML = "";
    formulaEl.hidden = true;
  }
  $("#dlg-info").innerHTML = Object.entries(p.info || {}).map(([k, v]) => `
    <li><span class="dlg-info-icon"><i data-icon="${INFO_ICONS[k] || "leaf"}"></i></span><div><strong>${k}</strong><p>${v}</p></div></li>`).join("");
  $("#dlg-safety").textContent = SAFETY;
  dlgQty.value = 1; syncDlgSum();
  icons(dlg);
  dlg.showModal();
  $("#dlg-body").scrollTop = 0; dlg.scrollTop = 0;
}
function closeDetail() {
  if (!dlg.open || dlg.classList.contains("closing")) return;
  dlg.classList.add("closing");
  setTimeout(() => { dlg.classList.remove("closing"); dlg.close(); }, 190);
}
$("#dlg-close").addEventListener("click", closeDetail);
dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDetail(); });
dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeDetail(); });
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
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) paused = true;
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
  let k = 0;
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, delay = Math.min(k++, 5) * 100;
    io.unobserve(el);
    el.style.transitionDelay = delay + "ms";
    el.classList.add("in");
    if (el.matches(".stat")) setTimeout(() => countUp($("strong", el)), delay);
    setTimeout(() => { el.classList.remove(...REVEAL_CLASSES); el.style.transitionDelay = ""; }, 900 + delay);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => io.observe(el));
