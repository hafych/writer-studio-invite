(() => {
  "use strict";

  const copy = {
    en: {
      title: "You’ve been invited to collaborate",
      body: "Open Writer Studio to review the invitation and join the shared book.",
      ready: "Invitation is ready",
      opening: "Opening Writer Studio…",
      open: "Open Writer Studio",
      copy: "Copy app link",
      copied: "App link copied",
      copyFailed: "Select and copy the link from the address bar",
      hint: "If the app does not open automatically, use the button above.",
      invalidTitle: "This invitation link is incomplete",
      invalidBody: "Ask the book owner to send you a new Writer Studio invitation.",
    },
    ru: {
      title: "Вас пригласили стать соавтором",
      body: "Откройте Writer Studio, проверьте приглашение и присоединитесь к общей книге.",
      ready: "Приглашение готово",
      opening: "Открываем Writer Studio…",
      open: "Открыть Writer Studio",
      copy: "Скопировать ссылку приложения",
      copied: "Ссылка приложения скопирована",
      copyFailed: "Выделите и скопируйте ссылку из адресной строки",
      hint: "Если приложение не открылось автоматически, нажмите кнопку выше.",
      invalidTitle: "В ссылке не хватает данных",
      invalidBody: "Попросите владельца книги отправить новое приглашение Writer Studio.",
    },
  };

  const language = navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
  const text = copy[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const key = element.dataset.copy;
    if (text[key]) element.textContent = text[key];
  });

  const params = new URLSearchParams(window.location.search);
  const project = params.get("project") ?? "";
  const invite = params.get("invite") ?? "";
  const projectIsValid = /^[A-Za-z0-9_-]{1,128}$/.test(project);
  const inviteIsValid =
    invite.length <= 98304 && /^[A-Za-z0-9_-]+={0,2}$/.test(invite);

  const validPanel = document.querySelector("#valid-invite");
  const invalidPanel = document.querySelector("#invalid-invite");

  if (!projectIsValid || !inviteIsValid) {
    invalidPanel.hidden = false;
    return;
  }

  const appUrl = new URL("writerstudio://join");
  appUrl.searchParams.set("project", project);
  appUrl.searchParams.set("invite", invite);
  const appLink = appUrl.toString();
  const openButton = document.querySelector("#open-app");
  const copyButton = document.querySelector("#copy-link");
  const statusText = document.querySelector("#status-text");

  openButton.href = appLink;
  validPanel.hidden = false;

  const markOpening = () => {
    statusText.textContent = text.opening;
  };

  openButton.addEventListener("click", markOpening);
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(appLink);
      copyButton.textContent = text.copied;
      statusText.textContent = text.copied;
    } catch {
      statusText.textContent = text.copyFailed;
    }
  });

  window.setTimeout(() => {
    markOpening();
    window.location.assign(appLink);
  }, 350);
})();
