import {getPokemons, getUrl, addPokemon} from "../../funcoes/index.js";
import fetch from "node-fetch";

const main = async () => {

    // Input: lista e um nome
    // Output : lista com o pokemon add ou msg avisando que o pokemon já existe;

    const response = await fetch(getUrl("water"));
    const data = await response.json();

    const listaDePokemons = getPokemons(data);

    const nomeDoPokemon = "charmander";
    const url = "https://pokeapi/alguma/coisa/id"

    const novaLista = addPokemon(listaDePokemons, nomeDoPokemon, url);
    console.log(novaLista);

};

main();