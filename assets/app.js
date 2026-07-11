
const c = window.NARO_CONTENT;

const q = (id) => document.getElementById(id);
const waLink = `https://wa.me/${c.contact.whatsappNumber}?text=${encodeURIComponent(c.contact.whatsappMessage)}`;

q("brandText").textContent = c.brand.logoText;
q("footerBrand").textContent = c.brand.logoText;
q("footerTagline").textContent = c.brand.tagline;
q("heroEyebrow").textContent = c.hero.eyebrow;
q("heroTitle").textContent = c.hero.title;
q("heroDescription").textContent = c.hero.description;
q("heroPrimary").textContent = c.hero.primaryButton;
q("heroWhatsapp").textContent = c.hero.secondaryButton;
q("footerInstagram").textContent = c.contact.instagram;
q("footerEmail").textContent = c.contact.email;
q("year").textContent = new Date().getFullYear();

document.querySelector(".hero").style.backgroundImage = `url("${c.hero.image}")`;

["navWhatsapp","heroWhatsapp","ctaWhatsapp","floatingWhatsapp"].forEach(id => {
  q(id).href = waLink;
  q(id).target = "_blank";
  q(id).rel = "noopener";
});

q("productGrid").innerHTML = c.products.map(p => `
  <article class="product-card reveal">
    <img src="${p.image}" alt="${p.name} NARO">
    <div class="product-copy">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
    </div>
  </article>
`).join("");

const header = q("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
});

q("menuToggle").addEventListener("click", () => q("mainNav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => q("mainNav").classList.remove("open")));

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("visible"); });
}, {threshold:.14});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
