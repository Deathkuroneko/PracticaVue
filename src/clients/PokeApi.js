import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export async function getAllPokemons() {
    const r = await axios.get(`${BASE_URL}?limit=151`);
    return r.data.results; 
  // [{ name, url }, ...]
}

