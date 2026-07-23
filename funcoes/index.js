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

const removePokemon = (lista, nome) => {
    let novaLista = lista;
    const indiceDoPokemon = lista.findIndex(pokemon => pokemon.pokemon.name === nome);

    if (indiceDoPokemon!= -1){
        //primeira interpretação
        // novaLista = [];
        // novaLista.concat(lista.slice(0, indiceDoPokemon));
        // novaLista.concat(lista.slice(indiceDoPokemon+1, -1));
        novaLista.splice(indiceDoPokemon,1);
    }

    return novaLista;
}

const atualizarNomeNaLista = (lista, nome, novoNome) => {

    const indiceDoPokemon = lista.findIndex(pokemon => pokemon.pokemon.name === nome);
    const novaLista = lista;

    if (indiceDoPokemon != -1){
        novaLista[indiceDoPokemon].pokemon.name = novoNome;
    }
    else {
        console.log(`Não existe ${nome} na lista`)
    }
    return novaLista;
}

const ordenarListaPokemon = (lista, argumento) => {
    let sortedList = [];

    if (argumento == "crescente"){
        sortedList = lista.toSorted((a,b) => {a.pokemon.name < b.pokemon.name});
    }

    if (argumento == "decrescente"){
        sortedList = lista.toSorted((a,b) =>{a.pokemon.name > b.pokemon.name});
    }

    return sortedList;
}

export {getUrl, getPokemons, findPokemon, addPokemon, removePokemon, atualizarNomeNaLista,
        ordenarListaPokemon
}