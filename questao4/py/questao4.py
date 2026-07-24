import requests
import funcoes.pokelib as pokelib

nome = 'charmander'
novoNome = 'super charmander'

url = pokelib.getUrl('fire')
resposta = requests.get(url)

dados_json = resposta.json()
listaDePokemons = pokelib.getPokemons(dados_json)

print(pokelib.atualizarNome(listaDePokemons, nome, novoNome))
