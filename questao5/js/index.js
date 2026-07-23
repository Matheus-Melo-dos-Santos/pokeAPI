import {getPokemons, getUrl, atualizarNomeNaLista } from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    console.log(getUrl("fire"));
    const response  = await fetch(getUrl("fire")); //ok

    const data = await response.json();
       

    const listaDePokemons = getPokemons(data);
    
    const nome = "charmander";
    const novoNome = "charEnigmatico";

    const novaLista = atualizarNomeNaLista(listaDePokemons, nome, novoNome);
    console.log(novaLista);

};

main();