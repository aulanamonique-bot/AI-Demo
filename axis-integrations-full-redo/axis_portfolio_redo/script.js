const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const openSamples = document.getElementById("openSamples");
if (openSamples) {
  openSamples.addEventListener("click", () => {
    document.getElementById("samples")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

const demoModal = document.getElementById("demoModal");
const dmClose = document.getElementById("dmClose");
const dmIframe = document.getElementById("dmIframe");

function openDemo(href) {
  if (!demoModal || !dmIframe) return;
  dmIframe.src = href;
  demoModal.classList.add("open");
  demoModal.setAttribute("aria-hidden", "false");
}

function closeDemo() {
  if (!demoModal || !dmIframe) return;
  demoModal.classList.remove("open");
  demoModal.setAttribute("aria-hidden", "true");
  dmIframe.src = "";
}

dmClose?.addEventListener("click", closeDemo);
demoModal?.addEventListener("click", (e) => {
  if (e.target === demoModal) closeDemo();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDemo();
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-open]");
  if (!btn) return;
  openDemo(btn.getAttribute("data-open"));
});

const ENDPOINT = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEBAPP_URL_HERE";

const form = document.getElementById("leadForm");
const msg = document.getElementById("msg");
const clearBtn = document.getElementById("clearBtn");

clearBtn?.addEventListener("click", () => {
  form?.reset();
  if (msg) {
    msg.textContent = "";
    msg.className = "msg";
  }
});

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const hp = form.querySelector('input[name="website"]');
  if (hp && hp.value) return;

  const data = Object.fromEntries(new FormData(form).entries());

  if (!ENDPOINT || ENDPOINT.includes("PASTE_YOUR")) {
    if (msg) {
      msg.textContent = "Form is ready. Add your Google Apps Script Web App URL in script.js to save submissions to Sheets.";
      msg.className = "msg";
    }
    return;
  }

  if (msg) {
    msg.textContent = "Submitting…";
    msg.className = "msg";
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });

    const text = await res.text();
    let json = {};
    try { json = JSON.parse(text); } catch (_) {}

    if (res.ok && json.ok) {
      if (msg) {
        msg.textContent = `Submitted successfully (${json.leadId || "ok"})`;
        msg.className = "msg ok";
      }
      form.reset();
    } else {
      if (msg) {
        msg.textContent = `Error: ${json.error || text || "Unknown error"}`;
        msg.className = "msg bad";
      }
    }
  } catch (err) {
    if (msg) {
      msg.textContent = `Error: ${String(err)}`;
      msg.className = "msg bad";
    }
  }
});
