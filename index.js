let drc = document.getElementById("dark")
let lt = document.getElementById("light")
let bd = document.querySelector("body")

drc.addEventListener("click", () => {


    bd.classList.add("drk")
    drc.style.display = 'none'
    lt.style.display = 'block'

})

lt.addEventListener("click", () => {

    bd.classList.remove("drk")
    lt.style.display = 'none'
    drc.style.display = 'block'

})

document.getElementById("res-btn").addEventListener("click", function () {
    window.open("assets/images/Resume.jpg", "_blank");
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".lists_side li a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});