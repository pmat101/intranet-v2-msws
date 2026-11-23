// Reference behaviour for the specimen: theme choice, sortable data grid, dialog, toast.
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Theme: Light, Dark (the person's menu also offers Match device) */
  var themeBtn = $("#theme-btn");
  function showTheme() {
    var t = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    themeBtn.setAttribute("aria-label", "Theme: " + t + ". Change theme");
  }
  themeBtn.addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    if (next === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("pf-theme", next); } catch (e) {}
    showTheme();
  });
  showTheme();

  /* Sortable data grid: one column at a time, ascending then descending */
  var WORDS = {
    text: { ascending: "A to Z", descending: "Z to A" },
    date: { ascending: "oldest first", descending: "newest first" },
    number: { ascending: "lowest first", descending: "highest first" }
  };
  var grid = $("#grid");
  var collator = new Intl.Collator("en-IN", { numeric: true, sensitivity: "base" });
  function cellValue(row, idx, type) {
    var td = row.cells[idx];
    var v = td.dataset.sort != null ? td.dataset.sort : td.textContent.trim();
    return type === "number" ? parseFloat(v) : v;
  }
  $$("thead th[aria-sort]", grid).forEach(function (th) {
    $("button", th).addEventListener("click", function () {
      var dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
      var type = th.dataset.type;
      var idx = th.cellIndex;
      $$("thead th[aria-sort]", grid).forEach(function (o) {
        o.setAttribute("aria-sort", "none");
        $(".pf-sort__state", o).textContent = "";
      });
      th.setAttribute("aria-sort", dir);
      var word = WORDS[type][dir];
      $(".pf-sort__state", th).textContent = ", " + word;
      var body = grid.tBodies[0];
      var rows = Array.prototype.slice.call(body.rows);
      rows.sort(function (a, b) {
        var x = cellValue(a, idx, type), y = cellValue(b, idx, type);
        var c = type === "number" ? x - y : collator.compare(x, y);
        return dir === "ascending" ? c : -c;
      });
      rows.forEach(function (r) { body.appendChild(r); });
      var label = th.textContent.replace(/,.*$/, "");
      $("#grid-cap .pf-caption").textContent = "sorted by " + label + ", " + word;
      $("#sort-status").textContent = "Sorted by " + label + ", " + word + ".";
    });
  });

  /* Dialog: native <dialog> gives focus containment, Escape and the backdrop */
  var dlg = $("#add-dlg"), form = $("#add-form"), opener = null;
  $("#add-btn").addEventListener("click", function (e) {
    opener = e.currentTarget;
    dlg.showModal();
    $("#f-model").focus();
  });
  $$("[data-close]", dlg).forEach(function (b) { b.addEventListener("click", function () { dlg.close("cancel"); }); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close("cancel"); });
  dlg.addEventListener("close", function () {
    if (opener && document.contains(opener)) opener.focus();
  });
  form.addEventListener("submit", function (e) {
    var model = $("#f-model");
    var err = $("#f-model-err"), sum = $("#err-summary");
    if (!model.value.trim()) {
      e.preventDefault();
      model.setAttribute("aria-invalid", "true");
      err.hidden = false; sum.hidden = false; sum.focus();
      return;
    }
    model.removeAttribute("aria-invalid"); err.hidden = true; sum.hidden = true;
    toast("Saved. Reference LAP/06");
  });
  $("#err-summary a").addEventListener("click", function (e) { e.preventDefault(); $("#f-model").focus(); });

  function toast(msg) {
    var t = document.createElement("div");
    t.className = "pf-toast"; t.textContent = msg;
    $("#toasts").appendChild(t);
    setTimeout(function () { t.remove(); }, 6000);
  }
})();
