import Pessoa from "./Pessoa.js";
class Aluno extends Pessoa {
    matricula;
    constructor(_nome, _cpf, _email, _matricula) {
        super(_nome, _cpf, _email);
        this.matricula = _matricula;
    }
    getMatricula() {
        return this.matricula;
    }
    setMatricula(matricula) {
        this.matricula = matricula;
    }
    getEstudar() {
        console.log(`${this.getNome()} está estudando.`);
    }
    setEstudar() {
        console.log(`${this.getNome()} parou de estudar.`);
    }
}
export default Aluno;
//# sourceMappingURL=Aluno.js.map