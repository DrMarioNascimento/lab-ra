// /simulador: telão em cima, turma embaixo. O "cérebro" da sala roda nesta página.
import { estadoInicial, reduzir, papelById } from "./engine.js";
import { renderTelao } from "./views/telao.js";
import { renderAluno, acaoAluno, novoLocal } from "./views/aluno.js";
import { renderProfessor, acaoProfessor } from "./views/professor.js";
import { montar, setPath } from "./ui.js";
import { passoBot, NOMES } from "./bots.js";
import { FOTOS } from "./content/cena.js";
import { iniciar } from "../../angulos/js/sala-local.js";


await iniciar({
  cenario: "acad", FOTOS, estadoInicial, reduzir, papelById, renderTelao,
  renderAluno, acaoAluno, novoLocal, renderProfessor, acaoProfessor,
  montar, setPath, passoBot, NOMES
});
