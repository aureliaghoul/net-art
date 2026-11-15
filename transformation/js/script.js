let button = document.querySelector("#changeDoll");
let doll = document.querySelector("#doll");


button.addEventListener("click", function () {
  if (doll.src.includes("doll-cute.JPG")) {
    doll.src = "doll-creepy.JPG";
  } else {
    doll.src = "doll-cute.JPG"
  }
});