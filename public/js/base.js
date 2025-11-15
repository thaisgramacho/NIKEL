const nome ="Marcelo Eltz"; 
let nome2 = "";
let pessoaDefault= {
    nome: "Marcelo Eltz"
    idade: "33"
    trabalho: "Programador"

}

let nomes =["Marcelo Eltz","Maria Silva","Pedro Silva"];
let pessoasListaVazia:[];

let pessoas= [{
                nome: "Marcelo Eltz"
                idade: "33"
                trabalho: "Programador"

},
{

                nome: "Maria Silva"
                idade: "25"
                trabalho: "UX/UI Designer"
}

]

function alterarnome(){
    nome2="Maria Silva";
    console.log("Valor Alterado:");
    console.log(nome2);
}

function recebeEalteranome(novoNome){
    nome2=novoNome; 
    console.log("Valor Alterado recebendo um nome");
    console.log(nome2);
}

function imprimirPessoa(pessoa);

        console.log("Nome")
        console.log(pessoa.nome);

        console.log("Idade");
        console.log(pessoa.idade);

        console.log("Trabalho");
        console.log(pessoa.trabalho);

function imprimirPessoa(); {
        console.log("-------IMPRIMIR PESSOAS-------")
        pessoas.forEach(item) => {
        console.log("Nome:");
        console.log(item.nome);

        console.log("Idade:");
        console.log(item.idade);

        console.log("Trabalho");
        console.log(item.trabalho);
        })       
    }

 imprimirPessoa();

 adicionarPessoa ({
                nome: "Pedro Silva"
                idade: "28"
                trabalho: "Porteiro"

        });
 imprimirPessoa();

//recebeEalteranome("João Silva Pereira");
//recebeEalteranome("Maria Silva");


/* Aqui é como chamar uma função */
//alterarnome();