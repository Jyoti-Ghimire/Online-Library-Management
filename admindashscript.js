const tabLinks = document.querySelectorAll(".nav-link[data-tab]");
const tabPanels = document.querySelectorAll(".tab-panel");

function showTab(tabName) {
  const selectedPanel = document.querySelector(`.tab-panel.${tabName}`);

  if (!selectedPanel) {
    return;
  }

  tabPanels.forEach((panel) => {
    panel.style.display = panel === selectedPanel ? "block" : "none";
  });

  tabLinks.forEach((link) => {
    const isActive = link.dataset.tab === tabName;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

tabLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showTab(link.dataset.tab);
  });
});

showTab("book-issue-report");
