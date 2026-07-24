import requests
import funcoes.pokelib as pokelib

nome = 'charmander_y'
url_pkm = 'https://pokeapi.co/api/v2/pokemon/11101y/'

url = pokelib.getUrl('fire')
resposta = requests.get(url)

dados_json = resposta.json()
listaDePokemons = pokelib.getPokemons(dados_json)

print(pokelib.addPokemon(listaDePokemons, nome, url_pkm))


