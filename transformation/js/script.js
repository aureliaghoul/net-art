let button = document.querySelector("#changeDoll");
let doll = document.querySelector("#doll");


button.addEventListener("click", function () {
  if (doll.src.includes("doll-cute.jpg")) {
    doll.src = "doll-creepy.jpg";
  } else {
    doll.src = "doll-cute.jpg"
  }
});