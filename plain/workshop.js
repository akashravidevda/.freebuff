const countdown = document.querySelector(".workshop-countdown");
const countdownTitle = document.getElementById("countdown-title");
const countdownState = document.getElementById("countdown-state");
const sessionElement = document.getElementById("workshop-session");

const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;
const SESSION_WEEKDAYS = new Set([0, 2]); // Sunday & Tuesday
const SESSION_START_HOUR_IST = 11;
const SESSION_START_MINUTE_IST = 0;
const CLOSE_OFFSET_MINUTES = 60; // Closes 1 hour before (10:00 AM IST)

function timestampWithTimezone(value) {
  if (!/(Z|[+-][0-9]{2}:[0-9]{2})$/i.test(value)) return NaN;
  return Date.parse(value);
}

function getNextWorkshopSchedule(nowMs = Date.now()) {
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const baseYear = istNow.getUTCFullYear();
  const baseMonth = istNow.getUTCMonth();
  const baseDay = istNow.getUTCDate();

  for (let offsetDays = 0; offsetDays <= 7; offsetDays++) {
    const candidateIst = new Date(Date.UTC(baseYear, baseMonth, baseDay + offsetDays));
    if (!SESSION_WEEKDAYS.has(candidateIst.getUTCDay())) continue;

    const sessionStartMs =
      Date.UTC(
        candidateIst.getUTCFullYear(),
        candidateIst.getUTCMonth(),
        candidateIst.getUTCDate(),
        SESSION_START_HOUR_IST,
        SESSION_START_MINUTE_IST,
        0,
        0
      ) - IST_OFFSET_MS;

    const registrationClosesMs = sessionStartMs - CLOSE_OFFSET_MINUTES * 60 * 1000;
    if (registrationClosesMs > nowMs) {
      return { sessionStartMs, registrationClosesMs };
    }
  }
  return { sessionStartMs: NaN, registrationClosesMs: NaN };
}

const explicitClosesAt = timestampWithTimezone(countdown.dataset.registrationCloses);
const explicitStartsAt = timestampWithTimezone(countdown.dataset.sessionStart);
const hasExplicitSchedule = Number.isFinite(explicitClosesAt) || Number.isFinite(explicitStartsAt);

const displayDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata"
});

let schedule = hasExplicitSchedule
  ? { registrationClosesMs: explicitClosesAt, sessionStartMs: explicitStartsAt }
  : getNextWorkshopSchedule(Date.now());

const applyScheduleLabels = () => {
  if (Number.isFinite(schedule.sessionStartMs)) {
    sessionElement.textContent = `${displayDate.format(schedule.sessionStartMs)} IST`;
  }
  if (Number.isFinite(schedule.registrationClosesMs)) {
    countdownTitle.textContent = "Registration closes in";
    countdownState.textContent = `Closes ${displayDate.format(schedule.registrationClosesMs)} IST`;
  }
};

applyScheduleLabels();

if (Number.isFinite(schedule.registrationClosesMs)) {
  const units = [...countdown.querySelectorAll("[data-unit]")];
  let interval;
  const updateCountdown = () => {
    const now = Date.now();
    if (!hasExplicitSchedule && now >= schedule.registrationClosesMs) {
      schedule = getNextWorkshopSchedule(now);
      applyScheduleLabels();
    }

    const remaining = Math.max(0, Math.ceil((schedule.registrationClosesMs - now) / 1000));
    const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
    units.forEach((unit, index) => {
      unit.textContent = String(values[index]).padStart(2, "0");
    });
    if (remaining === 0 && hasExplicitSchedule) {
      countdownTitle.textContent = "Registration closed";
      countdownState.textContent = "Contact us for the next session.";
      clearInterval(interval);
    }
    return remaining > 0 || !hasExplicitSchedule;
  };

  if (updateCountdown()) interval = setInterval(updateCountdown, 1000);
}

const registrationForm = document.getElementById("workshop-registration-form");
const registrationNote = document.getElementById("registration-note");
const fields = registrationForm.elements;
registrationForm.querySelector('button[type="submit"]').disabled = false;

registrationForm.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const name of ["full-name", "business"]) {
    const field = fields.namedItem(name);
    if (!field.value.trim()) {
      field.setCustomValidity("Please fill in this field.");
      field.reportValidity();
      return;
    }
  }

  const phone = fields.namedItem("phone");
  const digits = phone.value.replace(/\D/g, "");
  if (!/^\+?[0-9() .-]+$/.test(phone.value.trim()) || digits.length < 7 || digits.length > 15) {
    phone.setCustomValidity("Enter a valid WhatsApp number, including your country code.");
    phone.reportValidity();
    return;
  }

  const details = new FormData(registrationForm);
  const subject = "Grow My Customers workshop seat request";
  const message = [
    "Hello Sunkiran Dimex,",
    "",
    "I'd like to request a seat for the next Grow My Customers workshop.",
    "",
    `Full name: ${details.get("full-name").trim()}`,
    `WhatsApp number: ${details.get("phone").trim()}`,
    `Email address: ${details.get("email").trim()}`,
    `Business: ${details.get("business").trim()}`
  ].join("\r\n");
  const draft = document.createElement("a");
  draft.href = `mailto:connect@sunkirandimex.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  draft.textContent = "Open the email draft again";
  registrationNote.replaceChildren("Send the draft from your email app to request a seat. ", draft, ".");
  draft.click();
});
