function showAllPokemons() {
    let content = document.getElementById('content');
    content.innerHTML = '';
    for (let i = 0; i < homescreenPokemons.length; i++) {
        const pokemon = homescreenPokemons[i];
        const bgColorClass = getPokemonTypeColorClass(pokemon.types[0].type.name);
        let pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
        let type1 = pokemon.types.length > 1 ? pokemon.types[1].type.name : '';
        let type2 = pokemon.types.length > 2 ? pokemon.types[2].type.name : '';

        content.innerHTML += `
            <div class="generatedPokemon ${bgColorClass} cards" id="${i}" onclick="openFullScreen(${i})">
                <div class="pokemonNumber">
                    <h3>${i + 1}</h3>
                </div>
                <div class="pokemonImg">
                    <img src="${pokemon.sprites.other.home.front_default}" alt="${pokemon.name}">
                </div>
                <div class="pokemonNames">
                    <h2>${pokemonName}</h2>
                </div>
                <div class="pokemonTypes">  
                    <h4>${pokemon.types[0].type.name}</h4> 
                    ${type1 ? `<h4>${type1}</h4>` : ''}
                    ${type2 ? `<h4>${type2}</h4>` : ''}
                </div>
            </div>
        `;
    }
}

function openFullScreen(index) {
    const pokemon = homescreenPokemons[index];
    const bgColorClass = getPokemonTypeColorClass(pokemon.types[0].type.name);
    let baseExperience = pokemon.base_experience;
    let heightInMeters = (pokemon.height / 10).toFixed(1);
    let weightInKg = (pokemon.weight / 10).toFixed(1);
    let abilities = pokemon.abilities.map(ability => `<li>${ability.ability.name}</li>`).join('');
    let pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    let type1 = pokemon.types.length > 1 ? pokemon.types[1].type.name : '';
    let type2 = pokemon.types.length > 2 ? pokemon.types[2].type.name : '';

    let fullscreenContainer = document.getElementById('fullScreenContainer');
    fullscreenContainer.innerHTML = `
        <div class="showFullscreen ${bgColorClass}" id="showFullscreen">
            <div class="NumberNameAndCloseButton">
                <div class="pokemonNumberFullscreen">
                    <span class="numberSpan">#<b>${index + 1}</b></span>
                </div>
                <div>
                    <span class="fullscreenNameSpan">${pokemonName}</span>
                </div>
                <div class="closeButton" onclick="closeFullScreen()">
                    <img src="./icons/close.png" alt="Close Button">
                </div>
            </div>
            <div class="fullscreenImg">
                <div class="arrowLeft" onclick="leftArrow(${index})">
                    <img src="./icons/left.png" alt="">
                </div>
                <div>
                    <img class="showFullscreenImg" src="${pokemon.sprites.other.home.front_default}" alt="${pokemon.name}">
                </div>
                <div class="arrowRight" onclick="rightArrow(${index})">
                    <img src="./icons/right.png" alt="">
                </div>
            </div>
            <div class="pokemonDetails">
                <div class="threeButtons">
                    <button onclick="renderMainDetails(${index})" id="mainDetails">main</button>
                    <button onclick="renderStats(${index})" id="statDetails">stats</button>
                    <button onclick="renderEvoChain(${index})" id="evoDetails">evo chain</button>
                </div>
            </div>
            <div class="detailcontentCSS" id="detailContent">
                <h3>Height: ${heightInMeters} m</h3>
                <h3>Weight: ${weightInKg} Kg</h3>
                <h3>Base Experience: ${baseExperience} XP</h3>
                <h3>Abilities:</h3>
                <h3>${abilities}</h3>
                <div class="typesInMainDetails">
                    <h3>Type:</h3>
                    <h3>${pokemon.types[0].type.name}</h3> 
                    ${type1 ? `<h3>${type1}</h3>` : ''}
                    ${type2 ? `<h3>${type2}</h3>` : ''}
                </div>
            </div>
        </div>
    `;

    document.getElementById("content").classList.add("d-none");
    document.getElementById("header").classList.add("d-none");
    document.getElementById("getMoreBTN").classList.add("d-none");
    document.getElementById("backgroundBlur").style.display = "none";
    document.getElementById('fullScreenContainer').classList.remove('d-none');
}

function renderMainDetails(index) {
    const pokemon = homescreenPokemons[index];
    let baseExperience = pokemon.base_experience;
    let heightInMeters = (pokemon.height / 10).toFixed(1);
    let weightInKg = (pokemon.weight / 10).toFixed(1);
    let abilities = pokemon.abilities.map(ability => `<li>${ability.ability.name}</li>`).join('');
    let type1 = pokemon.types.length > 1 ? pokemon.types[1].type.name : '';
    let type2 = pokemon.types.length > 2 ? pokemon.types[2].type.name : '';

    let detailContentDiv = document.getElementById('detailContent');
    detailContentDiv.innerHTML = `
        <h3>Height: ${heightInMeters} m</h3>
        <h3>Weight: ${weightInKg} Kg</h3>
        <h3>Base Experience: ${baseExperience} XP</h3>
        <h3>Abilities:</h3>
        <h3>${abilities}</h3>
        <div class="typesInMainDetails">
            <h3>Type:</h3>
            <h3>${pokemon.types[0].type.name}</h3> 
            ${type1 ? `<h3>${type1}</h3>` : ''}
            ${type2 ? `<h3>${type2}</h3>` : ''}
        </div>
    `;
}

function renderStats(index) {
    const pokemon = homescreenPokemons[index];
    let stats = pokemon.stats.map(stat => `
        <div class="statContainer">
            <span class="statSpan">${stat.stat.name}: ${stat.base_stat}</span>
            <div class="progressBar">
                <div class="progress" style="width: ${stat.base_stat * 3}px;"></div>
            </div>
        </div>
    `).join('');
    let detailContentDiv = document.getElementById('detailContent');
    detailContentDiv.innerHTML = `<h3>Stats</h3>
    <div class="statDiv">
        ${stats}
    </div>`;
}

function renderEvolutionChain() {
    let detailContentDiv = document.getElementById('detailContent');
    detailContentDiv.innerHTML = `<h3>Evolution Chain</h3><div class="evoChainContainer"></div>`;
    let evoChainContainer = detailContentDiv.querySelector('.evoChainContainer');
    for (let i = 0; i < pokemonEvolutionArray.length; i++) {
        evoChainContainer.innerHTML += `
            <div class="evoContainer">
                <div class="evoName">
                    <h3>${pokemonEvolutionArray[i].name.charAt(0).toUpperCase() + pokemonEvolutionArray[i].name.slice(1)}</h3>
                </div>
                <div class="evoImg">
                    <img src="${pokemonEvolutionImg[i]}" alt="${pokemonEvolutionArray[i].name}">
                </div>
            </div>`;
    }
}
