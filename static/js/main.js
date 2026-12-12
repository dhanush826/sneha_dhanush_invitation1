(() => {
  const makeStars = (containerId, count) => {
    const host = document.getElementById(containerId);
    if (!host) return;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("i");
      star.className = "star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      star.style.opacity = `${0.25 + Math.random() * 0.7}`;
      host.appendChild(star);
    }
  };

  makeStars("introStars", 48);
  makeStars("heroStars", 42);

  const openButton = document.getElementById("openButton");
  const intro = document.getElementById("intro");
  const invitation = document.getElementById("invitation");
  const touchTitle = document.getElementById("touchTitle");
  const touchNote = document.getElementById("touchNote");
  let opened = false;
  let holdTimer = null;
  let progressFrame = null;
  let holdStartedAt = 0;
  const HOLD_DURATION = 1450;

  const resetHold = () => {
    if (opened) return;
    if (holdTimer) window.clearTimeout(holdTimer);
    if (progressFrame) window.cancelAnimationFrame(progressFrame);
    holdTimer = null;
    progressFrame = null;
    openButton.classList.remove("is-charging");
    openButton.style.setProperty("--hold-progress", "0");
    touchTitle.textContent = "HOLD THE MOONSTONE";
    touchNote.textContent = "KEEP HOLDING AS THE STARS ALIGN";
  };

  const animateHold = (now) => {
    if (opened || !openButton.classList.contains("is-charging")) return;
    const elapsed = now - holdStartedAt;
    const progress = Math.min(1, elapsed / HOLD_DURATION);
    openButton.style.setProperty("--hold-progress", String(progress));
    if (progress < 1) {
      progressFrame = window.requestAnimationFrame(animateHold);
    }
  };

  const beginHold = (event) => {
    if (opened || openButton.disabled) return;
    if (event && event.cancelable) event.preventDefault();
    if (holdTimer) window.clearTimeout(holdTimer);
    openButton.classList.add("is-charging");
    touchTitle.textContent = "THE STARS ARE WAKING";
    touchNote.textContent = "DON'T LET GO…";
    holdStartedAt = performance.now();
    progressFrame = window.requestAnimationFrame(animateHold);
    holdTimer = window.setTimeout(revealInvitation, HOLD_DURATION);
  };

  const revealInvitation = () => {
    if (opened) return;
    opened = true;
    if (progressFrame) window.cancelAnimationFrame(progressFrame);
    openButton.classList.add("is-releasing");
    touchTitle.textContent = "A WISH HAS BLOOMED";
    touchNote.textContent = "YOUR CELEBRATION IS READY";
    intro.classList.add("leaving", "stars-awakened");
    window.setTimeout(() => {
      intro.style.display = "none";
      invitation.classList.add("show");
      invitation.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => invitation.classList.add("visible"));
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 1050);
  };

  openButton.addEventListener("pointerdown", beginHold);
  openButton.addEventListener("pointerup", resetHold);
  openButton.addEventListener("pointerleave", resetHold);
  openButton.addEventListener("pointercancel", resetHold);
  openButton.addEventListener("contextmenu", (event) => event.preventDefault());
  openButton.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (!openButton.classList.contains("is-charging")) {
        beginHold(event);
      }
    }
  });
  openButton.addEventListener("keyup", (event) => {
    if (event.key === " " || event.key === "Enter") resetHold();
  });

  // Countdown to the event date, using the visitor's local clock.
  const eventDate = new Date("2027-03-11T10:00:00");
  const updateCountdown = () => {
    const remaining = Math.max(0, eventDate.getTime() - Date.now());
    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining % 86400000) / 3600000),
      minutes: Math.floor((remaining % 3600000) / 60000),
      seconds: Math.floor((remaining % 60000) / 1000)
    };
    Object.entries(values).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = String(value).padStart(2, "0");
    });
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();
