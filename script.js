/* =========================================================
   NexaTech Solutions: EDIT YOUR DETAILS HERE
   ========================================================= */
const CONFIG = {
  // Country code + number, digits only. Example for India: "919876543210"
  whatsappNumber: "910000000000",
  whatsappMessage: "Hello NexaTech Solutions, I would like to discuss a project.",

  email: "hello@example.com",
  emailSubject: "Project enquiry for NexaTech Solutions",

  phone: "+91 00000 00000",
  address: "Your office address, City, Country",
  hours: "Monday to Saturday, 9:30 am to 6:30 pm",

  // Replace with your profile URLs. Set any to "" to hide that link.
  social: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    x: "https://x.com/",
  },
};

/* Content for the "Learn More" and "View details" dialogs */
const service = (title, text, items) => ({ title, text, items, listTitle: "What's included", quote: title });
const demo = (title, text, items, quote) => ({ title: title + " (demo)", text, items, listTitle: "Features demonstrated", quote });
const DETAILS = {
  web: service("Business Website Development", "A professional website is often the first meeting with a new customer. We design and build one that loads quickly, reads clearly and makes it easy to get in touch.", ["Custom page design and copy structure", "Mobile and tablet layouts", "Enquiry forms, maps and WhatsApp links", "On-page SEO setup", "Handover and training"]),
  shop: service("E-commerce Website Development", "Sell online with a store that fits your products, delivery model and team size.", ["Product catalogue and search", "Cart and checkout", "Payment gateway integration", "Order and inventory management", "Sales reporting"]),
  software: service("Custom Software Development", "When spreadsheets and off-the-shelf apps stop fitting, we build a tool around your actual workflow.", ["Process mapping", "Web apps and dashboards", "User roles and permissions", "Integration with existing tools", "Documentation and support"]),
  ai: service("AI & Automation Solutions", "We find the tasks your team repeats every day and automate the ones where it clearly pays off, with a person in control of important decisions.", ["Customer support assistants", "Lead capture and follow-up", "Document and data processing", "Automated reports", "Staff training"]),
  restaurant: service("Restaurant Management Solutions", "One system for the front of house, the kitchen and the owner.", ["Table and reservation management", "Point of sale and billing", "Kitchen order display", "Inventory alerts", "Daily sales dashboard"]),
  hospital: service("Hospital Management Solutions", "Administrative software for clinics and hospitals, planned with attention to privacy and the regulations that apply to you.", ["Appointment scheduling", "Patient records", "Billing and pharmacy modules", "Department dashboards", "Role-based access"]),
  school: service("School and College Management Systems", "Bring day-to-day academic administration into one system for staff, students and parents.", ["Online admissions", "Attendance and timetables", "Fee collection and reminders", "Exams and results", "Parent and student portals"]),
  marketing: service("Digital Marketing and SEO", "We improve how easily customers find you, and report on what is working in language you can act on.", ["Technical and local SEO", "Google Business Profile setup", "Search and social ad campaigns", "Content planning", "Monthly reporting"]),
  consulting: service("Business Technology Consulting", "A second opinion before you spend. We review how you work today and give you a prioritised, costed plan.", ["Technology audit", "Digital roadmap", "Software and vendor comparison", "Budget planning", "Security basics review"]),
  "p-restaurant": demo("Restaurant Website", "A sample concept for a fictional restaurant, Saffron Table, designed to turn hungry visitors into reservations.", ["Online table booking", "Digital menu", "Directions and opening hours", "WhatsApp enquiries"], "Restaurant Management Solutions"),
  "p-hospital": demo("Hospital Management Website", "A sample concept for a fictional clinic, CityCare, pairing patient booking with a staff dashboard.", ["Doctor and department listings", "Appointment scheduling", "Front desk dashboard", "Role-based staff access"], "Hospital Management Solutions"),
  "p-academy": demo("Educational Academy Website", "A sample concept for a fictional school, Brightpath Academy, built around the admissions season.", ["Course catalogue", "Admissions enquiry form", "Events and notices", "Parent portal entry point"], "School and College Management Systems"),
  "p-corporate": demo("Business Corporate Website", "A sample concept for a fictional firm, Meridian Advisory, structured to build trust and book first calls.", ["Service pages", "Team profiles", "Insights section", "Consultation booking"], "Business Website Development"),
};

/* ========================================================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const toast = (() => {
  let timer;
  return (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("show"), 5000);
  };
})();

/* Apply CONFIG to the page */
const waNumber = CONFIG.whatsappNumber.replace(/\D/g, "");
const waReady = waNumber.length >= 8 && !/0{8}/.test(waNumber);
const waUrl = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
const mailUrl = (body = "") =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(CONFIG.emailSubject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");

$$("[data-whatsapp]").forEach((a) => {
  a.href = waUrl(CONFIG.whatsappMessage);
  a.target = "_blank";
  a.rel = "noopener";
  a.addEventListener("click", (e) => {
    if (waReady) return;
    e.preventDefault();
    toast("WhatsApp number not set yet. Add it as whatsappNumber in script.js.");
  });
});
$$("[data-email]").forEach((a) => (a.href = mailUrl()));
$$("[data-phone]").forEach((a) => (a.href = "tel:" + CONFIG.phone.replace(/[^\d+]/g, "")));
$$("[data-config]").forEach((el) => (el.textContent = CONFIG[el.dataset.config]));
$$("[data-social]").forEach((a) => {
  const url = CONFIG.social[a.dataset.social];
  if (url) a.href = url; else a.parentElement.hidden = true;
});
$("#year").textContent = new Date().getFullYear();

/* Mobile navigation */
const nav = $("#nav"), burger = $("#burger");
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("click", (e) => { if (!e.target.closest(".header")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); }
});

/* Header border + active link */
const sections = [...$$("main section[id]")];
function onScroll() {
  $("#header").classList.toggle("scrolled", scrollY > 8);
  let current = "home";
  for (const s of sections) if (s.getBoundingClientRect().top < 140) current = s.id;
  $$(".nav li a").forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Subtle reveal on scroll */
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -30px" });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* Quote buttons: preselect service, go to form */
const form = $("#lead-form"), ready = $("#form-ready");
function requestQuote(name) {
  ready.hidden = true;
  form.hidden = false;
  form.service.value = name;
  check(form.service, true);
  $("#contact").scrollIntoView();
  form.elements.name.focus({ preventScroll: true });
}
$$("[data-quote]").forEach((b) => b.addEventListener("click", () => requestQuote(b.dataset.quote)));

/* Details dialog */
const modal = $("#modal");
let modalQuote = "";
$$("[data-modal]").forEach((b) => b.addEventListener("click", () => {
  const d = DETAILS[b.dataset.modal];
  modalQuote = d.quote;
  $("#modal-title").textContent = d.title;
  $("#modal-text").textContent = d.text;
  $("#modal-list-title").textContent = d.listTitle;
  $("#modal-list").replaceChildren(...d.items.map((t) =>
    Object.assign(document.createElement("li"), { textContent: t })));
  modal.showModal();
}));
$(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
});
$("#modal-cta").addEventListener("click", () => {
  modal.close();
  requestAnimationFrame(() => requestQuote(modalQuote));
});

/* Form validation */
const rules = {
  name: (v) => (v.length < 2 ? "Enter your full name." : ""),
  business: (v) => (v.length < 2 ? "Enter your business name." : ""),
  email: (v) => (/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v) ? "" : "Enter a valid email, like you@company.com."),
  phone: (v) => {
    const n = v.replace(/\D/g, "").length;
    return /^\+?[\d\s().-]+$/.test(v) && n >= 7 && n <= 15 ? "" : "Enter a valid phone number (7 to 15 digits).";
  },
  service: (v) => (v ? "" : "Choose a service, or select “Not sure yet”."),
  description: (v) => (v.length < 15 ? "Describe your project in at least 15 characters." : ""),
};
function check(el, clearOnly = false) {
  const rule = rules[el.name];
  if (!rule) return true;
  const msg = rule(el.value.trim());
  if (clearOnly && msg) return false;
  el.setAttribute("aria-invalid", !!msg);
  $(`#${el.name}-error`).textContent = msg;
  return !msg;
}
form.addEventListener("focusout", (e) => { if (e.target.value) check(e.target); });
form.addEventListener("input", (e) => {
  if (e.target.getAttribute("aria-invalid") === "true") check(e.target);
});

let message = "";
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalid = Object.keys(rules).map((k) => form.elements[k]).filter((el) => !check(el));
  if (invalid.length) { invalid[0].focus(); return; }
  const v = (k) => form.elements[k].value.trim();
  message = [
    "Quote request for NexaTech Solutions", "",
    `Name: ${v("name")}`, `Business: ${v("business")}`,
    `Email: ${v("email")}`, `Phone: ${v("phone")}`,
    `Service: ${v("service")}`, `Budget: ${v("budget") || "Not specified"}`,
    "", "Project description:", v("description"),
  ].join("\n");
  $("#summary").textContent = message;
  form.hidden = true;
  ready.hidden = false;
  ready.focus();
});

$("#send-email").addEventListener("click", () => {
  location.href = mailUrl(message);
  toast("Opening your email app. Press send there to deliver your request.");
});
$("#send-whatsapp").addEventListener("click", () => {
  if (!waReady) return toast("WhatsApp number not set yet. Add it as whatsappNumber in script.js.");
  window.open(waUrl(message), "_blank", "noopener");
});
$("#copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(message); toast("Request copied."); }
  catch { toast("Copying is blocked in this browser. Select the text and copy it manually."); }
});
$("#edit").addEventListener("click", () => {
  ready.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});
