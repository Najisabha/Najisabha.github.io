const PAGE_KEYS = {
  "index.html": "index",
  "Front_end.html": "front_end",
  "back_end.html": "back_end",
  "Full_Stack_PHP.html": "full_stack",
  "other_projects.html": "other_projects"
};

const languageParam = new URLSearchParams(window.location.search).get("lang");
if (languageParam === "ar" || languageParam === "en") {
  localStorage.setItem("naji-language", languageParam);
}
const currentLanguage = languageParam || localStorage.getItem("naji-language") || "ar";
const isEnglish = currentLanguage === "en";
document.documentElement.lang = isEnglish ? "en" : "ar";
document.documentElement.dir = isEnglish ? "ltr" : "rtl";

const pageKey = PAGE_KEYS[window.location.pathname.split("/").pop() || "index.html"];
if (isEnglish && pageKey) {
  fetch("translations.json")
    .then((response) => {
      if (!response.ok) throw new Error("Unable to load translations");
      return response.json();
    })
    .then((translations) => applyTranslations(translations[pageKey]))
    .catch((error) => console.error(error));
}

function applyTranslations(page) {
  if (!page) return;

  document.title = page.title;
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let index = 0;
  while (textNodes.nextNode()) {
    const node = textNodes.currentNode;
    if (!node.nodeValue.trim() || node.parentElement.closest("script, style")) continue;
    if (page.texts[index] !== undefined) node.nodeValue = page.texts[index];
    index += 1;
  }

  const elements = document.querySelectorAll("*");
  page.attributes.forEach(({ element, values }) => {
    const target = elements[element];
    if (target) Object.entries(values).forEach(([name, value]) => target.setAttribute(name, value));
  });
}

document.querySelectorAll("[data-language-switch]").forEach((link) => {
  link.href = `${window.location.pathname}?lang=${isEnglish ? "ar" : "en"}`;
});

if (isEnglish) {
  document.querySelectorAll("a[href]").forEach((link) => {
    if (link.hasAttribute("data-language-switch") || link.hasAttribute("download")) return;
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (!destination.pathname.endsWith(".html")) return;
    destination.searchParams.set("lang", "en");
    link.href = destination.href;
  });
}
