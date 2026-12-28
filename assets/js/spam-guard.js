// Lightweight public-form abuse guard. Firestore rules remain the authoritative
// validation layer; this improves bot resistance and user feedback in the browser.
const guardedFormIds = new Set([
  "contact-form",
  "booking-form",
  "leadForm",
  "consultLeadForm",
  "contactForm",
  "designContactForm"
]);

const guardState = new WeakMap();
const MIN_COMPLETION_MS = 1500;
const SUBMIT_COOLDOWN_MS = 12_000;

const hiddenClass = "absolute -left-[9999px] h-px w-px overflow-hidden";

const setupForm = form => {
  if (!form || !guardedFormIds.has(form.id) || guardState.has(form)) return;
  const startedAt = Date.now();
  const honeypot = document.createElement("input");
  honeypot.type = "text";
  honeypot.name = "website";
  honeypot.autocomplete = "off";
  honeypot.tabIndex = -1;
  honeypot.setAttribute("aria-hidden", "true");
  honeypot.className = hiddenClass;
  form.append(honeypot);
  guardState.set(form, { startedAt, lastSubmitAt: 0, honeypot });
};

const messageFor = (form, message) => {
  const status = form.querySelector('[role="status"]');
  if (status) {
    status.textContent = message;
    status.classList.add("text-red-500");
  }
};

const inspect = form => {
  setupForm(form);
  const state = guardState.get(form);
  if (!state) return null;

  if (state.honeypot.value.trim()) return "Please leave the hidden field empty.";
  if (Date.now() - state.startedAt < MIN_COMPLETION_MS) return "Please take a moment to review your message before sending.";
  if (Date.now() - state.lastSubmitAt < SUBMIT_COOLDOWN_MS) return "Please wait a few seconds before sending another message.";

  const name = form.querySelector('input[id*="name" i]')?.value.trim() || "";
  const email = form.querySelector('input[type="email"]')?.value.trim() || "";
  const message = form.querySelector("textarea")?.value.trim() || "";
  if (name.length > 100) return "Please keep your name under 100 characters.";
  if (email.length > 254) return "Please use a shorter email address.";
  if (message.length > 5000) return "Please keep your message under 5,000 characters.";
  if (/[<>]/.test(`${name}${email}${message}`)) return "HTML tags are not allowed in this form.";

  state.lastSubmitAt = Date.now();
  return null;
};

document.querySelectorAll("form").forEach(setupForm);
document.addEventListener("submit", event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !guardedFormIds.has(form.id)) return;
  const error = inspect(form);
  if (error) {
    event.preventDefault();
    event.stopImmediatePropagation();
    messageFor(form, error);
  }
}, true);

window.PublicFormSpamGuard = { inspect };