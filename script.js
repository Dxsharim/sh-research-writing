/*
 * ============================================================
 *  EDIT YOUR CONTACT DETAILS HERE  (then re-upload script.js)
 * ============================================================
 *  CONTACT_EMAIL   : your email address — the contact form opens
 *                    the visitor's email app addressed to you.
 *  CONTACT_PHONE   : your phone number as shown in the footer
 *                    (leave "" to show the placeholder text).
 *  WHATSAPP_NUMBER : your WhatsApp digits only, including country
 *                    code, no "+" or spaces (e.g. 15551234567).
 *                    Until this is changed from the placeholder,
 *                    every WhatsApp button guides visitors to the
 *                    enquiry form instead of opening WhatsApp.
 *  This is a static site: no data is sent or stored by the page.
 * ============================================================
 */
const CONTACT_EMAIL = "shresearchwriting@gmail.com";
const CONTACT_PHONE = "7253839035";
const WHATSAPP_NUMBER = "917253839035";

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
  });
});

/* Map every "Discuss / specialty" click to the closest form option,
 * so the Service Required field is already filled in on arrival. */
const SERVICE_FORM_MAP = {
  "patent drafting assistance": "Analysis & Specialist Support",
  "data analysis and interpretation": "Analysis & Specialist Support",
  "scopus / wos journal publication guidance": "Publication & Submission",
  "book & book chapter publication support": "Publication & Submission",
  "manuscript editing and formatting": "Editing, Formatting & Research Integrity",
  "research paper & review article support": "Writing & Research Development",
  "research proposal & synopsis development": "Writing & Research Development",
};

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#service");
    if (!select) return;
    const requested = (link.dataset.service || "").toLowerCase();
    const target = (SERVICE_FORM_MAP[requested] || requested).toLowerCase();
    const option =
      [...select.options].find((item) => item.textContent.toLowerCase() === target) ||
      [...select.options].find((item) => {
        const label = item.textContent.toLowerCase();
        return target.includes(label.split(" ")[0]) || label.includes(target.split(" ")[0]);
      });
    if (option) select.value = option.value;
  });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const whatsappDigits = String(WHATSAPP_NUMBER).replace(/\D/g, "");
const isWhatsAppReady =
  whatsappDigits.length >= 8 && whatsappDigits.length <= 15 && WHATSAPP_NUMBER !== "EDIT_WHATSAPP_NUMBER";

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const label = link.querySelector("[data-whatsapp-label]");
  link.dataset.ready = String(isWhatsAppReady);
  if (isWhatsAppReady) {
    link.href = `https://wa.me/${whatsappDigits}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (label) label.textContent = CONTACT_PHONE || "Message us on WhatsApp";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (formStatus) formStatus.textContent = "Thank you for your interest. Please use the enquiry form below and we will be in touch.";
      document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});

const emailDisplay = document.querySelector("[data-email-display]");
if (CONTACT_EMAIL && emailDisplay) {
  emailDisplay.textContent = CONTACT_EMAIL;
  emailDisplay.innerHTML = "";
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:${CONTACT_EMAIL}`;
  emailLink.textContent = CONTACT_EMAIL;
  emailDisplay.append(emailLink);
}
const phoneDisplay = document.querySelector("[data-phone-display]");
if (CONTACT_PHONE && phoneDisplay) {
  phoneDisplay.textContent = "";
  const phoneLink = document.createElement("a");
  phoneLink.href = `tel:+91${CONTACT_PHONE.replace(/\D/g, "")}`;
  phoneLink.textContent = CONTACT_PHONE;
  phoneDisplay.append(phoneLink);
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  const fields = [...contactForm.querySelectorAll("input[required], select[required], textarea[required]")];
  let firstInvalid = null;
  fields.forEach((field) => {
    const valid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!valid));
    if (!valid && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    firstInvalid.focus();
    formStatus.textContent = "Please complete the required fields with valid information.";
    return;
  }

  const formData = new FormData(contactForm);
  const subject = `Research enquiry: ${formData.get("service")}`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Phone: ${formData.get("phone") || "Not provided"}`,
    `Service required: ${formData.get("service")}`,
    "",
    "Message:",
    formData.get("message"),
  ].join("\n");

  if (isWhatsAppReady) {
    window.open(`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    formStatus.textContent = "Thank you. WhatsApp should open with your enquiry prepared — review it there and press send.";
    return;
  }

  if (!CONTACT_EMAIL) {
    formStatus.textContent = "Thank you — your details are complete. Our enquiry channel is being finalised, so please check back shortly or reach us via WhatsApp once the number is live.";
    return;
  }

  window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.textContent = "Thank you. Your email app should open with your enquiry prepared — review it there and send when ready.";
});

contactForm?.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
  field.addEventListener("change", () => field.removeAttribute("aria-invalid"));
});
