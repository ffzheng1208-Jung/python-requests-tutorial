(function () {
  "use strict";

  /* ---------- Python 语法高亮 ---------- */

  var KEYWORDS = new Set([
    "and","as","assert","async","await","break","class","continue","def","del",
    "elif","else","except","finally","for","from","global","if","import","in",
    "is","lambda","nonlocal","not","or","pass","raise","return","try","while",
    "with","yield","match","case"
  ]);
  var BUILTINS = new Set([
    "print","len","range","int","str","float","bool","list","dict","set","tuple",
    "open","sum","min","max","abs","round","sorted","enumerate","zip","map",
    "filter","isinstance","type","super","None","True","False","self","f",
    "Exception","ValueError","TypeError","KeyError"
  ]);

  var PY_TOKEN = new RegExp([
    "(#.*$)",                                    // 1 comment
    "('''[\\s\\S]*?'''|\"\"\"[\\s\\S]*?\"\"\")", // 2 triple string
    "([fFrRbBuU]{0,2}(?:'(?:[^'\\\\\\n]|\\\\.)*'|\"(?:[^\"\\\\\\n]|\\\\.)*\"))", // 3 string with prefix
    "(@[\\w.]+)",                                // 4 decorator
    "\\b(0[xXoObB][0-9a-fA-F_]+|\\d[\\d_]*\\.?[\\d_]*(?:[eE][+-]?\\d+)?)\\b", // 5 number
    "\\b([A-Za-z_]\\w*)\\b(?=\\s*\\()",          // 6 function call
    "\\b([A-Za-z_]\\w*)\\b"                      // 7 identifier
  ].join("|"), "gm");

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function classifyIdent(name) {
    if (KEYWORDS.has(name)) return "tok-kw";
    if (BUILTINS.has(name)) return "tok-bi";
    return null;
  }

  function highlightPython(src) {
    var out = "";
    var last = 0;
    var m;
    PY_TOKEN.lastIndex = 0;
    while ((m = PY_TOKEN.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      var text = m[0];
      if (m[1]) out += '<span class="tok-com">' + esc(text) + "</span>";
      else if (m[2] || m[3]) out += '<span class="tok-str">' + esc(text) + "</span>";
      else if (m[4]) out += '<span class="tok-dec">' + esc(text) + "</span>";
      else if (m[5]) out += '<span class="tok-num">' + esc(text) + "</span>";
      else if (m[6]) out += '<span class="tok-fn">' + esc(text) + "</span>";
      else if (m[7]) {
        var cls = classifyIdent(m[7]);
        out += cls ? '<span class="' + cls + '">' + esc(text) + "</span>" : esc(text);
      }
      last = m.index + text.length;
    }
    out += esc(src.slice(last));
    return out;
  }

  function highlightBash(src) {
    return esc(src).replace(
      /^(\s*)(pip|python|cd|ls|curl)(\s)/gm,
      '$1<span class="tok-fn">$2</span>$3'
    ).replace(/(https?:\/\/[^\s<]+)/g, '<span class="tok-str">$1</span>');
  }

  /* ---------- 初始化代码块：高亮 + 复制按钮 ---------- */

  document.querySelectorAll("pre > code").forEach(function (codeEl) {
    var pre = codeEl.parentElement;
    var src = codeEl.textContent.replace(/\n$/, "");
    var isPython = codeEl.classList.contains("lang-python");
    var isBash = codeEl.classList.contains("lang-bash");

    if (isPython) codeEl.innerHTML = highlightPython(src);
    else if (isBash) codeEl.innerHTML = highlightBash(src);
    else codeEl.innerHTML = esc(src);

    var wrap = document.createElement("div");
    wrap.className = "code-block";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "复制";
    btn.setAttribute("aria-label", "复制代码");
    btn.addEventListener("click", function () {
      var done = function () {
        btn.textContent = "已复制 ✓";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = "复制";
          btn.classList.remove("copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(src).then(done, function () { fallbackCopy(src, done); });
      } else {
        fallbackCopy(src, done);
      }
    });
    wrap.appendChild(btn);
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* 忽略 */ }
    document.body.removeChild(ta);
  }

  /* ---------- 滚动监听：高亮当前章节 ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Set();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) visible.add(e.target.id);
        else visible.delete(e.target.id);
      });
      var current = sections.find(function (s) { return visible.has(s.id); });
      if (current) setActive(current.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: 0 });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- 移动端侧边栏 ---------- */

  var sidebar = document.getElementById("sidebar");
  var menuBtn = document.getElementById("menuBtn");
  var backdrop = document.getElementById("sidebarBackdrop");

  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", function () {
    var open = sidebar.classList.toggle("open");
    backdrop.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  backdrop.addEventListener("click", closeSidebar);
  navLinks.forEach(function (a) { a.addEventListener("click", closeSidebar); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar.classList.contains("open")) closeSidebar();
  });

  /* ---------- 回到顶部 ---------- */

  var backTop = document.getElementById("backTop");
  window.addEventListener("scroll", function () {
    backTop.hidden = window.scrollY < 400;
  }, { passive: true });
  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
