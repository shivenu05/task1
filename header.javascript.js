const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;

    // Close all active sections
    document.querySelectorAll(".accordion-content.active").forEach(activeContent => {
      activeContent.classList.remove("active");
    });

    // Toggle this section active state
    content.classList.toggle("active");
  });
});