import Aluno from "./Aluno.js";
import Professor from "./Professor.js";
// instanciando professor
let prof = new Professor("Renan Vinicius da Silva Matos", 12105321793, "Renanvini1st@gmail.com", 51518918);
// instanciando aluno
let a1 = new Aluno("felisberto feliz silva", 26152756235, "felisbertofelizst@outlook.com", "34454889");
let a2 = new Aluno("maria da silva", 26152756235, "silvamaria@autlook.com", "34454890");
console.log(prof);
console.log(a1);
console.log(a2);
prof.darAula();
a1.getEstudar();
a2.getEstudar();
a1.setEstudar();
a2.setEstudar();
//# sourceMappingURL=main.js.map