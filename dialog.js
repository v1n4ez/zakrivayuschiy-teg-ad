// Скрипт модального окна: кнопка в подвале открывает диалог, кнопка ОК закрывает его.

const dialog = document.querySelector(".dialog");
const openButton = document.querySelector(".footer__button");
const closeButton = document.querySelector(".dialog__button");

openButton.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});
