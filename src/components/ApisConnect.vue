<template>
    <h1>Practica Apis</h1>
    <h3>Pokemons generados 3</h3>
    <div>
        <button @click="cargarPokemons" :disabled="juegoTerminado">Generar Pokemons 3</button>
        <button v-on:click="reiniciarJuego()">Reiniciar Juego</button>
        <p>Puntos: {{ puntos }} / 10</p>
        <p>Intentos: {{ intentos }} / 5</p>
        <p>{{ mensaje }}</p>

    <!-- Cartas -->
        <div>
            <div v-for="(p, index) in seleccionados" :key="index">
            <p>{{ p.name }}</p>
            <img :src="getImageUrl(p)" alt="pokemon" width="120" />
            </div>
        </div>

    </div>
    <h3>Tabla de resultados</h3>
    <div>
        <table border="1">
        <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Foto</th>
        </tr>

        <tr v-for="(p, index) in acumulados" :key="index">
            <td>{{ index + 1 }}</td>
            <td>{{ p.name }}</td>
            <td>
            <img :src="getImageUrl(p)" width="50" />
            </td>
        </tr>
        </table>
    </div>
</template>

<script>
import { getAllPokemons } from '../clients/PokeApi.js';

export default {
    data() {
        return {
            pokemons: [],
            seleccionados: [],
            acumulados: [],
            puntos: 0,
            intentos: 0,
            juegoTerminado: false,
            mensaje: ''
        };
    },

    methods: {
    seleccionarPokemons() {
        const traidos = [...this.pokemons];

        this.seleccionados = traidos
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
    },

    async cargarPokemons() {
        if (this.juegoTerminado) return;

        // Cargar API solo una vez
        if (this.pokemons.length === 0) {
        this.pokemons = await getAllPokemons();
        }

        this.seleccionarPokemons();
        this.evaluarPokemons();

        // Guardar historial (copias)
        this.acumulados.push(
        ...this.seleccionados.map(p => ({ ...p }))
        );
    },

    reiniciarJuego() {
        this.seleccionados = [];
        this.acumulados = [];
        this.puntos = 0;
        this.intentos = 0;
        this.juegoTerminado = false;
        this.mensaje = '';
    },

    getImageUrl(pokemon) {
        const id = pokemon.url
        .split('/')
        .filter(Boolean)
        .pop();

        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    },

    evaluarPokemons() {
        const nombres = this.seleccionados.map(p => p.name);
        const unicos = new Set(nombres).size;

        let puntosGanados = 0;

        if (unicos === 3) puntosGanados = 1;
        else if (unicos === 2) puntosGanados = 2;
        else if (unicos === 1) puntosGanados = 3;

        this.puntos += puntosGanados;
        this.intentos++;

        this.mensaje = `Intento ${this.intentos}: +${puntosGanados} puntos`;

        if (this.puntos >= 10) {
        this.juegoTerminado = true;
        this.mensaje = '🎉 GANASTE EL JUEGO 🎉';
        } else if (this.intentos >= 5) {
        this.juegoTerminado = true;
        this.mensaje = '❌ Juego terminado, sin puntos suficientes';
        }
    }
    }


    };
</script>



<style>

</style>
