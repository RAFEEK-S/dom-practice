var btnAddItems = document.getElementsByClassName("btn-todo");
var listValue = document.getElementsByTagName("ul");

var sectionToDo = document.getElementsByClassName("section-todo");
 var inputBox = document.getElementById("input-todo");
btnAddItems[0].addEventListener("click", () => {
 

  var inputValue = inputBox.value.trim();
  var listItems = document.createElement("li");

  if (inputValue) {
    listItems.innerHTML = inputValue.toUpperCase();
  }
  listValue[0].appendChild(listItems);

  var noItem = document.getElementById("no-item");
  if (noItem) {
    noItem.remove();
  }

  inputBox.value = "";

  var removeItems = document.createElement("button");
  removeItems.innerHTML = "Remove";
  removeItems.addEventListener("click", () => {
    listItems.remove();
    var numOfItems = document.querySelectorAll("li");
    console.log(numOfItems);
    var listLength = document.createElement("p");
    if (numOfItems.length == 0) {
      listLength.id = "no-item";
      listLength.innerHTML = "no items";
      sectionToDo[0].appendChild(listLength);
    }
  });
  listItems.appendChild(removeItems);

  var MarkUp = document.createElement("button");
  MarkUp.innerHTML = "MARKUP";
  MarkUp.addEventListener("click", () => {
    listItems.style.textDecoration = "line-through";
  });
  listItems.append(MarkUp);
});
