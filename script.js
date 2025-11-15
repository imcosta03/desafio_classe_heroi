/*Desenvolvido por Izabela Costa para a formação de lógica de programação da DIO

Manaus, 15 de novembro de 2025
*/

// Classe para representar um herói
class Heroi {
  constructor(nome, idade, tipo) { //nome, idade e tipo são parêmetros
    //a propriedade nome do objeto irá receber o valor do parametro nome
    this.nome = nome; 
    //a propriedade idade do objeto irá receber o valor do parametro idade
    this.idade = idade;
    //a propriedade tipo do objeto irá receber o valor do parametro tipo
    this.tipo = tipo;
  }

  atacar() {
    // objeto literal, ou seja, uma coleção de pares CHAVE -> VALOR
    const ataques = {
      mago: "magia",
      guerreiro: "espada",
      monge: "artes marciais",
      ninja: "shuriken"
    };

    /*chamando o método atacar 
    ataques[...] -> acessa o valor correspondente à chave no objeto.
    this.tipo.toLowerCase() -> pega o tipo do herói e transforma em minúsculas
    || -> operador lógico OU caso o ataque for FALSO ele usará um ataque misterioso*/
    const ataque = ataques[this.tipo.toLowerCase()] || "um ataque misterioso";

    //mostra no console o tipo de heroi e o seu ataque
    //ex. O guerreiro atacou usando espada
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

// declaração de variavel constante 
const herois = [
    // instancia cada herói com nome, idade e tipo
  new Heroi("Gandalf", 2019, "mago"),
  new Heroi("Conan", 35, "guerreiro"),
  new Heroi("Tenzin", 50, "monge"),
  new Heroi("Ryu Hayabusa", 28, "ninja"),
  new Heroi("Desconhecido", 99, "samurai")
];

// Executando os ataques
//que percorre cada elemento da lista e executa uma função para ele
herois.forEach(heroi => heroi.atacar());
