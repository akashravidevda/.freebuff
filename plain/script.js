const navigation = document.getElementById("site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const compactNavigation = matchMedia("(max-width: 1110px)");
const glassNavigation = matchMedia("(max-width: 760px)");
const siteHeader = document.querySelector(".site-header");

function updateHeaderOffset() {
  if (menuToggle.getAttribute("aria-expanded") === "true") return;
  const height = Math.ceil(siteHeader.getBoundingClientRect().height);
  document.documentElement.style.setProperty("--header-height", `${height}px`);
}

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  navigation.hidden = compactNavigation.matches && !open;
}

function updateNavigation() {
  const restoreFocus = compactNavigation.matches && navigation.contains(document.activeElement);
  menuToggle.hidden = !compactNavigation.matches;
  setMenu(false);
  if (restoreFocus) menuToggle.focus();
}

updateNavigation();
updateHeaderOffset();
new ResizeObserver(updateHeaderOffset).observe(siteHeader);
compactNavigation.addEventListener("change", updateNavigation);

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  const href = link.getAttribute("href");
  const destination = href.startsWith("#") && document.getElementById(href.slice(1));
  setMenu(false);
  if (destination) {
    if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (menuToggle.getAttribute("aria-expanded") === "true" && siteHeader.contains(event.target)) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!glassNavigation.matches || menuToggle.getAttribute("aria-expanded") !== "true" || siteHeader.contains(event.target)) return;
  const restoreFocus = navigation.contains(document.activeElement);
  setMenu(false);
  if (restoreFocus) menuToggle.focus({ preventScroll: true });
});

siteHeader.addEventListener("focusout", event => {
  if (glassNavigation.matches && event.relatedTarget && !siteHeader.contains(event.relatedTarget) && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
  }
});

function setupProjectRail(rail) {
  const projectStatus = document.getElementById("project-status");
  const controls = document.querySelector(".work-controls");
  const previous = controls.querySelector("[data-previous]");
  const next = controls.querySelector("[data-next]");
  const projects = Array.from(rail.children);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let leadingProject = 0;
  let announce = false;
  let scrollTimer;

  function visibleCount() {
    return Number(getComputedStyle(rail).getPropertyValue("--visible-cards"));
  }

  function projectOffset(index) {
    return projects[index].offsetLeft - projects[0].offsetLeft;
  }

  function updateRail() {
    const visible = visibleCount();
    const last = Math.max(0, projects.length - visible);
    leadingProject = Math.min(last, projects.reduce((nearest, project, index) => (
      Math.abs(projectOffset(index) - rail.scrollLeft) < Math.abs(projectOffset(nearest) - rail.scrollLeft) ? index : nearest
    ), 0));
    previous.setAttribute("aria-disabled", String(leadingProject === 0));
    next.setAttribute("aria-disabled", String(leadingProject >= last));
    if (!last && controls.contains(document.activeElement)) {
      const heading = document.getElementById("work-title");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    controls.hidden = !last;
    if (announce) {
      projectStatus.textContent = `Showing project ${leadingProject + 1}${visible > 1 ? ` to ${Math.min(projects.length, leadingProject + visible)}` : ""} of ${projects.length}.`;
      announce = false;
    }
  }

  function moveRail(button, direction) {
    if (button.getAttribute("aria-disabled") === "true") return;
    announce = true;
    const target = Math.max(0, Math.min(projects.length - visibleCount(), leadingProject + direction));
    rail.scrollTo({ left: projectOffset(target), behavior: reducedMotion.matches ? "instant" : "smooth" });
  }

  previous.addEventListener("click", () => moveRail(previous, -1));
  next.addEventListener("click", () => moveRail(next, 1));
  rail.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(updateRail, 90);
  }, { passive: true });
  new ResizeObserver(() => {
    const target = Math.min(leadingProject, Math.max(0, projects.length - visibleCount()));
    rail.scrollLeft = projectOffset(target);
    updateRail();
  }).observe(rail);
  updateRail();
}

const rail = document.getElementById("project-rail");
if (rail) setupProjectRail(rail);
