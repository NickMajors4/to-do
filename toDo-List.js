let todoList = JSON.parse(localStorage.getItem('list')) || [];

displayList();

document.querySelector('.enter-button').addEventListener('click', () => {
  addToList();
});

function displayList() {
  let list = '';
  todoList.forEach((todoObject) => {
    const {name} = todoObject;
    const html = `
      <input class="checkbox-js" type="checkbox">
      <div class="todo-Name">${name}</div>
      <button class="delete-button-js delete-button">Delete</button>
    `
    list += html;
  });
  document.querySelector('.list-display').innerHTML = list;
  
  document.querySelectorAll('.delete-button').forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(index,1);
      localStorage.setItem('list', JSON.stringify(todoList));
      displayList();
    })
  });

  document.querySelectorAll('.checkbox-js').forEach((checkbox, index) => {
    checkbox.addEventListener('click', () => {
      const todoName = document.querySelectorAll('.todo-Name')[index];
      todoList[index].completed = checkbox.checked;
      localStorage.setItem('list', JSON.stringify(todoList));
      

      if(checkbox.checked) {
        todoName.style.textDecoration = 'line-through';
      } else {
        todoName.style.textDecoration = 'none';
      }
      
    });
  });
  
}

function addToList () {
  const inputText = document.querySelector('.input-js');
  const name = inputText.value;
  const todoObject = {
    name,
    completed: false
  };
  todoList.push(todoObject);
  inputText.value= '';
  localStorage.setItem('list', JSON.stringify(todoList));
  displayList();
}

function errorMessage() {
  document.querySelector('.error-message-js').innerHTML = 'Enter a list item';
}
