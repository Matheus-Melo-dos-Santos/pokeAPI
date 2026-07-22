import {getPokemons, getUrl, findPokemon} from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    // Input: lista e um nome
    // Output : retorna número do pokemon e o indice na lista ou um aviso que ele não existe

    const response = await fetch(getUrl("fire"));
    const data = await response.json();

    const listaDePokemons = getPokemons(data);

    const nomeDoPokemon = "charmander";
    const  pokeData = findPokemon(listaDePokemons, nomeDoPokemon);

    if (pokeData != undefined){
        console.log(`Url: ${pokeData.url}`);
        console.log(`Indice da pokedex: ${pokeData.pokedexIndex}`);
        console.log(`Posicao na lista: ${pokeData.indexList}`);
    }
    else {
        console.log("pokemon não encontrado")
    }
    
    

};

main();