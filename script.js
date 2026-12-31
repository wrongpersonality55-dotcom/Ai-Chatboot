(() => {
  const config = window.HOOR_CONFIG || {};
  const fallback = "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/releases/latest";
  const releaseUrl = typeof config.releaseUrl === "string" && /^https:\/\//i.test(config.releaseUrl)
    ? config.releaseUrl : fallback;
  const button = document.getElementById("download-button");
  const message = document.getElementById("device-message");
  const androidSteps = document.getElementById("android-steps");
  const desktopNote = document.getElementById("desktop-note");
  const isAndroid = /Android/i.test(navigator.userAgent);

  button.href = releaseUrl;
  if (isAndroid) {
    message.textContent = "Android device detected — open the Hoor web app.";
    androidSteps.hidden = false;
    button.classList.add("download-ready");
  } else {
    message.textContent = "Open the Hoor web app on this device.";
    desktopNote.hidden = false;
  }
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
