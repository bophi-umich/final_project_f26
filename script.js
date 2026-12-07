'use strict';

var videos = document.querySelectorAll('video');

videos.forEach(function (video) {
  video.muted = true;
  video.loop = true;

  video.addEventListener('mouseenter', function () {
    video.play();
  });

  video.addEventListener('mouseleave', function () {
    video.pause();
  });
});

var words = ['cool!', 'great!', 'swag!'];
var cards = document.querySelectorAll('.card');

cards.forEach(function (card) {
  card.addEventListener('click', function (event) {
    var pop = document.createElement('span');
    var index = Math.floor(Math.random() * words.length);
    pop.className = 'pop';
    pop.textContent = words[index];
    pop.style.left = event.clientX + 'px';
    pop.style.top = event.clientY + 'px';
    document.body.appendChild(pop);
    setTimeout(function () {
      pop.classList.add('gone');
    }, 20);
    pop.addEventListener('transitionend', function () {
      pop.remove();
    });
  });
});
