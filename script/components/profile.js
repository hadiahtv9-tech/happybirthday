(function () {
  window.Components = window.Components || {};

  window.Components.profile = {
    render(container, section, config) {
      const photos = Array.isArray(section.photos) && section.photos.length
        ? section.photos
        : [config.photo].filter(Boolean);

      const div = document.createElement("div");
      div.className = "section section-profile";
      div.innerHTML = `
        <div class="profile-wrapper">
          <div class="profile-photo-grid">
            ${photos.slice(0, 3).map((src, index) => `
              <img src="${src}" alt="photo-${index + 1}" class="profile-picture" />
            `).join("")}
          </div>
        </div>
        <div class="wish">
          <h3 class="wish-hbd">${section.wishTitle || "Happy Birthday!"}</h3>
          <h5 class="wish-text">${section.wishText || ""}</h5>
        </div>
      `;
      // Split wish title into spans for stagger animation
      const hbd = div.querySelector(".wish-hbd");
      hbd.innerHTML = hbd.textContent
        .split("")
        .map((ch) => `<span>${ch}</span>`)
        .join("");

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      // Photos appear with a smooth stagger
      tl.from(el.querySelectorAll(".profile-picture"), {
        duration: 0.7, scale: 0.95, opacity: 0, y: 18, ease: "power2.out", stagger: 0.12,
      }, "-=2")
      // Wish title letters stagger in
      .from(el.querySelectorAll(".wish-hbd span"), {
        duration: 0.5, opacity: 0, y: -30,
        ease: "back.out(1.7)", stagger: 0.06,
      })
      // Color each letter
      .to(el.querySelectorAll(".wish-hbd span"), {
        color: "var(--primary)", duration: 0.4,
        stagger: 0.04, ease: "none",
      }, "-=0.3")
      // Wish text fades in
      .from(el.querySelector(".wish-text"), {
        duration: 0.5, opacity: 0, y: 10,
      }, "-=0.2");
    },

    exit(tl, el) {
      tl.to(el, {
        duration: 0.6, opacity: 0, y: 20,
      });
    },
  };
})();
