document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
    .scrollIntoView({
      behavior: "smooth"
    });

  });
});

const roles = [
"Software Developer",
"Web Developer",
"Problem Solver",
"Tech Learner"
];

let roleIndex = 0;
let charIndex = 0;

function typeEffect(){

if(charIndex < roles[roleIndex].length){

document.getElementById("typing").textContent += roles[roleIndex].charAt(charIndex);

charIndex++;

setTimeout(typeEffect,100);

}
else{

setTimeout(eraseEffect,1500);

}

}

function eraseEffect(){

if(charIndex > 0){

document.getElementById("typing").textContent =
roles[roleIndex].substring(0,charIndex-1);

charIndex--;

setTimeout(eraseEffect,50);

}
else{

roleIndex++;

if(roleIndex >= roles.length){
roleIndex = 0;
}

setTimeout(typeEffect,200);

}

}

typeEffect();

const roles = [
"Software Developer",
"Web Developer",
"Problem Solver",
"Tech Learner"
];

let roleIndex = 0;
let charIndex = 0;

function typeEffect(){

if(charIndex < roles[roleIndex].length){

document.getElementById("typing").textContent += roles[roleIndex].charAt(charIndex);

charIndex++;

setTimeout(typeEffect,100);

}
else{

setTimeout(eraseEffect,1500);

}

}

function eraseEffect(){

if(charIndex > 0){

document.getElementById("typing").textContent =
roles[roleIndex].substring(0,charIndex-1);

charIndex--;

setTimeout(eraseEffect,50);

}
else{

roleIndex++;

if(roleIndex >= roles.length){
roleIndex = 0;
}

setTimeout(typeEffect,200);

}

}

typeEffect();

const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {
document.body.classList.toggle("dark-mode");
});