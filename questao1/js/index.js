import {getPokemons, getUrl} from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    console.log(getUrl("rock"));
    const response  = await fetch(getUrl("rock")); //ok

    const data = await response.json();
       

    const listaDePokemons = getPokemons(data);

    
    listaDePokemons.forEach(pokemon => {
        console.log(pokemon.pokemon.name);
    });

};

main();