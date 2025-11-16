let slides = [
  "./img/слайдер баннер.png",
  "./img/слайдер баннер.png",
  "./img/слайдер баннер.png",
  "./img/слайдер баннер.png",
  "./img/слайдер баннер.png",
  "./img/слайдер баннер.png"
];

let index = 0;
let background = document.querySelector('.background');
let dots = document.querySelectorAll('.empty1, .empty2, .empty3, .empty4, .empty5, .empty6');
let right = document.querySelector('.right');
let left = document.querySelector('.left');
let animating = false;

// Показ слайда с плавным переходом
function showSlide(i) {
  if (animating) return;
  animating = true;

  if (i < 0) i = slides.length - 1;
  if (i >= slides.length) i = 0;

  background.classList.add('fade'); // начинаем исчезновение

  setTimeout(() => {
    background.src = slides[i];
    dots.forEach(dot => dot.classList.remove('active'));
    dots[i].classList.add('active');
  }, 300); // смена картинки в середине анимации

  setTimeout(() => {
    background.classList.remove('fade'); // плавное появление
    index = i;
    animating = false;
  }, 600);
}

// Клики по стрелкам
right.addEventListener('click', () => showSlide(index + 1));
left.addEventListener('click', () => showSlide(index - 1));

// Клики по кружочкам
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => showSlide(i));
});

// Инициализация
showSlide(index);





