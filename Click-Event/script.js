const heading = document.getElementsByTagName("h1");
const btn = document.getElementsByTagName("button");
var para = document.getElementsByClassName("item");
console.log(para);
btn[0].addEventListener("click", () => {
  heading[0].innerHTML = "asalamu alaikum";
  document.body.style.backgroundColor = "yellow";
});

for (let i = 0; i < para.length; i++) {
  para[i].style.fontWeight = "bold";
}
