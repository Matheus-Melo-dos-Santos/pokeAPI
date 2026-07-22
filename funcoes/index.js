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

const addPokemon = (lista, nome, url) => {
    const indiceDoPokemon = lista.findIndex(pokemon => pokemon.pokemon.name === nome);
    let novaLista = lista;

    if (indiceDoPokemon == -1) {
        novaLista.push({
            "pokemon":{
                "name": nome,
                "url" : url
            }
        })
        
    }
    else {
        console.log(`Já existe o Pokemon ${nome} na lista`);
    }

    return novaLista
}

export {getUrl, getPokemons, findPokemon, addPokemon}