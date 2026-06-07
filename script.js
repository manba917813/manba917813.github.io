const root = document.documentElement;
const themeButtons = [...document.querySelectorAll("[data-set-theme]")];
const themeColor = document.querySelector('meta[name="theme-color"]');
const copyButton = document.querySelector("#copy-email");
const toast = document.querySelector("#toast");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");

const themeColors = {
  light: "#f5f5f7",
  dark: "#050506",
  vangogh: "#071528",
};

let toastTimer;

function applyTheme(theme, persist = false) {
  root.dataset.theme = theme;
  themeColor.content = themeColors[theme];

  themeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.setTheme === theme),
    );
  });

  if (persist) {
    localStorage.setItem("card-theme", theme);
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

async function copyEmail() {
  const email = copyButton.dataset.email;

  try {
    await navigator.clipboard.writeText(email);
    showToast("邮箱已复制");
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = email;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.append(textArea);
    textArea.select();

    const copied = document.execCommand("copy");
    textArea.remove();
    showToast(copied ? "邮箱已复制" : `邮箱：${email}`);
  }
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.setTheme, true);
  });
});

copyButton.addEventListener("click", copyEmail);

systemTheme.addEventListener("change", (event) => {
  if (!localStorage.getItem("card-theme")) {
    applyTheme(event.matches ? "dark" : "light");
  }
});

applyTheme(root.dataset.theme || "light");
