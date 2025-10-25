// 🌿 Limerance Site JS

document.addEventListener("DOMContentLoaded", () => {
  console.log("Limerance site loaded 🌿");

  // ✅ Initialize EmailJS
  emailjs.init("lWBxWhv-oTE5GHZgw");

  const form = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");
  const sendBtn = document.getElementById("send-btn");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // ✅ Basic validation
    if (name.length < 2) return showMessage("Please enter your full name.", "danger");
    if (!validateEmail(email)) return showMessage("Please enter a valid email address.", "danger");
    if (message.length < 10) return showMessage("Your message should be at least 10 characters.", "danger");

    const serviceID = "service_3s6scqf";
    const templateID = "template_m5bmjc6";

    sendBtn.textContent = "Sending...";
    showMessage("⏳ Sending message...", "secondary");

    try {
      await emailjs.send(serviceID, templateID, { name, email, message });

      showMessage("✅ Message sent successfully! We'll get back to you soon.", "success");
      sendBtn.textContent = "Send Message";
      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      showMessage("❌ Failed to send message. Please try again later.", "danger");
      sendBtn.textContent = "Send Message";
    }
  });

  // ✅ Email format checker
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // ✅ Show alert text below form
  function showMessage(text, type) {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className = `mt-3 text-center fw-semibold text-${type}`;
  }
});
