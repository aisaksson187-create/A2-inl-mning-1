// Javascript for todo-list

const completedElement = document.querySelector("#completedElement");
const inputTodo = document.querySelector("#inputTodo");
const addTodoBtn = document.querySelector("#AddTodoBtn");
const infoTextElement = document.querySelector("small");
const todoList = document.querySelector("#todoList");
let todoText = "";
let completed = 0;
const allTheTodos = [];
const todos = [];
const todo = {};

addTodoBtn.addEventListener("click", function () {
    addTodo();
    clearInputField();
});

function changeStatus(todoText, completedStatus) {

    let findIndex = allTheTodos.map(t => t.name).indexOf(todoText);
    allTheTodos[findIndex].completed = completedStatus;

}

function clearInputField() {
    document.getElementById('inputTodo').value = "";
}

function addTodo() {
    // Saker som sker när man trycker knappen
    infoTextElement.textContent = "";
    todoText = inputTodo.value;

    // undvik tomma todos
    if (todoText.length == 0) {
        infoTextElement.textContent = "Input must not be empty";

        // Ta bort klassen om den redan finns
        infoTextElement.classList.remove("blink");

        // animationen ska köras om //
        void infoTextElement.offsetWidth;

        // Lägg till klassen igen
        infoTextElement.classList.add("blink");

        return;
    } else {
        infoTextElement.textContent = "";
        infoTextElement.classList.remove("blink");
    }



    const todoObject = { name: todoText, completed: false }
    allTheTodos.push(todoObject);

    const item = document.createElement('li');
    todoList.appendChild(item);

    const itemText = document.createElement('span');
    itemText.innerText = todoText;

    itemText.addEventListener("click",
        function () {
            if (itemText.classList.contains("completed")) {
                itemText.setAttribute('class', "");
                completed--;
                completedElement.textContent = completed + "  " + "completed"
                changeStatus(itemText.innerText, false)
            }

            else {
                itemText.setAttribute("class", "completed");
                completed++;
                completedElement.textContent = completed + "  " + "completed"
                changeStatus(itemText.innerText, true)

            }

        }
    )


    completedElement.textContent = completed + "  " + "completed"
    item.appendChild(itemText);


    const trashcan = document.createElement('img');
    trashcan.src = "bin.png";
    trashcan.alt = "Trashcan";
    trashcan.classList.add('trashcan');
    item.appendChild(trashcan);

    trashcan.addEventListener('click', function () {
        item.remove();
        let removeText = item.firstChild.textContent;
        let indexToRemove = allTheTodos.map(t => t.name).indexOf(removeText);
        allTheTodos.splice(indexToRemove, 1);
    });

    todos.push(todo);
    console.log(todos);

}

