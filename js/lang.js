function setLang(lang) {
  document.querySelectorAll("[data-en]").forEach(el => {
    el.innerHTML = el.getAttribute("data-" + lang);
  });

  localStorage.setItem("lang", lang);
}

window.onload = () => {
  const savedLang = localStorage.getItem("lang") || "en";
  setLang(savedLang);
};
