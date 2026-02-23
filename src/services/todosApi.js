export async function fetchTodos() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=8');
  if (!res.ok) throw new Error('Failed to fetch todos');
  const data = await res.json();

  return data.map((t) => ({
    id: String(t.id),
    title: t.title,
    completed: t.completed,
  }));
}