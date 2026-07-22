const getUrl =  (key) => {
    const baseUrl = "https://pokeapi.co/api/v2/type/"
    return `${baseUrl}${key}`
}

const getPokemons = (data) => {
    return data.pokemon
}

const findPokemon = (lista, nome) => {

    const indiceDoPokemon = lista.findIndex(pokemon => pokemon.pokemon.name === nome);
    let pokeData = undefined;

    if (indiceDoPokemon != -1) {

        const url = lista[indiceDoPokemon].pokemon.url
        const pokedexIndex = url.split('/')[6]

        pokeData = {
            'url': url,
            'pokedexIndex': pokedexIndex,
            'indexList': indiceDoPokemon,
        }
        
    }

    return pokeData
    
}

export {getUrl, getPokemons, findPokemon}