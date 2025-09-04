import Pessoa from "./Pessoa.js";
declare class Aluno extends Pessoa {
    private matricula;
    constructor(_nome: string, _cpf: number, _email: string, _matricula: string);
    getMatricula(): string;
    setMatricula(matricula: string): void;
    getEstudar(): void;
    setEstudar(): void;
}
export default Aluno;
//# sourceMappingURL=Aluno.d.ts.map