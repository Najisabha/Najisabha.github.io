const navbar = document.getElementById("navbar");

function updateNavbar() {
  navbar.classList.toggle("noTransparent", window.scrollY >= 80);
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

const navMenu = document.getElementById("navbarSupportedContent");
navMenu.addEventListener("click", function (event) {
  if (event.target.closest("a") && navMenu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
  }
});

const gallery = document.querySelector(".gallery-work");
const galleryCards = gallery.querySelectorAll("[data-category]");

function filterGallery(category) {
  galleryCards.forEach(function (card) {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });
}

gallery.addEventListener("change", function (event) {
  if (event.target.name === "gallery-category") {
    filterGallery(event.target.value);
  }
});

filterGallery(gallery.querySelector("input:checked").value);

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    return;
  }

  const isEnglish = document.documentElement.lang === "en";
  const subject = encodeURIComponent(
    (isEnglish ? "Message from Naji Sabha’s website" : "رسالة من موقع ناجي صبحة") + " — " + name
  );
  const body = encodeURIComponent(
    isEnglish
      ? `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      : `الاسم: ${name}\nالبريد: ${email}\n\nالرسالة:\n${message}`
  );

  window.location.href =
    "mailto:nageammar628@gmail.com?subject=" + subject + "&body=" + body;
});
