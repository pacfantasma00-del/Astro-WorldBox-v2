import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { completeTask, createTask, startTask } from "./task.ts";

const evidencia = { id: "ev-1", descricao: "Print do resultado", fonte: "teste manual" };
const auditor = { id: "aud-1", nome: "Auditor independente" };

describe("ciclo de vida de tarefa", () => {
  it("nova tarefa permanece recebida e sem evidência fabricada", () => {
    const tarefa = createTask("t-1", "Exemplo", "eli");
    assert.equal(tarefa.status, "recebida");
    assert.equal(tarefa.evidencia, undefined);
    assert.equal(tarefa.auditorId, undefined);
  });

  it("não permite marcar tarefa recebida como concluída", () => {
    const tarefa = createTask("t-1", "Exemplo", "eli");
    assert.throws(() => completeTask(tarefa, evidencia, auditor));
  });

  it("conclusão exige evidência e auditor independente", () => {
    const tarefa = startTask(createTask("t-1", "Exemplo", "eli"));
    // Sem evidência válida
    assert.throws(() =>
      completeTask(tarefa, { id: "", descricao: "", fonte: "" }, auditor),
    );
    // Auditor igual ao criador não é independente
    assert.throws(() =>
      completeTask(tarefa, evidencia, { id: "eli", nome: "Eli" }),
    );
    // Com evidência e auditor independente, conclui
    const concluida = completeTask(tarefa, evidencia, auditor);
    assert.equal(concluida.status, "concluida");
    assert.equal(concluida.evidencia?.id, "ev-1");
    assert.equal(concluida.auditorId, "aud-1");
  });
});
