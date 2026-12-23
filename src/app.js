const icons = [
  "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10",
  "M3 3h7v6H3z M14 15h7v6h-7z M6 9v9h8 M14 5h6v5 M17 7l3 3 3-3",
  "M4 8V4h4 M16 4h4v4 M20 16v4h-4 M8 20H4v-4 M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  "M3 4h18v13H3z M8 21h8 M12 17v4 M7 9h4 M7 12h8",
  "M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6 M3 12C3 17 21 17 21 12",
  "M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4 M5 16v-4h14v4",
  "M5 2h10l4 4v16H5z M14 2v5h5 M9 12h6 M9 16h6",
  "M5 4h14v18H5z M9 2h6v4H9z M8 13l3 3 5-6",
  "M2 12h3l2-6 4 13 3-16 3 13 2-4h3",
  "M3 5h18v14H3z M7 5v5 M11 5v3 M15 5v5 M19 5v3",
  "M4 5h16v14H4z M8 9h8v6H8z M8 2v3 M16 2v3 M8 19v3 M16 19v3",
  "M5 12l5 5L20 7",
];
const icon = (i, w = 19) =>
  '<svg width="' +
  w +
  '" height="' +
  w +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  icons[i] +
  '"/></svg>';
const names = [
    "项目总览",
    "产品解构",
    "产业流程",
    "缺陷字典",
    "检测设备",
    "数据资产",
    "部署架构",
    "PRD 规格书",
    "测试与验收",
  ],
  titles = [
    "工业产品多模态智能质检",
    "母胎产品与业务解构",
    "生产与质检流程",
    "缺陷字典与检测方法",
    "检测设备与接口清单",
    "数据集资产台账",
    "系统部署架构",
    "产品需求与接口规格",
    "测试与验收计划",
  ];
const subtitles = [
  "以水泵总成为例，查看从零件检测到整机放行的全过程。",
  "对标产品、适用场景与七类岗位的职责",
  "按生产阶段查看岗位交接、异常处置与质量追溯。",
  "按缺陷来源筛选，查看发现方式、判定标准和证据。",
  "选型建议与工位连接方式，参数待现场验证。",
  "选择数据集查看实扫分布与划分依据。",
  "查看采集、推理、诊断与业务系统之间的数据流向。",
  "需求、模型契约、数据结构与 API 定义。",
  "共 14 项验收用例，模型指标均为拟定目标。",
];
const go = (i) => {
    location.hash = "p" + i;
    side.classList.remove("show");
  },
  show = (title, html) => {
    mt.textContent = title;
    mc.innerHTML = html;
    modal.showModal();
  };
const table = (t) =>
  '<div class="scroll"><table><thead><tr>' +
  t[0].map((v) => "<th>" + v + "</th>").join("") +
  "</tr></thead><tbody>" +
  t
    .slice(1)
    .map((r) => "<tr>" + r.map((v) => "<td>" + v + "</td>").join("") + "</tr>")
    .join("") +
  "</tbody></table></div>";
function article(j) {
  let a = docs[j];
  return (
    '<section class="card body"><h2>' +
    a.title +
    "</h2>" +
    a.items
      .map((x) =>
        Array.isArray(x)
          ? table(x)
          : "<" +
            (x[0] == "#" ? "h3" : "p") +
            ' class="' +
            ({ ">": "lead", "!": "note", "~": "layer", "^": "arrow" }[x[0]] ||
              "") +
            '">' +
            x
              .replace(/^[#>!~^]/, "")
              .replace(
                /https:\/\/[^\s]+/g,
                (u) =>
                  '<a target="_blank" rel="noopener" href="' +
                  u +
                  '">' +
                  u +
                  "</a>",
              ) +
            (x[0] == "#" ? "</h3>" : "</p>"),
      )
      .join("") +
    "</section>"
  );
}
const tables = (j) => docs[j].items.filter(Array.isArray);
let page = 0,
  selected = 0,
  states = ["OK", "OK", "OK"];
const params = ["外观检测", "尺寸测量", "声学检测"],
  info = [
    "斜光采集叶轮表面，识别破损、裂纹与未知异常。",
    "根据标定比例计算孔径，用公差与保护带判定。",
    "稳态运行采集 10 秒音频，检查异常频段与运行工况。",
  ];
function pick(i) {
  selected = i;
  tip.innerHTML =
    "<b>0" + (i + 1) + "　" + params[i] + "</b><span>" + info[i] + "</span>";
  document
    .querySelectorAll(".stage g[role]")
    .forEach((g, n) => (g.style.opacity = n == i ? 1 : 0.72));
}

const options = {
  OK: "合格",
  NG: "确认不合格",
  REVIEW: "待复检",
  INVALID: "信号无效",
  MISSING: "缺失",
};
function update() {
  let d = decide(states),
    s = states
      .map((v, i) => (v == "OK" ? "" : params[i] + " · " + options[v]))
      .filter(Boolean)
      .join("，");
  result.className = "result " + (d == "OK" ? "" : d == "NG" ? "bad" : "warn");
  result.innerHTML =
    "<b>" +
    d +
    "　" +
    { OK: "模拟放行", NG: "隔离处理", REVIEW: "人工复检" }[d] +
    "</b><small>" +
    (s || "三站全部合格，可进入包装工序。") +
    "</small>";
}
function home() {
  return (
    '<div class="grid"><section class="card hero"><div class="line"><h2>水泵总成检测点</h2><span class="pill">点击标注查看</span></div><div class="stage">' +
    pump() +
    '</div><div class="tap" id="tip"></div></section><section class="card control"><div class="line"><h2>质量判定模拟</h2><button class="link" onclick="states=[\'OK\',\'OK\',\'OK\'];render()">重置</button></div>' +
    params
      .map(
        (v, i) =>
          '<div class="station"><div class="symbol">' +
          icon([3, 10, 9][i], 22) +
          "</div><div><b>" +
          v +
          "</b><small>" +
          ["S1 · 叶轮表面", "S2 · 安装孔径", "S3 · 运行异响"][i] +
          '</small></div><select aria-label="' +
          v +
          '" class="push" onchange="states[' +
          i +
          ']=this.value;update()">' +
          Object.keys(options)
            .map(
              (k) =>
                '<option value="' +
                k +
                '" ' +
                (states[i] == k ? "selected" : "") +
                ">" +
                options[k] +
                "</option>",
            )
            .join("") +
          "</select></div>",
      )
      .join("") +
    '<div id="result" aria-live="polite"></div><button class="link" onclick="go(7);openRules=true">查看判定规则与接口 →</button></section></div>' +
    flow() +
    '<div class="card"><div class="line"><h2>数据资产概览</h2><button class="link" onclick="go(5)">查看数据台账 →</button></div><p class="sub">公开教学数据 · 每项按独立任务统计</p><br>' +
    metrics(-1) +
    "</div>"
  );
}
function flow() {
  return (
    '<section class="card"><div class="line"><h2>生产与质检流程</h2><button class="link" onclick="go(2)">完整泳道图 →</button></div><div class="flow">' +
    [
      "原料入厂",
      "加工清洗",
      "外观检测",
      "尺寸测量",
      "装配绑定",
      "声学检测",
      "分流判定",
      "质量追溯",
    ]
      .map(
        (v, i) =>
          '<button onclick="stepInfo(' +
          i +
          ')"><span>' +
          icon([1, 11, 3, 10, 6, 9, 8, 5][i], 25) +
          "</span>" +
          v +
          "</button>",
      )
      .join("<b>→</b>") +
    "</div></section>"
  );
}
function stepInfo(i) {
  let t = tables(1)[0];
  show(
    t[i + 1][0],
    t[0]
      .slice(1)
      .map((a, j) => "<p><b>" + a + "</b><br>" + t[i + 1][j + 1] + "</p>")
      .join("") +
      '<button class="btn primary" onclick="modal.close();go(2)">查看完整流程</button>',
  );
}
const assets = [
  [
    "DeepPCB",
    1500,
    "组",
    [792, 208, 500],
    "以配对组为单位。检查 640 × 640 模板和测试图、类别号及检测框坐标。",
  ],
  [
    "MVTec 螺丝",
    480,
    "张",
    [252, 68, 160],
    "另有 119 张掩膜，仅用于像素级评测。验证集只包含正常样本。",
  ],
  [
    "叶轮铸件",
    7348,
    "张",
    [5292, 1277, 715, 64],
    "排除与测试集完全相同的 64 条训练记录，保留测试集。另有 1,300 张未增强图片单独归档。",
  ],
  [
    "MIMII Pump",
    4205,
    "条",
    [2949, 400, 856],
    "含 456 条异常录音，全部保留在测试集。读取完整目录，抽查首条 WAV 文件。",
  ],
  [
    "MIMII DUE",
    4209,
    "条",
    [3009, 0, 1200],
    "测试集按工况拆分，源域与目标域各 600 条。读取完整目录，抽查首条 WAV 文件。",
  ],
];
let asset = 0;
function metrics(n) {
  return (
    '<div class="metrics">' +
    assets
      .map(
        ([v, c, u], i) =>
          '<button class="metric ' +
          (i == n ? "on" : "") +
          '" onclick="asset=' +
          i +
          ';if(page==5){render()}else go(5)"><small>D0' +
          (i + 1) +
          " · " +
          v +
          "</small><strong>" +
          c.toLocaleString() +
          " <small>" +
          u +
          "</small></strong></button>",
      )
      .join("") +
    "</div>"
  );
}
function data() {
  let [name, sum, u, arr, desc] = assets[asset],
    cs = ["#2466dd", "#55c3ba", "#8099cf", "#e9ad48"];
  return (
    metrics(asset) +
    '<section class="card"><div class="line"><h2>' +
    name +
    ' · 数据划分</h2><span class="pill">V1 冻结方案</span></div><div class="bar">' +
    arr
      .map(
        (x, i) =>
          '<i style="background:' +
          cs[i] +
          ";width:" +
          (100 * x) / sum +
          '%"></i>',
      )
      .join("") +
    '</div><div class="row">' +
    arr
      .map(
        (x, i) =>
          '<span><span class="dot" style="background:' +
          cs[i] +
          '"></span>' +
          ["训练", "验证", "测试", "排除"][i] +
          " " +
          x +
          u +
          "</span>",
      )
      .join("") +
    '</div><p class="sub" style="margin-top:12px">' +
    desc +
    "</p></section>" +
    article(5) +
    article(6)
  );
}

let tab = 0,
  openRules = false;
function searchRows() {
  let q = document.getElementById("query").value.trim().toLowerCase(),
    count = 0;
  for (let s of app.querySelectorAll("section.body")) {
    let total = 0;
    for (let t of s.querySelectorAll(".scroll")) {
      let n = 0;
      for (let r of t.querySelectorAll("tbody tr")) {
        r.hidden = !r.textContent.toLowerCase().includes(q);
        if (!r.hidden) n++;
      }
      t.classList.toggle("hide", !n);
      if (t.previousElementSibling?.tagName == "H3")
        t.previousElementSibling.classList.toggle("hide", !n);
      total += n;
    }
    count += total;
    s.classList.toggle("hide", !total);
  }
  matches.textContent = count
    ? "匹配 " + count + " 项"
    : "没有匹配项，请更换关键词";
}
function search() {
  return '<div class="tools"><input id="query" placeholder="搜索名称、设备或关键词" oninput="searchRows()"><button class="btn" onclick="query.value=\'\';searchRows()">清空</button><small id="matches"></small></div>';
}
function tabs(labels) {
  return (
    '<div class="tools">' +
    labels
      .map(
        (v, i) =>
          '<button class="chip ' +
          (tab == i ? "on" : "") +
          '" onclick="tab=' +
          i +
          ';render()">' +
          v +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
function calc() {
  let v = document.getElementById("mm").value,
    x = Number(v);
  document.getElementById("reading").textContent =
    !v || x <= 0
      ? "请输入正数"
      : (x >= 19.96 && x <= 20.04
          ? "OK · 区间在公差内"
          : x < 19.94 || x > 20.06
            ? "NG · 区间完全越界"
            : "REVIEW · 边界复测") +
        "　[" +
        (x - 0.01).toFixed(3) +
        ", " +
        (x + 0.01).toFixed(3) +
        "] mm";
}
function api() {
  return (
    '<section class="card interactive"><h2>POST /v1/decide · 请求预览</h2><p class="sub">来自首页的模拟输入，仅执行浏览器内的判定逻辑。</p><pre>' +
    JSON.stringify(
      {
        run_id: "DEMO-01",
        events: states.flatMap((status, i) =>
          status == "MISSING"
            ? []
            : [{ station_id: "S" + (i + 1), run_id: "DEMO-01", status }],
        ),
      },
      null,
      2,
    ) +
    "</pre><b>返回结果　" +
    decide(states) +
    '</b>　<button class="link" onclick="go(0)">调整工位状态 →</button></section>'
  );
}
function tests() {
  let examples = [
    [["OK", "OK", "OK"], "OK"],
    [["OK", "OK", "MISSING"], "REVIEW"],
    [["INVALID", "OK", "OK"], "REVIEW"],
    [["REVIEW", "OK", "OK"], "REVIEW"],
    [["NG", "OK", "MISSING"], "NG"],
    [["OK", "OK", "OK"], "409"],
  ];
  let rows = examples.map(([states, want], i) => {
    let ids = i == 5 ? ["A", "B", "A"] : ["A", "A", "A"];
    let got = new Set(ids).size > 1 ? "409" : decide(states);
    return [
      i == 5 ? "串件 A / B / A" : states.join(" · "),
      want,
      got,
      want == got ? "通过" : "失败",
    ];
  });
  document.getElementById("cases").innerHTML =
    table([["输入", "预期", "实际", "结果"], ...rows]) +
    "<b>" +
    rows.filter((r) => r[3] == "通过").length +
    " / 6 通过</b>　仅覆盖前端规则，未连接 PLC。";
}
function content() {
  switch (page) {
    case 0:
      return home();
    case 1:
      return article(0);
    case 2:
      return flow() + article(1);
    case 3:
      return (
        tabs(["全部缺陷", "外观与未知", "尺寸与声音"]) +
        search() +
        (tab != 2 ? article(2) : "") +
        (tab != 1 ? article(3) : "")
      );
    case 4:
      return (
        '<section class="card interactive"><h2>孔径公差试算</h2><p class="sub">示例规格 20.000 ± 0.050 mm，保护带半宽 0.010 mm</p><br><div class="row"><label>实测值 <input type="number" step=".001" id="mm" value="20.080" oninput="calc()" style="width:115px"> mm</label><b id="reading"></b></div></section>' +
        search() +
        article(4)
      );
    case 5:
      return data();
    case 6:
      return article(7);
    case 7:
      return (
        tabs(["业务与模型", "Schema 与接口", "模拟请求"]) +
        [article(8), article(9), api()][tab]
      );
    case 8:
      return (
        '<div class="card interactive"><div class="line"><h2>T08 · 判定逻辑自测</h2><button class="btn primary" onclick="tests()">运行 6 个用例</button></div><div id="cases" class="sub">在本地验证全合格、缺站、信号无效、待复检、NG 伴缺站和串件。</div></div>' +
        search() +
        article(10) +
        article(11)
      );
  }
}
function render() {
  document.getElementById("nav").innerHTML = names
    .map(
      (v, i) =>
        (i == 1
          ? "<label>业务分析</label>"
          : i == 4
            ? "<label>技术设计</label>"
            : i == 7
              ? "<label>工程规格</label>"
              : "") +
        '<button class="' +
        (page == i ? "on" : "") +
        '" onclick="go(' +
        i +
        ')">' +
        icon(i) +
        v +
        "</button>",
    )
    .join("");
  crumb.textContent = names[page];
  app.innerHTML =
    '<div class="line top"><div><h1>' +
    titles[page] +
    '</h1><p class="sub">' +
    subtitles[page] +
    "</p></div>" +
    (page == 0
      ? '<button class="btn primary" onclick="go(1)">查看产品解构　→</button>'
      : '<button class="btn" onclick="window.print()">打印本页</button>') +
    "</div>" +
    content() +
    "<footer>工单 01　·　工业产品多模态智能质检与未知缺陷诊断系统　 /　教学演示</footer>";
  if (page == 0) {
    pick(selected);
    update();
  }
  if (page == 4) calc();
}
function route() {
  page = /^#p[0-8]$/.test(location.hash) ? Number(location.hash.slice(2)) : 0;
  tab = page == 7 && openRules ? 1 : 0;
  openRules = false;
  render();
  window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  if (!e.target.closest("aside,#menu")) side.classList.remove("show");
});
window.onhashchange = route;
route();
