
document.addEventListener("DOMContentLoaded", function () {
  // Highlight the current page.
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === page) link.classList.add("active");
  });

  // Product search/filter.
  const search = document.querySelector("#productSearch");
  if (search) {
    search.addEventListener("input", function () {
      const term = search.value.toLowerCase().trim();
      document.querySelectorAll(".product").forEach(product => {
        product.style.display = product.textContent.toLowerCase().includes(term) ? "" : "none";
      });
    });
  }

  // Appointment form validation.
  const form = document.querySelector("#appointmentForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = form.elements["name"].value.trim();
      const email = form.elements["email"].value.trim();
      const date = form.elements["date"].value;
      const message = document.querySelector("#formMessage");

      if (!name || !email.includes("@") || !date) {
        message.textContent = "Please enter a valid name, email address and appointment date.";
        return;
      }
      message.textContent = `Thank you, ${name}. Your appointment request has been received for ${date}.`;
      form.reset();
    });
  }

  // Countdown to the first upcoming event.
  document.querySelectorAll("[data-event]").forEach(element => {
    const target = new Date(element.dataset.event).getTime();
    function updateCountdown() {
      const remaining = target - Date.now();
      if (remaining <= 0) {
        element.textContent = "Event is now taking place.";
        return;
      }
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor(remaining / 3600000) % 24;
      const minutes = Math.floor(remaining / 60000) % 60;
      const seconds = Math.floor(remaining / 1000) % 60;
      element.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s remaining`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  });

  // Dynamic copyright year.
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
