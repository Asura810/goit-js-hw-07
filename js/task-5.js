function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const body = document.body;
const colorSpan = document.querySelector(".color");
const changeColorBtn = document.querySelector(".change-color");

// Добавляем обработчик клика на кнопку
changeColorBtn.addEventListener("click", () => {
  const randomColor = getRandomHexColor();

  // Задаем цвет фона через inline-стиль
  body.style.backgroundColor = randomColor;

  // Показываем значение цвета в span
  colorSpan.textContent = randomColor;
});
