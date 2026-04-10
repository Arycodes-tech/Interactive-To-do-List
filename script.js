// ============================================================
//  STEP 1: GRAB OUR HTML ELEMENTS
//  We use getElementById() to find elements by the id="..."
//  we set in our HTML. We store them in variables so we can
//  reuse them without searching the page every single time.
// ============================================================
const taskInput = document.getElementById("taskInput");
const addBtn    = document.getElementById("addBtn");
const taskList  = document.getElementById("taskList");


// ============================================================
//  STEP 2: LOAD SAVED TASKS FROM localStorage
//
//  localStorage is a small storage area in your browser that
//  keeps data even after you close the tab or refresh the page.
//  It only stores TEXT (strings), so we use JSON to convert:
//    - JSON.stringify()  → turns an array into a text string (to SAVE)
//    - JSON.parse()      → turns a text string back into an array (to LOAD)
//
//  On first visit, nothing is saved yet, so we default to []
//  (an empty array) using the || operator.
// ============================================================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ============================================================
//  STEP 3: THE SAVE FUNCTION
//  Whenever our tasks array changes, we call this to update
//  localStorage so the new state is remembered.
// ============================================================
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ============================================================
//  STEP 4: THE RENDER FUNCTION
//  This function draws the current tasks array onto the screen.
//  It always starts by CLEARING the list (innerHTML = ""), then
//  rebuilds it fresh. This keeps things simple and predictable.
// ============================================================
function renderTasks() {
  // Clear the list before re-drawing to avoid duplicates
  taskList.innerHTML = "";

  // If there are no tasks, show a gentle message and stop
  if (tasks.length === 0) {
    taskList.innerHTML = `<li style="text-align:center; color:#a0aec0; border:none; background:none;">
      No tasks yet. Add one above! 👆
    </li>`;
    return; // exit the function early
  }

  // Loop through every task in our array
  // `index` tells us the position (0, 1, 2...) — we need it to
  // identify which task to delete or toggle.
  tasks.forEach(function(task, index) {

    // Create a new <li> element for this task
    const li = document.createElement("li");

    // If this task is marked done, add the "completed" CSS class
    // so it gets the strikethrough style from our CSS
    if (task.completed) {
      li.classList.add("completed");
    }

    // Build the inner HTML for the task row:
    //   1. A checkbox (pre-checked if task is done)
    //   2. A <span> with the task text
    //   3. A delete button
    // The data-index attribute stores the task's position so
    // our event listeners know which task was clicked.
    li.innerHTML = `
      <input
        type="checkbox"
        data-index="${index}"
        ${task.completed ? "checked" : ""}
      />
      <span>${task.text}</span>
      <button class="delete-btn" data-index="${index}">✕</button>
    `;

    // Add the finished <li> to the <ul> on the page
    taskList.appendChild(li);
  });
}


// ============================================================
//  STEP 5: THE ADD TASK FUNCTION
//  Called when the user clicks "Add" or presses Enter.
// ============================================================
function addTask() {
  // .trim() removes any accidental leading/trailing spaces
  const text = taskInput.value.trim();

  // Don't add an empty task
  if (text === "") {
    taskInput.focus(); // put the cursor back in the input box
    return;
  }

  // Create a new task object and push it into the array.
  // Each task is an object with two properties:
  //   text      → what the user typed
  //   completed → whether it's been checked off (starts as false)
  tasks.push({ text: text, completed: false });

  // Save the updated array to localStorage
  saveTasks();

  // Re-draw the list on screen
  renderTasks();

  // Clear the input box and focus it for the next task
  taskInput.value = "";
  taskInput.focus();
}


// ============================================================
//  STEP 6: EVENT LISTENERS — making things respond to clicks
//
//  An event listener "watches" an element and runs a function
//  when something happens (a click, a key press, etc.)
// ============================================================

// Listen for a click on the "Add" button
addBtn.addEventListener("click", addTask);

// Listen for the "Enter" key inside the input box
// event.key tells us which key was pressed
taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// ============================================================
//  STEP 7: HANDLE CHECKBOX AND DELETE CLICKS (Event Delegation)
//
//  Instead of attaching a listener to every single checkbox and
//  delete button (which would be slow and break when new tasks
//  are added), we attach ONE listener to the parent <ul>.
//  When anything inside it is clicked, we check what was clicked
//  using event.target — this is called "event delegation."
// ============================================================
taskList.addEventListener("click", function(event) {
  const clickedElement = event.target;

  // Retrieve the task's index from the data-index attribute
  // parseInt() converts the string "2" into the number 2
  const index = parseInt(clickedElement.dataset.index);

  // --- Was a CHECKBOX clicked? ---
  if (clickedElement.type === "checkbox") {
    // Flip the completed value: true becomes false, false becomes true
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  }

  // --- Was a DELETE BUTTON clicked? ---
  if (clickedElement.classList.contains("delete-btn")) {
    // splice(index, 1) removes 1 item at the given position
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
});


// ============================================================
//  STEP 8: INITIAL RENDER
//  When the page first loads, draw whatever tasks were saved.
//  Without this line, the page would be blank even if tasks exist.
// ============================================================
renderTasks();