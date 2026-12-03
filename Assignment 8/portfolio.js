let day = new Date().getDay();
let greeting;

if (day == 0) {
  greeting = 'Happy Sunday!';
} else if (day == 1) {
  greeting = 'Happy Monday!';
} else if (day == 2) {
  greeting = 'It’s Tuesday, time for web design!';
} else if (day == 3) {
  greeting = 'Happy Wednesday!';
} else if (day == 4) {
  greeting = 'It’s Thursday, time for web design!';
} else if (day == 5) {
  greeting = 'Happy Friday!';
} else {
  greeting = 'Enjoy your Saturday!';
}

let paragraph = document.getElementById('daily-message');
paragraph.textContent = paragraph.textContent + ' ' + greeting;

let logo = document.getElementById('rect1');

if (day == 2 || day == 4) {
  logo.style.fill = '#7c3aed';
}