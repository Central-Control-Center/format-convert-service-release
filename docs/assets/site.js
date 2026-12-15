// Converter 랜딩: 최신 dmg 링크, Mac이 아닐 때 안내, 언어 메뉴, FAQ 애니메이션, 코드 복사.
(() => {
  const REPO = "Central-Control-Center/format-convert-service-release";
  const lang = document.documentElement.lang;

  // 1) 다운로드: 파일 이름에 버전이 들어가므로 releases/latest에서 dmg를 찾는다. 실패하면 릴리스 페이지로 둔다.
  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const dmg = (rel.assets || []).find((a) => /\.dmg$/i.test(a.name));
      if (!dmg) return;
      for (const a of document.querySelectorAll("[data-download]")) a.href = dmg.browser_download_url;
      const mb = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(dmg.size / 1048576);
      for (const s of document.querySelectorAll("[data-size]")) s.textContent = `${mb} MB`;
      for (const s of document.querySelectorAll("[data-version]")) s.textContent = rel.tag_name;
    })
    .catch(() => {});

  // 2) Mac이 아니면 안내 문구를 보여 준다(버튼은 그대로 둔다).
  const ua = navigator.userAgent;
  const isMac = /Macintosh|Mac OS X/.test(ua) && !/iPhone|iPad|iPod/.test(ua) && navigator.maxTouchPoints <= 1;
  if (!isMac) for (const n of document.querySelectorAll("[data-not-mac]")) n.hidden = false;

  // 3) 언어 메뉴
  const btn = document.querySelector(".lang-button");
  const menu = document.getElementById("lang-menu");
  const setOpen = (open) => { menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => {
    setOpen(menu.hidden);
    if (!menu.hidden) (menu.querySelector("[aria-current]") || menu.querySelector("a")).focus();
  });
  document.addEventListener("click", (e) => { if (!menu.hidden && !e.target.closest(".lang")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    if (e.key === "Escape") { setOpen(false); btn.focus(); }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const items = [...menu.querySelectorAll("a")];
      const i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
      e.preventDefault();
    }
  });
  for (const a of menu.querySelectorAll("a")) a.addEventListener("click", () => { try { localStorage.setItem("converter.lang", a.hreflang); } catch {} });

  // 4) FAQ: 펼치고 접을 때 높이를 ease-out 0.3초로 움직인다(Figma 프로토타입과 같은 값).
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const d of document.querySelectorAll(".faq details")) {
    const s = d.querySelector("summary");
    const body = d.querySelector(".answer");
    s.addEventListener("click", (e) => {
      if (reduce) return;
      e.preventDefault();
      if (d.open) {
        const anim = body.animate([{ height: body.offsetHeight + "px" }, { height: "0px" }], { duration: 300, easing: "ease-out" });
        anim.onfinish = () => { d.open = false; };
      } else {
        d.open = true;
        body.animate([{ height: "0px" }, { height: body.offsetHeight + "px" }], { duration: 300, easing: "ease-out" });
      }
    });
  }

  // 5) 명령 복사: 아이콘 버튼, 누르면 1.5초 동안 체크 표시 + 화면 읽기 프로그램에 "복사됨"
  const status = document.querySelector("[data-copy-status]");
  for (const b of document.querySelectorAll(".copy")) {
    const label = b.getAttribute("aria-label");
    let timer;
    b.addEventListener("click", async () => {
      const src = b.parentElement.querySelector("pre, code");
      try {
        await navigator.clipboard.writeText(src.textContent.trim());
      } catch {
        const r = document.createRange(); r.selectNodeContents(src);
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        try { document.execCommand("copy"); } catch {}
        sel.removeAllRanges();
      }
      b.classList.add("copied"); b.setAttribute("aria-label", b.dataset.copied); b.title = b.dataset.copied;
      if (status) status.textContent = b.dataset.copied;
      clearTimeout(timer);
      timer = setTimeout(() => { b.classList.remove("copied"); b.setAttribute("aria-label", label); b.title = label; if (status) status.textContent = ""; }, 1500);
    });
  }
})();
