const inputBox = document.getElementById("input");
const listCont = document.getElementById("list-container");

function addTask() {
  if (inputBox.value === "") {
    alert("You must write something here!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listCont.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
}
