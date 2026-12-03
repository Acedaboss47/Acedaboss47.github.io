let randomInt = Math.floor(Math.random() * 4);
let image = document.querySelector('.cutout');

if (randomInt == 0 || randomInt == 1) {
  image.style.top = '0';
  image.style.bottom = 'auto';
}

if (randomInt == 0 || randomInt == 2) {
  image.style.left = '0';
  image.style.right = 'auto';
}