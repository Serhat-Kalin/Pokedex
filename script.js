let homescreenPokemons = [];
let currentPokemon = 1;
let pokemonEvolutionArray = [];
let pokemonEvolutionImg = [];

async function getPokemons(start, count) {
    for (let i = start; i < start + count; i++) {
        let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        let pokemonData = await response.json();
        homescreenPokemons.push(pokemonData);
    }
    closeLoadingScreen();
    showAllPokemons();
    console.log(homescreenPokemons);
}

async function init() {
    await getPokemons(currentPokemon, 25); 
}

function showAllPokemons() {
    showAllPokemons()
}

function getPokemonTypeColorClass(type) {
    getPokemonTypeColorClass()
}

async function getMore() {
    showLoadingScreen();
    currentPokemon += 25;
    await getPokemons(currentPokemon, 25); 
    closeLoadingScreen();
}

function showLoadingScreen() {
    console.log("Loading screen displayed");
    document.getElementById("ballWrapper").classList.remove("d-none");
    document.getElementById("backgroundBlur").style.display = "block";
}

function closeLoadingScreen() {
    console.log("Loading screen closed");
    document.getElementById("ballWrapper").classList.add("d-none");
    document.getElementById("backgroundBlur").style.display = "none";
}

function openFullScreen(index) {
    openFullScreen()
}

function leftArrow(index) {
    let currentIndex = (index - 1 + homescreenPokemons.length) % homescreenPokemons.length;
    openFullScreen(currentIndex);
}

function rightArrow(index) {
    let currentIndex = (index + 1) % homescreenPokemons.length;
    openFullScreen(currentIndex);
}

function closeFullScreen() {
    document.getElementById("content").classList.remove("d-none");
    document.getElementById("header").classList.remove("d-none");
    document.getElementById("getMoreBTN").classList.remove("d-none");
    document.getElementById("backgroundBlur").style.display = "none";
    document.getElementById('fullScreenContainer').classList.add('d-none');
}

function renderMainDetails(index) {
    renderEvolutionChain()
}

function renderStats(index) {
    renderStats()
}

async function getEvolutionChain(url) {
    pokemonEvolutionArray = [];
    pokemonEvolutionImg = [];
    let response = await fetch(url);
    let evolutionData = await response.json();
    extractPokemonevolution(evolutionData.chain); 
    for (let i = 0; i < pokemonEvolutionArray.length; i++) {
        let species = await fetch(pokemonEvolutionArray[i].url);
        let speciesAsJson = await species.json();
        let evolutionImg = await fetch(speciesAsJson.varieties[0].pokemon.url);
        let evolutionImgAsJson = await evolutionImg.json();
        pokemonEvolutionImg.push(evolutionImgAsJson.sprites.other.showdown.front_default);
    }
    renderEvolutionChain();
}

function extractPokemonevolution(evolution) { 
    if (evolution.species) {
        pokemonEvolutionArray.push({ 
            name: evolution.species.name,
            url: evolution.species.url,
        });
    }
    checkOfEvolutions(evolution);
}

function checkOfEvolutions(evolution) {
    if (evolution.evolves_to && evolution.evolves_to.length > 0) {
        for (let nextEvolution of evolution.evolves_to) {
            extractPokemonevolution(nextEvolution); 
        }
    }
}

async function renderEvoChain(index) {
    const pokemon = homescreenPokemons[index];
    const speciesResponse = await fetch(pokemon.species.url);
    const speciesData = await speciesResponse.json();
    await getEvolutionChain(speciesData.evolution_chain.url);
}

function search() {
    const searchTerm = document.getElementById("inputId").value.toLowerCase();
    const pokemonCards = document.querySelectorAll(".generatedPokemon.cards");

    pokemonCards.forEach(card => {
        const pokemonName = card.querySelector(".pokemonNames h2").innerText.toLowerCase();
        if (pokemonName.includes(searchTerm)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}
