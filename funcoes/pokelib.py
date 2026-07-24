

def getUrl(key: str):
    return f'https://pokeapi.co/api/v2/type/{key}'

def getPokemons(data):
    return data['pokemon']

def findPokemons(lista: list, nome: str):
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

def addPokemon(lista: list, nome: str, url: str):
    indicePkm = -1
    novaLista = lista[:]

    for index, pokemon in enumerate(novaLista):
        if pokemon['pokemon']['name'] == nome:
            indicePkm = index
            break

    if indicePkm == -1:
        novaLista.append(dict({
            "pokemon": {
                "name": nome,
                "url": url 
            }
        }))
    else:
        print(f'O Pokemon {nome} já existe na lista')

    return novaLista

def rmPokemon(lista: list, nome: str):
    indicePkm = -1
    
    for index, pokemon in enumerate(lista):
        if pokemon['pokemon']['name'] == nome:
            indicePkm = index
            break

    if (indicePkm != -1):
        lista.pop(indicePkm)
    else:
        print(f'O {nome} não está na lista')

    return lista

def atualizarNome(lista: list, nome: str, novoNome: str):
    indicePkm = -1
    
    for index, pokemon in enumerate(lista):
        if pokemon['pokemon']['name'] == nome:
            indicePkm = index
            break

    if (indicePkm != -1):
        lista[indicePkm]['pokemon']['name'] = novoNome
    else:
        print(f'O {nome} não está na lista')

    return lista

def ordenarListaPokemon(lista: list, arg: str):

    if arg in  ["crescente", "decrescente"]:
        reversed = False

        if arg == "decrescente":
            reversed = True

        lista.sort(key = lambda pkm: pkm['pokemon']['name'], reverse=reversed)
    
    else:
        print(f'argumento {arg} inválido. Tente "crescente" ou "decrescente"')

    return lista

def interseccaoDeListasPkm(lista1: list, lista2: list):

    interseccao = []
    for pkm in lista1:
        if findPokemons(lista2, pkm['pokemon']['name']):
            interseccao.append(pkm)
    
    return interseccao

def uniaoDeListasPkm(lista1: list, lista2: list):
    uniao = lista1[:]

    for pkm in lista2:
        if not findPokemons(lista1, pkm['pokemon']['name']):
            uniao.append(pkm)
            
    return uniao