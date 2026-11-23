// Runs in <head> before the page draws: the saved choice, otherwise the device setting.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("pf-theme"); } catch (e) {}
  var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (dark) document.documentElement.dataset.theme = "dark";
})();
