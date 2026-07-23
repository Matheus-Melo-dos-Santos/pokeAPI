import {getPokemons, getUrl, ordenarListaPokemon } from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    const response  = await fetch(getUrl("fire"));
    const data = await response.json();

    const listaDePokemons = getPokemons(data);

    const listaOrdenada = ordenarListaPokemon(listaDePokemons, "crescente");
    console.log(listaOrdenada);

};

main();