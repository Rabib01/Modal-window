'use strict';
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnShowModal = document.querySelectorAll('.show-modal');
console.log(btnShowModal);
// modal.classList.remove('hidden');
const openModal = function () {
  console.log('button clicked');
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < btnShowModal.length; i++) {
  // show modal implementation
  btnShowModal[i].addEventListener('click', openModal);
  // close modal implementation
  btnCloseModal.addEventListener('click', closeModal);
  btnCloseModal.addEventListener('click', closeModal);
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// how to respond to keyboard events
/**
 * we need another addEventListener, this is because the keypress event is simply another type of event
 * they are global events
 * keyup = when we lift our finger from the key
 * keydown = when we press
 * keypress = when we keep on pressing the key
 */

//   console.log('Key was pressed'); // key was pressed counter
//   console.log(e); // will give a list of attritutes for all characters of the keyboard
//   console.log(e.key); // wil name the key attribute of the keydown list
//   if (e.key === 'Escape') console.log('Esc was pressed'); // esc dile ei likha ashbe
// we want to close the modal when it does not contin the hidden class
//   if (e.key === 'Escape') {
//     if (!modal.classList.contains('hidden')) {
//       closeModal();
//     }
//   }

/*
// not calling a function means declaring and defining it
// manipulating the classes is the main way that we manippulate web pages
// this is a good practice to have these DOM queries in a variable
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnShowModal = document.querySelectorAll('.show-modal');
// when we select a query selector with a selector that matches multiple elements, only the first one will get selected. .show-modal are three classes with the same name
// NodeList is not an array but it works like an array
console.log(btnShowModal);
// console.log(btnCloseModal);

// liek an if else statement if there is one single line of code, we actually do not have to create a block
for (let i = 0; i < btnShowModal.length; i++) {
  //   console.log(btnShowModal[i].textContent);
  // create an event handler for all of the clicks on these buttons
  // do inside a for loop to select all three buttons at once
  // anonumous function ↪ Function without a name, Function expression : Just produces the value
  // we also dont want to add to the console the event listener
  const closeModal = function () {
    console.log('button clicked');

    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
    // adding and removing classes is the main way that we change styles in a website
  };

  // no function calls are done here
  btnShowModal[i].addEventListener('click', closeModal);
  // click on overlay window to close the modal window or to make it hidden
  btnCloseModal.addEventListener('click', closeModal);
}
// readability is improved
// overlay.addEventListener('click', function () {
//   modal.classList.add('hidden');
//   overlay.classList.add('hidden');
// });
*/
