// LOADER
window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  loader.style.opacity = "0";
  loader.style.visibility = "hidden";

});


// REVEAL ANIMATION
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

  const windowHeight = window.innerHeight;

  reveals.forEach(el => {

    const top = el.getBoundingClientRect().top;

    if(top < windowHeight - 100){
      el.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// COUNTER
const counters = document.querySelectorAll(".counter");

let started = false;

function runCounter(counter){

  const target = +counter.dataset.target;

  let count = 0;

  const increment = target / 200;

  function update(){

    count += increment;

    if(count < target){

      counter.innerText = Math.floor(count);

      requestAnimationFrame(update);

    }else{

      counter.innerText = target;

    }

  }

  update();

}

window.addEventListener("scroll", () => {

  const stats = document.querySelector(".stats");

  if(!stats) return;

  const top = stats.getBoundingClientRect().top;

  if(top < window.innerHeight && !started){

    counters.forEach(runCounter);

    started = true;

  }

});


// NAV EFFECT
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    nav.style.background = "rgba(0,0,0,0.85)";

  }else{

    nav.style.background = "rgba(0,0,0,0.45)";

  }

});