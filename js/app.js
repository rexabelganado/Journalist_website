// Smooth fade-in on page load
window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1.5s ease";
    setTimeout(() => {
      document.body.style.opacity = "1";
    }, 100);
  });
  