function decide(s) {
  return s.includes("NG")
    ? "NG"
    : s.every((v) => v == "OK") && s.length == 3
      ? "OK"
      : "REVIEW";
}
