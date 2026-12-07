// Entrada mínima da interface do Astro WorldBox v2.
import { createTask } from "./astro/task.ts";

const task = createTask("t-0", "Astro WorldBox v2", "eli");
const app = document.getElementById("app");
if (app) {
  app.textContent = `Tarefa ${task.id}: ${task.titulo} — ${task.status}`;
}
console.log(task);
