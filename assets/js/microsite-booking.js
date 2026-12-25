(function () {
  "strict";

  const whatsappNumber = "2348109006065";
  const phoneLabel = "+234 810 900 6065";

  window.MicrositeBooking = {
    buildWhatsAppUrl(payload) {
      const details = [
        "Hello Emmanuel, I submitted a booking or service enquiry.",
        payload.niche ? `Portfolio: ${payload.niche}` : "",
        payload.name ? `Name: ${payload.name}` : "",
        payload.email ? `Email: ${payload.email}` : "",
        payload.phone ? `Phone: ${payload.phone}` : "",
        payload.service ? `Service: ${payload.service}` : "",
        payload.currency && payload.estimatedAmount
          ? `Indicative estimate: ${payload.currency === "NGN" ? "₦" : "$"}${payload.estimatedAmount}`
          : "",
        payload.location ? `Location: ${payload.location}` : "",
        payload.preferredDate ? `Preferred date: ${payload.preferredDate}` : "",
        payload.message ? `Requirements: ${payload.message}` : ""
      ].filter(Boolean);
      return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details.join("\n"))}`;
    },

    renderCheckout(statusElement, payload) {
      if (!statusElement) return;
      const url = this.buildWhatsAppUrl(payload);
      statusElement.innerHTML = `Request saved. <a href="${url}" target="_blank" rel="noopener" class="inline-flex items-center rounded-lg bg-[#25D366] px-4 py-2.5 mt-3 font-bold text-white"><i class="fab fa-whatsapp mr-2"></i>Continue on WhatsApp</a>`;
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
      link.href = link.href.replace(/wa\.me\/\d+/, `wa.me/${whatsappNumber}`);
      link.textContent = link.textContent.replace(/\+?234[\s\d]+/, phoneLabel);
    });

    if (!document.getElementById("microsite-whatsapp-button")) {
      const button = document.createElement("a");
      button.id = "microsite-whatsapp-button";
      button.href = `https://wa.me/${whatsappNumber}`;
      button.target = "_blank";
      button.rel = "noopener";
      button.setAttribute("aria-label", "Chat with Emmanuel on WhatsApp");
      button.innerHTML = '<i class="fab fa-whatsapp"></i>';
      button.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:90;width:56px;height:56px;border-radius:999px;background:#25D366;color:white;display:flex;align-items:center;justify-content:center;font-size:24px;text-decoration:none;box-shadow:0 14px 35px rgba(22,101,52,.28)";
      document.body.appendChild(button);
    }
  });
})();
