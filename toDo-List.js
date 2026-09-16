const todoList=[];


document.querySelector('.add-button-js').addEventListener('click', () => {
  addToList();
});

renderTodoList();

function renderTodoList() {
  let todoListHtml = '';
  todoList.forEach((todoObject) => {
    const {name, date, time} = todoObject;
    const html = `
      <div>${name}</div>
      <div>${date}</div>
      <div>${time}</div>

      <button class="delete-button-js delete-button">
        Delete
      </button>
    `
    todoListHtml += html;
  });
  document.querySelector('.toDo-List-js')
  .innerHTML = todoListHtml;
  

  document.querySelectorAll('.delete-button-js').forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(index, 1);
      renderTodoList();
    })
  });
  
}


function addToList() {
  const listName = document.querySelector('.list-input-js');
  const name = listName.value;

  const listDate = document.querySelector('.input-date-js');
  const date = listDate.value;

  const listTime = document.querySelector('.input-time-js');
  const time  = listTime.value;
  
  todoList.push({
    name,
    date,
    time
  });

  listName.value = '';
  listDate.value = '';
  listTime.value = '';
  renderTodoList();
}