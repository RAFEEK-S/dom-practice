var btnAddItems = document.getElementsByClassName("btn-todo");
var listValue = document.getElementsByTagName("ul");
var sectionToDo = document.getElementsByClassName("section-todo");
btnAddItems[0].addEventListener("click", () => {
  var inputBox = document.getElementById("input-todo");
  var inputValue = inputBox.value.trim();
  var listItems = document.createElement("li");
  var removeItems = document.createElement("button");
  removeItems.innerHTML = "Remove";
  var MarkUp = document.createElement("button");
  MarkUp.innerHTML = "MARKUP";
  if (inputValue) {
    listItems.innerHTML = inputValue.toUpperCase();
  } else {
    listItems.innerHTML = null;
  }
  inputBox.value = "";
  removeItems.addEventListener("click", () => {
    listItems.remove();
  });
  MarkUp.addEventListener("click", () => {
    listItems.style.textDecoration = "line-through";
  });
  listValue[0].appendChild(listItems);
  listItems.appendChild(removeItems);
  listItems.append(MarkUp);
  //sectionToDo[0].appendChild(removeItems);
});
