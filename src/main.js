window.addEventListener("DOMContentLoaded", () => {
  const actionButton = document.querySelector("#action-button");
  const textInput = document.querySelector("#text-input");
  const welcomeMessage = document.querySelector("#welcome-message");

  actionButton.addEventListener("click", () => {
    const text = textInput.value;
    welcomeMessage.textContent = `Welcome ${text}`;
  });
});