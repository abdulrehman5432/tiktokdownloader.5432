const urlInput = document.getElementById("videoUrl");
const status = document.getElementById("status");
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("pasteBtn").addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (!text) throw new Error("Clipboard is empty.");
    urlInput.value = text.trim();
    status.textContent = "Link pasted. Choose a format and continue.";
  } catch {
    urlInput.focus();
    status.textContent = "Clipboard access was blocked. Press and hold the link box, then tap Paste.";
  }
});

document.getElementById("downloadBtn").addEventListener("click", async () => {
  const url = urlInput.value.trim();
  if (!/^https?:\\/\\/(www\\.)?(tiktok\\.com|vm\\.tiktok\\.com|vt\\.tiktok\\.com)\\//i.test(url)) {
    status.textContent = "Please enter a valid TikTok link.";
    urlInput.focus();
    return;
  }
  status.textContent = "The website design is ready, but a permitted download provider has not been connected yet. No file has been downloaded.";
});
