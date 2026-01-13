// Select Elements
let input = document.querySelector(".input");
let allButtons = document.querySelectorAll(".buttons button");
let results = document.querySelector(".results > span");

// Add event listeners
allButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (e.target.classList.contains("check-item")) {
      checkItem();
    }
    if (e.target.classList.contains("add-item")) {
      addItem();
    }
    if (e.target.classList.contains("delete-item")) {
      deleteItem();
    }
    if (e.target.classList.contains("show-items")) {
      showItems();
    }
  });
});

const inputIsEmpty = () => {
  if (input.value === "") {
    results.innerHTML = "Input cannot be empty ";
    return true;
  }
  return false;
};

const checkItem = () => {
  if (inputIsEmpty()) return;
  let inputValue = input.value;
  if (localStorage.getItem(inputValue)) {
    results.innerHTML = `Found local storage item called: <span>${inputValue}</span>`;
  } else {
    results.innerHTML = `No local storage item with the name: <span>${inputValue}</span>`;
  }
};
const addItem = () => {
  if (inputIsEmpty()) return;
  let inputValue = input.value;
  localStorage.setItem(inputValue, "item");
  results.innerHTML = `Item: <span>${inputValue}</span> added to local storage successfully`;
};
const deleteItem = () => {
  if (inputIsEmpty()) return;
  let inputValue = input.value;
  if (localStorage.getItem(inputValue)) {
    localStorage.removeItem(inputValue);
    results.innerHTML = `Item: <span>${inputValue}</span> is deleted successfully`;
  } else {
    results.innerHTML = `No local storage item found with the name: <span>${inputValue}</span>`;
  }
};
const showItems = () => {
  if (localStorage.length === 0) {
    results.innerHTML = `No items found in local storage`;
  } else {
    results.innerHTML="";
    for(let [key, value] of Object.entries(localStorage)){
        results.innerHTML += `<span class="key"> ${key}</span>`
    }
  }
};
S