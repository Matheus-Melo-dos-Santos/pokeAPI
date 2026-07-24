import requests
import funcoes.pokelib as pokelib

url1 = pokelib.getUrl('fire')
resposta1 = requests.get(url1)

url2 = pokelib.getUrl('flying')
resposta2 = requests.get(url2)

dados_json1 = resposta1.json()
dados_json2 = resposta2.json()

listaDePokemons1 = pokelib.getPokemons(dados_json1)
listaDePokemons2 = pokelib.getPokemons(dados_json2)

print(pokelib.ordenarListaPokemon(pokelib.uniaoDeListasPkm(listaDePokemons1, listaDePokemons2), "crescente"))
