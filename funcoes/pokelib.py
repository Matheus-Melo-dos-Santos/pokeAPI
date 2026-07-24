

def getUrl(key):
    return f'https://pokeapi.co/api/v2/type/{key}'

def getPokemons(data):
    return data['pokemon']

def findPokemons(lista: list, nome):
    indicePkm = -1

    for index, pokemon in enumerate(lista):
        if pokemon['pokemon']['name'] == nome:
            indicePkm = index
            break

    pokeData = dict()

    if indicePkm != -1:

        pokeData['name'] = lista[indicePkm]['pokemon']['name']
        pokeData['pokedexIndex'] = lista[indicePkm]['pokemon']['url'].split('/')[-2]
        pokeData['listIndex'] = indicePkm
        
    return pokeData

# }

# const addPokemon = (lista, nome, url) => {
#     const indiceDoPokemon = lista.findIndex(pokemon => pokemon.pokemon.name === nome);
#     let novaLista = lista;

#     if (indiceDoPokemon == -1) {
#         novaLista.push({
#             "pokemon":{
#                 "name": nome,
#                 "url" : url
#             }
#         })
        
#     }
#     else {
#         console.log(`Já existe o Pokemon ${nome} na lista`);
#     }

#     return novaLista
# }

