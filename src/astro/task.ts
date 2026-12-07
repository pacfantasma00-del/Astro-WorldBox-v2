// Ciclo de vida de tarefa verificado — código limpo, escrito do zero.
// Regras:
// 1. Tarefa nova fica "recebida", sem evidência fabricada.
// 2. Não é possível marcar uma tarefa "recebida" direto como "concluída".
// 3. Conclusão exige evidência E um auditor independente (diferente do criador).

export type TaskStatus = "recebida" | "em_andamento" | "concluida";

export interface Evidence {
  id: string;
  descricao: string;
  fonte: string;
}

export interface Auditor {
  id: string;
  nome: string;
}

export interface Task {
  id: string;
  titulo: string;
  criadorId: string;
  status: TaskStatus;
  evidencia?: Evidence;
  auditorId?: string;
}

export function createTask(id: string, titulo: string, criadorId: string): Task {
  return { id, titulo, criadorId, status: "recebida" };
}

export function startTask(task: Task): Task {
  if (task.status !== "recebida") {
    throw new Error("Só uma tarefa recebida pode ir para em_andamento.");
  }
  return { ...task, status: "em_andamento" };
}

export function completeTask(task: Task, evidencia: Evidence, auditor: Auditor): Task {
  if (task.status === "recebida") {
    throw new Error("Não é possível concluir uma tarefa recebida sem passar por em_andamento.");
  }
  if (task.status !== "em_andamento") {
    throw new Error("Só uma tarefa em_andamento pode ser concluída.");
  }
  if (!evidencia || !evidencia.id || !evidencia.descricao) {
    throw new Error("Conclusão exige evidência válida.");
  }
  if (!auditor || !auditor.id) {
    throw new Error("Conclusão exige um auditor.");
  }
  if (auditor.id === task.criadorId) {
    throw new Error("O auditor precisa ser independente do criador da tarefa.");
  }
  return { ...task, status: "concluida", evidencia, auditorId: auditor.id };
}
