/* ===============================
   Smooth Navigation Highlight
================================ */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;
const sectionHeight = section.clientHeight;

if(pageYOffset >= sectionTop){
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){
link.classList.add("active");
}

});

});


/* ===============================
   Scroll Animation
================================ */

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.classList.add("show");
}

});

});

document.querySelectorAll(".project-card").forEach(el => observer.observe(el));


/* ===============================
   Contact Form Demo Submit
================================ */

const form = document.querySelector("form");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Message sent successfully!");

form.reset();

});

}


/* ===============================
   Navbar Blur on Scroll
================================ */

window.addEventListener("scroll", function(){

const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.style.background = "rgba(0,0,0,0.7)";
}else{
navbar.style.background = "rgba(0,0,0,0.4)";
}

});

particlesJS("particles-js", {
particles:{
number:{value:80},
size:{value:3},
move:{speed:1},
line_linked:{enable:true},
color:{value:"#00e5ff"}
}
});