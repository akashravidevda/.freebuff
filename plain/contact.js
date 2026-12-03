const brief = document.getElementById("contact-brief-form");
const goals = brief.elements.namedItem("message");
const goalsCount = brief.querySelector("[data-goals-count]");
const capabilitiesError = brief.querySelector("#contact-capabilities-error");
const serviceOptions = [...brief.querySelectorAll('input[name="services"]')];
const formNote = document.getElementById("contact-form-note");
const requiredFields = [...brief.querySelectorAll("input[required]")];
const submitButton = brief.querySelector('button[type="submit"]');

const updateGoalsCount = () => { goalsCount.textContent = goals.value.length; };
goals.addEventListener("input", updateGoalsCount);
window.addEventListener("pageshow", updateGoalsCount);

for (const option of serviceOptions) {
  option.addEventListener("change", () => {
    if (option.checked) capabilitiesError.hidden = true;
  });
}

function validateField(field) {
  const value = field.value.trim();
  let valid = field.validity.valid && value.length > 0;
  if (field.type === "tel") {
    const count = value.replace(/\D/g, "").length;
    valid = /^\+?[0-9 ()-]+$/.test(value) && count >= 8 && count <= 15;
  }
  const error = document.getElementById(field.getAttribute("aria-describedby"));
  if (valid) field.removeAttribute("aria-invalid");
  else field.setAttribute("aria-invalid", "true");
  error.hidden = valid;
  return valid;
}

for (const field of requiredFields) {
  field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) validateField(field);
  });
}

brief.addEventListener("submit", event => {
  event.preventDefault();
  const invalidFields = requiredFields.filter(field => !validateField(field));
  const selectedServices = serviceOptions.filter(option => option.checked);
  const missingCapability = selectedServices.length === 0;
  capabilitiesError.hidden = !missingCapability;
  if (missingCapability || invalidFields.length) {
    formNote.textContent = "Please review the highlighted fields.";
    (missingCapability ? serviceOptions[0] : invalidFields[0]).focus();
    return;
  }

  const data = new FormData(brief);
  const capabilities = selectedServices.map(option => option.dataset.label);
  const subject = "Sunkiran Dimex strategy consultation request";
  const message = [
    "Hello Sunkiran Dimex,",
    "",
    "I'd like to request a strategy consultation.",
    "",
    `Name: ${data.get("name").trim()}`,
    `WhatsApp number: ${data.get("whatsapp").trim()}`,
    `Email: ${data.get("email").trim()}`,
    `Business / Website / Niche: ${data.get("business").trim()}`,
    ...(capabilities.length ? [`Capabilities: ${capabilities.join(", ")}`] : []),
    ...(goals.value.trim() ? ["", "Project goals:", goals.value.trim()] : [])
  ].join("\r\n");
  const draft = document.createElement("a");
  draft.href = `mailto:connect@sunkirandimex.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  draft.textContent = "Open the email draft again";
  formNote.replaceChildren("Send the draft from your email app to request a consultation. ", draft, ".");
  draft.click();
});

submitButton.disabled = false;
