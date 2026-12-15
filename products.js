/* =========================================================
   商品数据文件：以后只改这个文件，不用动 index.html
   改完保存并重新上传到 GitHub，并把 index.html 里 ?v= 数字加 1
   ---------------------------------------------------------
   每个商品字段说明：
   code     商品编号（页面图片下方第一行显示）
   category 商品分类（左侧分类栏会自动按这个生成，可自己起名）
   img      图片路径，对应 images 文件夹里的文件名
   name     商品名称
   spec     规格 / 型号
   desc     商品简介（可留空 ""，卡片上就不显示这一行）
   price    参考价（只填数字，如 99.00）
   unit     计价单位（件 / 台 / 套 / 箱…）
   oldPrice 原价，填了数字就自动进入“促销专区”，不要促销就留 ""
   tag      角标：含“热销”或“爆款”会自动进入“爆款推荐”，如“新品”
   ========================================================= */

const SHOP = {
  title: "商品展示与报价",      // 页面顶部大标题，可改成你的店名
  slogan: "品质商品 · 实时报价 · 点击图片可放大查看"
};

const PRODUCTS = [
  {
    code: "SP-001",
    category: "教学仪器",
    img: "images/p01.jpg",
    name: "普通光学显微镜",
    spec: "规格：A型 / 标准款",
    desc: "结构清晰、成像稳定，适合中小学生物课堂演示与学生实验。",
    price: "99.00",
    unit: "台",
    oldPrice: "129.00",
    tag: "热销"
  },
  {
    code: "SP-002",
    category: "教学仪器",
    img: "images/p02.jpg",
    name: "普通光学显微镜",
    spec: "规格：B型 / 升级款",
    desc: "升级光学镜头，调焦顺滑，带 LED 光源，长时间使用不疲劳。",
    price: "159.00",
    unit: "台",
    oldPrice: "",
    tag: "新品"
  },
  {
    code: "SP-003",
    category: "生物模型",
    img: "images/p03.jpg",
    name: "种子结构放大模型",
    spec: "规格：C型 / 经济款",
    desc: "双子叶种子结构立体放大，剖面标注清晰，便于课堂讲解。",
    price: "79.00",
    unit: "件",
    oldPrice: "99.00",
    tag: ""
  },
  {
    code: "SP-004",
    category: "生物模型",
    img: "images/p04.jpg",
    name: "种子结构解剖模型",
    spec: "规格：D型 / 标准款",
    desc: "可拆分结构，直观展示胚根、胚芽、子叶等各部分组成。",
    price: "219.00",
    unit: "件",
    oldPrice: "",
    tag: ""
  },
  {
    code: "SP-005",
    category: "生物模型",
    img: "images/p05.jpg",
    name: "叶片结构立体模型",
    spec: "规格：E型 / 套装",
    desc: "表皮、叶肉、叶脉分层呈现，套装含多个视角模型。",
    price: "359.00",
    unit: "套",
    oldPrice: "429.00",
    tag: "爆款"
  },
  {
    code: "SP-006",
    category: "教学挂图",
    img: "images/p06.jpg",
    name: "花的结构教学挂图",
    spec: "规格：F型 / 覆膜款",
    desc: "铜版纸双面覆膜，防水耐用，标注准确，适合长期张贴。",
    price: "129.00",
    unit: "件",
    oldPrice: "",
    tag: ""
  },
  {
    code: "SP-007",
    category: "教学挂图",
    img: "images/p07.jpg",
    name: "叶片结构教学挂图",
    spec: "规格：G型 / 加大款",
    desc: "加大尺寸，后排学生也能看清，色彩还原真实。",
    price: "189.00",
    unit: "件",
    oldPrice: "219.00",
    tag: "热销"
  },
  {
    code: "SP-008",
    category: "教学挂图",
    img: "images/p08.jpg",
    name: "生态系统示意图",
    spec: "规格：H型 / 标准款",
    desc: "食物链与物质循环关系一图呈现，配套课堂讲解。",
    price: "259.00",
    unit: "件",
    oldPrice: "",
    tag: "新品"
  },
  {
    code: "SP-009",
    category: "教学挂图",
    img: "images/p09.jpg",
    name: "植物生命周期挂图",
    spec: "规格：I型 / 箱装",
    desc: "箱装整套共 10 张，覆盖植物生长全过程，适合实验室配置。",
    price: "499.00",
    unit: "箱",
    oldPrice: "599.00",
    tag: "爆款"
  },
  {
    code: "SP-010",
    category: "教学仪器",
    img: "images/p10.jpg",
    name: "显微镜旗舰套装",
    spec: "规格：J型 / 旗舰款",
    desc: "主机加多组物镜、玻片与工具，一步配齐整学期实验需求。",
    price: "699.00",
    unit: "套",
    oldPrice: "",
    tag: ""
  }
];
