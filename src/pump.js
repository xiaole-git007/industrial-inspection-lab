function pump() {
  let svg =
    '<svg viewBox="0 0 650 330" aria-label="水泵结构与三个检测点"><defs>' +
    [
      ["a", "#8fcaff", "#307cd7", "#1453a3", "#092e69", "#1e62b2"],
      ["b", "#f4fbff", "#c1d6eb", "#6082ab", "#243f66", "#91b1da"],
      ["c", "#4a96f3", "#1954a2", "#103462", "#071e44", "#22589a"],
    ]
      .map(
        (a) =>
          '<linearGradient id="' +
          a[0] +
          '" x2="0" y2="1">' +
          a
            .slice(1)
            .map(
              (c, i) => '<stop offset="' + i / 4 + '" stop-color="' + c + '"/>',
            )
            .join("") +
          "</linearGradient>",
      )
      .join("") +
    '<filter id="blur"><feGaussianBlur stdDeviation="7"/></filter></defs><ellipse cx="320" cy="267" rx="198" ry="19" fill="#4679ad" opacity=".19" filter="url(#blur)"/><g transform="translate(2 -7) skewY(-5) translate(0 30)"><path d="M153 243h310l35 17v12H190l-37-16Z" fill="#173963"/><path d="M153 243h310l35 17H190Z" fill="#7496bf"/><path d="M250 196l-36 57h56l18-36h70l14 36h62l-34-64" fill="url(#c)"/>';
  let e = (x, y, r, h, c, s = "#1b4980") =>
    '<ellipse cx="' +
    x +
    '" cy="' +
    y +
    '" rx="' +
    r +
    '" ry="' +
    h +
    '" fill="' +
    c +
    '" stroke="' +
    s +
    '" stroke-width="1.3"/>';
  function tube(x, y, w, r, h, c) {
    return (
      '<path d="M' +
      x +
      " " +
      (y - h) +
      "h" +
      w +
      "a" +
      r +
      " " +
      h +
      " 0 0 1 0 " +
      h * 2 +
      "h-" +
      w +
      'Z" fill="url(#' +
      c +
      ')" stroke="#133a73"/>' +
      e(x, y, r, h, "url(#" + c + ")")
    );
  }
  svg += tube(399, 168, 55, 40, 69, "b") + tube(292, 168, 137, 44, 78, "a");
  for (let i = 0; i < 13; i++) {
    let t = (i - 6) * 0.225,
      d = -40 * Math.cos(t),
      y = 168 + 76 * Math.sin(t);
    svg +=
      '<path d="M' +
      (300 + d) +
      " " +
      y +
      'h132l-5 6h-130Z" fill="url(#c)" stroke="#78b7ff" stroke-width=".7"/>';
  }
  svg +=
    '<path d="M310 115V76l38-10h66v45l-34 11Z" fill="#174d99"/><path d="M310 76h72v46h-72Z" fill="url(#a)"/><path d="M308 76l35-13h75l-35 13Z" fill="#88bff7"/><path d="M313 83h66" stroke="#14427f" stroke-width="4"/><rect x="322" y="95" width="42" height="15" rx="2" fill="#cadff9"/><path d="M329 99h26m-26 5h18" stroke="#547997" stroke-width="2"/>';
  svg +=
    tube(253, 168, 33, 52, 87, "c") +
    tube(214, 168, 34, 65, 93, "a") +
    '<path d="M220 99V49h54v63" fill="url(#a)" stroke="#1953a2"/><path d="M203 49v-13h88v13a44 12 0 0 1-88 0" fill="url(#c)"/>' +
    e(247, 36, 44, 13, "#91bcf3") +
    e(247, 36, 28, 8, "#102e58") +
    e(207, 168, 59, 84, "url(#c)") +
    e(207, 168, 50, 72, "url(#a)");
  for (let i = 0; i < 10; i++) {
    let t = i * 0.628319;
    svg += e(207 + 55 * Math.cos(t), 168 + 78 * Math.sin(t), 3.8, 5, "url(#b)");
  }
  svg +=
    tube(144, 168, 58, 31, 46, "a") +
    tube(129, 168, 15, 40, 57, "b") +
    e(127, 168, 31, 45, "#577ba7") +
    e(127, 168, 26, 38, "#0a2546") +
    e(132, 168, 19, 32, "#143766", "#22518a");
  for (let i = 0; i < 8; i++)
    svg += e(
      129 + 35 * Math.cos(i * 0.7854),
      168 + 51 * Math.sin(i * 0.7854),
      3,
      4,
      "#173967",
    );
  svg += "</g>";
  [
    [30, 55, 180, 113],
    [24, 260, 127, 169],
    [490, 63, 409, 148],
  ].forEach(([x, y, a, b], i) => {
    svg +=
      '<g role="button" tabindex="0" onclick="pick(' +
      i +
      ")\" onkeydown=\"if(event.key==='Enter')pick(" +
      i +
      ')"><path d="M' +
      a +
      " " +
      b +
      "L" +
      (x + 58) +
      " " +
      (y + 18) +
      '" stroke="#1f69df" stroke-width="1.6"/>' +
      e(a, b, 10, 10, "#3174ff44", "#3279ff") +
      e(a, b, 5, 5, "#165eef", "white") +
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="127" height="36" rx="8" fill="white" stroke="#9fc0ed"/><text x="' +
      (x + 13) +
      '" y="' +
      (y + 24) +
      '">0' +
      (i + 1) +
      " · " +
      params[i] +
      "</text></g>";
  });
  return svg + "</svg>";
}
