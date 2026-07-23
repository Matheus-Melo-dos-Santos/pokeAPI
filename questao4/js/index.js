import {getPokemons, getUrl, removePokemon } from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    console.log(getUrl("fire"));
    const response  = await fetch(getUrl("fire")); //ok

    const data = await response.json();
       

    const listaDePokemons = getPokemons(data);
    
    const nome = "charmander";

    const novaLista = removePokemon(listaDePokemons, nome);
    console.log(novaLista);

};

main();