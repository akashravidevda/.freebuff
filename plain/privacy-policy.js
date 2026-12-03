const policyDisclosure = document.querySelector(".policy-disclosure");
const policyDesktop = matchMedia("(min-width: 760px)");
const policyLinks = [...policyDisclosure.querySelectorAll("a")];
const policyHeadings = policyLinks.map(link => document.getElementById(link.hash.slice(1)));
const policyHeader = document.querySelector(".site-header");
let currentPolicyLink;
let pendingPolicyFrame;

function setPolicyLink(link) {
  if (currentPolicyLink === link) return;
  currentPolicyLink?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "location");
  currentPolicyLink = link;
}

function updatePolicyLocation() {
  const headerBottom = policyHeader.getBoundingClientRect().bottom;
  const readingLine = headerBottom + 42;
  const target = policyLinks.findIndex(link => link.hash === location.hash);
  const tops = policyHeadings.map(heading => heading.getBoundingClientRect().top);
  let current = 0;
  for (const [index, top] of tops.entries()) {
    if (top <= readingLine && top > tops[current] + 8) current = index;
  }
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const targetVisible = tops[target] >= headerBottom && tops[target] < window.innerHeight;
  if (target >= 0 && (Math.abs(tops[target] - tops[current]) <= 8 || (atPageEnd && targetVisible))) {
    current = target;
  }
  setPolicyLink(policyLinks[current]);
}

function schedulePolicyLocation() {
  if (pendingPolicyFrame) return;
  pendingPolicyFrame = requestAnimationFrame(() => {
    pendingPolicyFrame = null;
    updatePolicyLocation();
  });
}

function syncPolicyDisclosure() {
  policyDisclosure.open = policyDesktop.matches;
  schedulePolicyLocation();
}

for (const [index, link] of policyLinks.entries()) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!policyDesktop.matches) policyDisclosure.open = false;
    setPolicyLink(link);
    policyHeadings[index].focus({ preventScroll: true });
  });
}

syncPolicyDisclosure();
policyDesktop.addEventListener("change", syncPolicyDisclosure);
window.addEventListener("scroll", schedulePolicyLocation, { passive: true });
window.addEventListener("resize", schedulePolicyLocation);
window.addEventListener("pageshow", schedulePolicyLocation);
