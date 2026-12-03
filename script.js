// Fade sections in on scroll and highlight the current one in the menu.
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        reveal.unobserve(e.target);
      }
    });
  });

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const link = document.querySelector(`nav a[href="#${e.target.id}"]`);
      link.classList.toggle("active", e.isIntersecting);
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  document.querySelectorAll("section").forEach((section) => {
    section.classList.add("reveal");
    reveal.observe(section);
    spy.observe(section);
  });
}
