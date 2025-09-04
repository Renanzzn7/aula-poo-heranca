import Aluno from "./Aluno.js";
import Professor from "./Professor.js";

// instanciando professor
let prof: Professor = new Professor(
    "Renan Vinicius da Silva Matos",
    12105321793,
    "Renanvini1st@gmail.com",
    51518918,

);

// instanciando aluno
let a1: Aluno = new Aluno(
    "felisberto feliz silva",
    26152756235,
    "felisbertofelizst@outlook.com",
    34454890,
);

let a2: Aluno = new Aluno(
    "maria da silva",
    26152756235,
    "silvamaria@autlook.com",
    34454890,
);

prof.apresentar();
prof.darAula();

a1.apresentar();
a1.estudar();

a2.apresentar();
a2.estudar();