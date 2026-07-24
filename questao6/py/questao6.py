import requests
import funcoes.pokelib as pokelib

url = pokelib.getUrl('fire')
resposta = requests.get(url)

dados_json = resposta.json()
listaDePokemons = pokelib.getPokemons(dados_json)

print(pokelib.ordenarListaPokemon(listaDePokemons, "decrescente"))
