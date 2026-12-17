// Small bits of JavaScript for the portfolio itself.
// Nothing fancy: a mobile menu, "run preview" buttons and a flexbox toy.

// mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

// the demos are heavy-ish (the coin flip file has two images baked in),
// so previews only load when somebody actually presses the button
document.querySelectorAll(".demo").forEach(function (demo) {
  const runBtn = demo.querySelector("[data-run]");
  const holder = demo.querySelector(".demo-frame");
  if (!runBtn || !holder) return;

  runBtn.addEventListener("click", function () {
    if (demo.classList.contains("running")) {
      holder.innerHTML = "";               // removing the iframe also stops the demo
      demo.classList.remove("running");
      runBtn.textContent = "Run preview here";
      return;
    }
    const frame = document.createElement("iframe");
    frame.src = runBtn.dataset.src;
    frame.title = runBtn.dataset.title || "Demo preview";
    holder.appendChild(frame);
    demo.classList.add("running");
    runBtn.textContent = "Close preview";
  });
});

// flexbox toy on the CSS page
const flexBox = document.getElementById("flexBox");
if (flexBox) {
  document.querySelectorAll("[data-flex]").forEach(function (select) {
    select.addEventListener("change", function () {
      flexBox.style[select.dataset.flex] = select.value;
      showFlexCss();
    });
  });

  function showFlexCss() {
    const out = document.getElementById("flexCss");
    out.textContent =
      "#flexBox {\n  display: flex;\n  justify-content: " + flexBox.style.justifyContent +
      ";\n  align-items: " + flexBox.style.alignItems + ";\n}";
  }
  flexBox.style.justifyContent = "flex-start";
  flexBox.style.alignItems = "flex-start";
  showFlexCss();
}

// footer year
const yearSpot = document.getElementById("year");
if (yearSpot) yearSpot.textContent = new Date().getFullYear();
