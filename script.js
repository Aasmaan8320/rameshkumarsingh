{
  /* ---------- Journey curve: milestones plotted on a rising curve ----------
     To add a milestone, add a line to this list: [year, "short label"]. */
  const milestones = [
    [2013, "First classroom"],
    [2014, "International school"],
    [2016, "IB examiner"],
    [2018, "Online tutoring"],
    [2019, "Move to Vietnam"],
    [2021, "AA HL examiner"],
    [2023, "Cambridge examiner"],
    [2024, "Maths Club founded"],
    [2025, "M.Ed"],
    [2026, "AI & finance"]
  ];

  const box = document.getElementById("curve");
  const first = 2012.4, last = 2026.6;
  let drawn = false;

  const drawCurve = () => {
    if (!box) return;
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    const narrow = W < 640;
    const padL = narrow ? 18 : 30, padR = narrow ? 18 : 40, padT = 54, padB = 46;
    const x = yr => padL + (yr - first) / (last - first) * (W - padL - padR);
    const y = yr => {
      const t = Math.log(1 + (yr - first) * 1.2) / Math.log(1 + (last - first) * 1.2);
      return H - padB - t * (H - padT - padB);
    };
    let d = "";
    for (let yr = first; yr <= last + 0.001; yr += 0.1) {
      d += (d ? "L" : "M") + x(yr).toFixed(1) + " " + y(yr).toFixed(1);
    }
    const pts = milestones.map(([yr, label], i) => {
      const px = x(yr), py = y(yr);
      const above = i % 2 === 0;
      const anchor = px < 70 ? "start" : (px > W - 90 ? "end" : "middle");
      const yearY = above ? py - 14 : py + 24;
      const labY = above ? py - 30 : py + 40;
      const showLabel = !narrow;
      return `<circle cx="${px}" cy="${py}" r="6" fill="var(--red)" stroke="var(--bg)" stroke-width="3"/>` +
        `<text class="yr" x="${px}" y="${yearY}" text-anchor="${anchor}">${narrow ? "’" + String(yr).slice(2) : yr}</text>` +
        (showLabel ? `<text x="${px}" y="${labY}" text-anchor="${anchor}">${label}</text>` : "");
    }).join("");
    const len = 4000;
    box.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
      `<path class="line" d="${d}" fill="none" stroke="var(--navy)" stroke-width="3" stroke-linecap="round"` +
      (drawn ? "" : ` stroke-dasharray="${len}" stroke-dashoffset="${len}" style="animation:draw 1.8s ease-out forwards"`) + `/>` +
      pts + `</svg>`;
    drawn = true;
  };

  const style = document.createElement("style");
  style.textContent = "@keyframes draw{to{stroke-dashoffset:0}}";
  document.head.appendChild(style);

  const curveObserver = new ResizeObserver(drawCurve);
  if (box) curveObserver.observe(box);

  /* ---------- Copy email button ---------- */
  const copyBtn = document.getElementById("copy-email");
  const email = document.getElementById("email");
  if (copyBtn && email) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email.textContent.trim());
        copyBtn.textContent = "Copied";
      } catch (e) {
        copyBtn.textContent = "Select and copy";
      }
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 2200);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
