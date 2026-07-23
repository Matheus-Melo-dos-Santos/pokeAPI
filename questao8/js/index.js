import {getPokemons, getUrl, uniaoDeListas } from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    const response1  = await fetch(getUrl("fire"));
    const response2  = await fetch(getUrl("flying"));

    const data1 = await response1.json();
    const data2 = await response2.json();
    

    const listaDePokemons1 = getPokemons(data1);
    const listaDePokemons2 = getPokemons(data2);

    console.log(uniaoDeListas(listaDePokemons1, listaDePokemons2));

};

main();