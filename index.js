
async function getTodos() {
  try {
    const response = await fetch('http://localhost:3000/todos');
    const todos = await response.json();
    console.log(todos); // Logs the array of todos
  } catch (error) {
    console.error("Error fetching todos:", error);
  }
}

getTodos();
const newTodos = [
  {
    "todo": "Contribute code or a monetary donation to an open-source software project",
    "completed": false,
    "userId": 69
  },
  {
    "todo": "Solve a Rubik's cube",
    "completed": true,
    "userId": 76
  },
  {
    "todo": "Bake pastries for yourself and neighbor",
    "completed": true,
    "userId": 198
  }
];
async function addTodos(todos) {
  for (let todo of todos) {
    try {
      const response = await fetch("http://localhost:3000/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
      });

      const result = await response.json();
      console.log("Added:", result);
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  }
}
addTodos(newTodos);
async function updateTodo(id, updatedFields) {
  try {
    const response = await fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH", 
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedFields) 
    });

    const result = await response.json();
    console.log("Updated todo:", result);
  } catch (error) {
    console.error("Error updating todo:", error);
  }
}
updateTodo(6, { completed: true });
const data = {
  todos: [
    { id: "d966", todo: "...", completed: false, userId: 69 },
    { id: "87c7", todo: "...", completed: true, userId: 76 },
    { id: "92ce", todo: "...", completed: true, userId: 198 }
  ]
};
console.log(data.todos[0]); 
async function deleteTodo(id) {
  try {
    const response = await fetch(`http://localhost:3000/todos/${id}`, {
      method: "DELETE"
    });

    if (response.ok) {
      console.log(`Todo with id ${id} deleted successfully.`);
    } else {
      console.log(`Failed to delete todo with id ${id}.`);
    }
  } catch (error) {
    console.error("Error deleting todo:", error);
  }
}
deleteTodo("d966");