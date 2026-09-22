const todoList = [];

document.querySelector('.enter-button').addEventListener('click', () => {
  addToList();
});

function displayList() {
  let list = '';
  todoList.forEach((todoObject) => {
    const {name} = todoObject;
    const html = `
    
    `
  });
}

function addToList () {
  const inputText = document.querySelector('.input-js');
  const name = inputText.value;
  const todoObject = {name};
  todoList.push(todoObject);
}
