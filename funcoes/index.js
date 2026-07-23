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
    let fator = 0;

    if (argumento == "crescente"){
        fator = 1;
    }
    if (argumento == "decrescente"){
        fator = -1;
    }
    
    sortedList = lista.sort((a,b) => {
            
        if(a.pokemon.name <= b.pokemon.name){
            return (-1) * fator;
        }
        return 1 * fator;

    });

    return sortedList;
}

const sortCallback = (a,b) => {

    if(a.pokemon.name <= b.pokemon.name){
            return (-1);
        }
        return 1;
}

const interseccaoDeLista = (lista1, lista2) => {

    lista1.sort((a,b) => sortCallback(a,b));
    lista2.sort((a,b) => sortCallback(a,b));
    let interseccao = [];

    let i = 0, j = 0;

    while(i < lista1.length && j < lista2.length){

        if (lista1[i].pokemon.name == lista2[j].pokemon.name){

            if (interseccao.length > 0){
                if (interseccao[-1] != lista1[i].pokemon.name){
                    interseccao.push(lista1[i].pokemon.name);
                }
            }else{
                interseccao.push(lista1[i].pokemon.name);
            }
            
            i += 1;
            j += 1;
        }
        else if (lista1[i].pokemon.name < lista2[j].pokemon.name){
            i+=1;
        }else{
            j +=1;
        }
    }

    return interseccao;
}

const uniaoDeListas = (lista1, lista2) => {
    
    let uniao = [];

    uniao.concat(lista1);

    lista2.forEach(element => {
        const index = uniao.findIndex(pokemon => pokemon.pokemon.name == element.pokemon.nome);
        if(index == -1){
            uniao.push(element);
        }
    });

    return uniao.sort((a,b) => sortCallback(a,b));
}

export {getUrl, getPokemons, findPokemon, addPokemon, removePokemon, atualizarNomeNaLista,
        ordenarListaPokemon, interseccaoDeLista, uniaoDeListas
}