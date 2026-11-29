document.addEventListener("DOMContentLoaded", () => {
  // Progressive disclosure for expandable notes and future case study/prototype hooks
  const toggleButtons = document.querySelectorAll("[data-toggle-target]");

  toggleButtons.forEach((button) => {
    const targetId = button.getAttribute("data-toggle-target");
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  // Highlight active section link in navigation as the user scrolls
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeHash = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === activeHash) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
});
