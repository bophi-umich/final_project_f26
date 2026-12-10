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

  video.addEventListener('focus', function () {
    video.play();
  });

  video.addEventListener('blur', function () {
    video.pause();
  });
});

function updateKeyboardFocus() {
  var active = document.activeElement;
  var kbCard = null;
  if (active.matches(':focus-visible')) {
    kbCard = active.closest('.card');
  }
  cards.forEach(function (card) {
    card.classList.toggle('kbfocus', card === kbCard);
  });
  document.body.classList.toggle('cardfocused', kbCard !== null);
}

document.addEventListener('focusin', updateKeyboardFocus);

document.addEventListener('focusout', function () {
  setTimeout(updateKeyboardFocus, 0);
});

var words = ['cool!', 'great!', 'swag!'];
var cards = document.querySelectorAll('.card');

cards.forEach(function (card) {
  function showPop(x, y) {
    var pop = document.createElement('span');
    var index = Math.floor(Math.random() * words.length);
    pop.className = 'pop';
    pop.textContent = words[index];
    pop.style.left = x + 'px';
    pop.style.top = y + 'px';
    document.body.appendChild(pop);
    setTimeout(function () {
      pop.classList.add('gone');
    }, 20);
    pop.addEventListener('transitionend', function () {
      pop.remove();
    });
  }

  card.addEventListener('click', function (event) {
    showPop(event.clientX, event.clientY);
  });

  card.addEventListener('focus', function () {
    var video = card.querySelector('video');
    if (video) {
      video.play();
    }
  });

  card.addEventListener('blur', function (event) {
    var video = card.querySelector('video');
    if (video && !card.contains(event.relatedTarget)) {
      video.pause();
    }
  });

  card.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && event.target === card) {
      var rect = card.getBoundingClientRect();
      showPop(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  });
});
