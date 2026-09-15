const todoList=[{}];

function renderTodoList() {
  let todoListHtml = '';
  todoList.forEach((todoObject) => {
    const {name, date, time} = todoListObject;
    const html = `
      <ul class="bullet-points">
        <li>${name}<li>
        <li>${date}<li>
        <li>${time}<li>
      <ul>
      <button class="delete-button-js delete-button">
        Delete
      <button>
    `
    document.querySelector('.toDo-List-js')
    .innerHTML = todoListHtml;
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

  
}