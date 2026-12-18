// Typeset the mathematics with KaTeX. Pandoc writes each formula as
// <span class="math inline"> or <span class="math display"> holding the TeX.
document.addEventListener("DOMContentLoaded", function () {
  if (typeof katex === "undefined") return;
  var options = {
    throwOnError: false,
    strict: false,
    // Young diagrams inside formulas are SVG images on this site
    trust: function (ctx) { return ctx.command === "\\includegraphics"; }
  };
  document.querySelectorAll("span.math").forEach(function (el) {
    var tex = el.textContent;
    tex = tex.replace(/^\\\(|\\\)$/g, "").replace(/^\\\[|\\\]$/g, "");
    options.displayMode = el.classList.contains("display");
    try { katex.render(tex, el, options); } catch (e) { /* leave the TeX visible */ }
  });
});

// On narrow screens the lecture list starts closed.
document.addEventListener("DOMContentLoaded", function () {
  var t = document.querySelector(".sidebar-toggle");
  if (t && window.matchMedia("(max-width: 959px)").matches) t.removeAttribute("open");
});
