const $ = (s, r=document) => r.querySelector(s);
const KEY = "aliaremp-theme";

function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
}

function initTheme(){
  const stored = localStorage.getItem(KEY);
  if (stored) return applyTheme(stored);

  // Si no hay preferencia guardada, usar preferencia del sistema (no forzamos nada)
  const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(dark ? "dark" : "light");
}

function toggleTheme(){
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(KEY, next);
}

window.addEventListener("DOMContentLoaded", () => {
  // Año dinámico
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  // Toggle
  const btn = $("#theme-toggle");
  if (btn) btn.addEventListener("click", toggleTheme);

  initTheme();
});

window.Aliar = {
  handleContact(e){
    e.preventDefault();
    const form = e.currentTarget;
    const status = $("#form-status");
    if (status) status.textContent = "¡Gracias! Hemos recibido tu mensaje. Te responderemos pronto.";
    form.reset();
    return false;
  }
};

