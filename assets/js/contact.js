// Contact form: send without leaving the page, then swap the form for a "got it" message.
(() => {
  const form = document.getElementById("contact-form");
  const done = document.getElementById("contact-done");
  const error = document.getElementById("contact-error");
  const button = form.querySelector('[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = new FormData(form);
    const contact = data.get("contact").trim();
    // With an email address, "Reply" in the inbox goes straight to the visitor.
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) data.set("email", contact);

    error.hidden = true;
    button.disabled = true;
    form.classList.add("is-sending");
    try {
      const response = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: data });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Not accepted");
      form.reset();
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      error.hidden = false;
    } finally {
      button.disabled = false;
      form.classList.remove("is-sending");
    }
  });

  document.getElementById("contact-again").addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    document.getElementById("contact-name").focus();
  });
})();
