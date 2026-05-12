let star = document.getElementById("star1");
let moon = document.getElementById("moon2");
let mountain3 = document.getElementById("mountains3");
let mountain4 = document.getElementById("mountains4");
let river = document.getElementById("river5");
let boat = document.getElementById("boat6");
let textsection = document.getElementById("text-section");
window.onscroll = function () {
  let value = scrollY;
  console.log(value);
  star.style.left = value + "px";
  moon.style.top = value * 4 + "px";
  mountain3.style.top = value * 2 + "px";
  mountain4.style.top = value * 1.5 + "px";
  river.style.top = value + "px";
  boat.style.left = value + "px";
  boat.style.top = value + "px";
  textsection.style.fontSize = value + "px";
  if (scrollY >= 60) {
    textsection.style.fontSize = 100 + "px";
    textsection.style.position = "fixed";
    if (scrollY >= 425) {
      textsection.style.display = "none";
    } else {
      textsection.style.display = "block";
    }
    if (scrollY >= 150) {
      document.querySelector(".main").style.background =
        "linear-gradient(rgba(79, 94, 3, 0.94),transparent)";
    }else{
        document.querySelector(".main").style.background =
        "rgba(73, 3, 94, 0.937)"
    }
  }
};
