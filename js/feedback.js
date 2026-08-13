(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const config = window.PROJECT_CONFIG || {};

  function buildEmbedUrl(rawUrl) {
    if (!/^https:\/\//i.test(rawUrl || "")) return "";
    try {
      const url = new URL(rawUrl);
      url.search = "";
      url.searchParams.set("embedded", "true");
      return url.toString();
    } catch {
      return rawUrl;
    }
  }

  function openFeedback() {
    const modal = $("#feedback-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    const frame = $("#feedback-frame");
    if (frame && !frame.getAttribute("src")) frame.src = buildEmbedUrl(config.feedbackFormUrl);
    setTimeout(() => $("#feedback-close")?.focus(), 0);
  }

  function closeFeedback() {
    $("#feedback-modal")?.classList.add("hidden");
  }

  function init() {
    const external = $("#feedback-external");
    if (external && /^https:\/\//i.test(config.feedbackFormUrl || "")) external.href = config.feedbackFormUrl;

    $$("[data-feedback-open], #feedback-button").forEach((button) => button.addEventListener("click", openFeedback));
    $$("#feedback-close, [data-feedback-close]").forEach((button) => button.addEventListener("click", closeFeedback));
    $("#feedback-modal")?.addEventListener("click", (event) => {
      if (event.target === event.currentTarget) closeFeedback();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeFeedback();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
