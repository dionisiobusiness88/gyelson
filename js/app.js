/* Gyelson Hair Studio — page behaviour
   ------------------------------------------------------------------
   SETTINGS: add the studio's WhatsApp number here (country code, digits
   only, e.g. "919876543210"). When it's filled in, the booking form sends
   straight to WhatsApp and a Call / WhatsApp row appears under "Visit".
   While it's empty, bookings go through Instagram DM.                  */
const STUDIO = {
  whatsapp: "",
  instagram: "gyelson_hair_studio",
};

document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  /* Footer year */
  $("#year").textContent = new Date().getFullYear();

  /* Navbar background + back-to-top button on scroll */
  const nav = $("#mainNav"), toTop = $("#toTop");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > 700);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Close the mobile menu after choosing a link */
  const navCollapse = $("#navLinks");
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    if (navCollapse.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
  }));

  /* Fade sections in as they scroll into view */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    $$(".reveal").forEach(el => io.observe(el));
  } else {
    $$(".reveal").forEach(el => el.classList.add("in"));
  }

  /* Lookbook filter */
  $$(".look-filter .btn").forEach(btn => btn.addEventListener("click", () => {
    $$(".look-filter .btn").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
    const f = btn.dataset.filter;
    $$(".look").forEach(card => card.classList.toggle("is-hidden", f !== "all" && !card.dataset.tags.split(" ").includes(f)));
  }));

  /* Open the lookbook modal on the photo that was clicked */
  const carouselEl = $("#lookCarousel");
  $("#lookModal").addEventListener("show.bs.modal", e => {
    const i = Number(e.relatedTarget?.dataset.index || 0);
    bootstrap.Carousel.getOrCreateInstance(carouselEl, { ride: false }).to(i);
  });

  /* "Enquire" links pre-select the service in the booking form */
  const serviceSelect = $("#bService");
  $$("[data-service]").forEach(link => link.addEventListener("click", () => {
    const wanted = link.dataset.service;
    const opt = [...serviceSelect.options].find(o => o.text === wanted);
    if (opt) serviceSelect.value = opt.text;
  }));

  /* Booking form */
  const form = $("#bookingForm"), result = $("#bookingResult");
  const dateInput = $("#bDate"), notes = $("#bNotes");
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().slice(0, 10);
  notes.addEventListener("input", () => { $("#notesCount").textContent = notes.value.length; });

  const prettyDate = iso => new Date(iso + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); form.querySelector(":invalid").focus(); return; }

    const time = form.querySelector("input[name=bTime]:checked").value;
    const lines = [
      "Hi Gyelson! I'd like to book an appointment.",
      `Name: ${$("#bName").value.trim()}`,
      `Phone: ${$("#bPhone").value.trim()}`,
      `Service: ${serviceSelect.value}`,
      `Preferred: ${prettyDate(dateInput.value)}, ${time.toLowerCase()}`,
    ];
    if (notes.value.trim()) lines.push(`Notes: ${notes.value.trim()}`);
    const message = lines.join("\n");

    $("#bookingText").textContent = message;
    const sendLink = $("#sendLink");
    if (STUDIO.whatsapp) {
      sendLink.textContent = "Send on WhatsApp";
      sendLink.href = `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(message)}`;
      $("#sendHint").textContent = "WhatsApp opens with your message filled in. Just press send.";
    } else {
      sendLink.textContent = "Open Instagram chat";
      sendLink.href = `https://ig.me/m/${STUDIO.instagram}`;
      await copy(message, false);
    }
    form.classList.add("d-none");
    result.classList.remove("d-none");
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#copyBtn").addEventListener("click", () => copy($("#bookingText").textContent, true));
  $("#editBtn").addEventListener("click", () => { result.classList.add("d-none"); form.classList.remove("d-none"); });

  async function copy(text, announce) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {} t.remove();
    }
    if (announce) bootstrap.Toast.getOrCreateInstance($("#copyToast")).show();
  }

  /* Show phone row only when a number is configured */
  if (STUDIO.whatsapp) {
    const pretty = "+" + STUDIO.whatsapp.replace(/^(\d{2})(\d{5})(\d{5})$/, "$1 $2 $3");
    const link = $("#phoneLink"); link.textContent = pretty; link.href = `https://wa.me/${STUDIO.whatsapp}`;
    $$(".js-phone-row").forEach(el => el.classList.remove("d-none"));
  }
});
