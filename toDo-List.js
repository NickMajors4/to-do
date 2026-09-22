const todoList = [];

document.querySelector('.enter-button').addEventListener('click', () => {
  addToList();
});

function displayList() {
  let list = '';
  todoList.forEach((todoObject) => {
    const {name} = todoObject;
    const html = `
      <div>${name}</div>
      <button class="delete-button">Delete</button>
    `
    list += html;
  });
  document.querySelector('.list-display').innerHTML = list;
}


function addToList () {
  const inputText = document.querySelector('.input-js');
  const name = inputText.value;
  const todoObject = {name};
  todoList.push(todoObject);
  displayList();
}
