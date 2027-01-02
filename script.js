// Style Avenue site interactions
const EDITOR_EMAIL = "mehreenjavaid735@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

const guestForm = document.getElementById("guestForm");
if (guestForm) {
  guestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(guestForm);
    const subject = encodeURIComponent("Guest post pitch: " + (data.get("topic") || ""));
    const body = encodeURIComponent(
      "Name: " + (data.get("name") || "") + "\n" +
      "Email: " + (data.get("email") || "") + "\n" +
      "Topic: " + (data.get("topic") || "") + "\n\n" +
      "Article idea:\n" + (data.get("idea") || "")
    );
    window.location.href = "mailto:" + EDITOR_EMAIL + "?subject=" + subject + "&body=" + body;
  });
}
