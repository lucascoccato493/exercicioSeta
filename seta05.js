//pessoa = {
// nome : "Lucas",
// idade : 17
//} //pessoa.nome

function criarPessoas (nome, idade) {
    return {nome: nome, idade: idade};
}
console.log(criarPessoas("Lucas", 17));

const criarPessoas2 = 
(nome, idade) => ({nome: nome, idade: idade }) 
console.log(criarPessoas2("Mauricio", 30))