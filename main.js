let form = document.querySelector(".hero__form");
let input = document.querySelector(".hero__input");
let footText = document.querySelector(".hero__text-foot");
let bikeText = document.querySelector(".hero__text-bike");
let carText = document.querySelector(".hero__text-car");
let planeText = document.querySelector(".hero__text-plane");

let walkSpeed = 2.5;
let bikeSpeed = 20;
let carSpeed = 100;
let planeSpeed = 800;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let distance = Number(input.value);

  // WALK
  let walkTime = distance / walkSpeed;
  footText.textContent = walkTime.toFixed(2) + " hours";

  // BIKE
  let bikeTime = distance / bikeSpeed;
  bikeText.textContent = bikeTime.toFixed(2) + " hours";

  // CAR
  let carTime = distance / carSpeed;
  carText.textContent = carTime.toFixed(2) + " hours";

  // PLANE
  let planeTime = distance / planeSpeed;
  planeText.textContent = planeTime.toFixed(2) + " hours";
});