export async function fetchTodos() {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  const data = await response.json();

  return data.slice(0, 10).map(todo => ({
    ...todo,
    date: todo.id,
  }));
}
