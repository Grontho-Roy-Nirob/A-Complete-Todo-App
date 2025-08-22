import { Todo } from "./index2.js";

//Find the elements
const container = document.querySelector(".container");
const todoForm = document.querySelector(".todo-form");
const todoInput = document.querySelector("#inputTodo");
const todoAddButton = document.querySelector("#addTodoButton");
const todoLists = document.getElementById("lists");
const messageElement = document.getElementById("message");

// showMessage
const showMessage = (text, status) => {
  messageElement.textContent = text;
  messageElement.classList.add(`bg-${status}`);
  setTimeout(() => {
    messageElement.textContent = "";
    messageElement.classList.remove(`bg-${status}`);
  }, 1000);
};

// createTodo
const createTodo = (newTodo) => {
  const todoElement = document.createElement("li");
  todoElement.id = newTodo.todoId;
  todoElement.classList.add("li-style");
  todoElement.innerHTML = `<span> ${newTodo.todoValue} </span>
    <span> <button class="btn" id="deleteButton">  <i class="fa-solid fa-trash"> </i> </button> </span>`;

  todoLists.appendChild(todoElement);

  const deleteButton = todoElement.querySelector("#deleteButton");
  deleteButton.addEventListener("click", deleteTodo);
};

// deleteTodo
const deleteTodo = (event) => {
  const selectedTodo = event.target.closest("li");
  // console.log("delete todo");

  todoLists.removeChild(selectedTodo);
  showMessage("todo is deleted", "danger");

  let todos = getTodosFromLocalStorage();
  todos = todos.filter((todo) => todo.todoId !== selectedTodo.id);
  localStorage.setItem("mytodos", JSON.stringify(todos));
};

// getTodosFromLocalStorage function
const getTodosFromLocalStorage = () => {
  return localStorage.getItem("mytodos")
    ? JSON.parse(localStorage.getItem("mytodos"))
    : [];
};

// addTodo
const addTodo = (event) => {
  event.preventDefault();
  // console.log(todoInput.value);
  const todoValue = todoInput.value;

  //Unique Id
  const todoId = Date.now().toString();
  // console.log(todoId);

  const newTodo = new Todo(todoId, todoValue);
  // console.log(newTodo);

  createTodo(newTodo);
  showMessage("todo is added", "success");

  //Add Todo to localStorage
  const todos = getTodosFromLocalStorage();
  todos.push(newTodo);
  localStorage.setItem("mytodos", JSON.stringify(todos));

  todoInput.value = "";
};

//loadTodos
const loadTodos = () => {
  // console.log("Loaded");
  const todos = getTodosFromLocalStorage();
  todos.map((todo) => createTodo(todo));
};

// adding listeners
todoForm.addEventListener("submit", addTodo);
window.addEventListener("DOMContentLoaded", loadTodos);
