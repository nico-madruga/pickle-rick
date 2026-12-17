const url = "https://rickandmortyapi.com/api/character";

const listaPersonagens = document.getElementById("listaPersonagens");
const filtroTodos = document.getElementById("filtroTodos")
const filtroVivos = document.getElementById("filtroVivos");
const filtroMortos = document.getElementById("filtroMortos");
const filtroDesconhecidos = document.getElementById("filtroDesconhecidos");
const inputPersonagens = document.getElementById("campoBusca");

let filtro = "";
let characters = [];

async function fetchAPI() 
{
    try
    {
    const response = await fetch(url);

    if(!response.ok)
    {
        throw new Error(`An error occurred while fetching, status code: ${response.status}`);
    }

    const data = await response.json();

    characters = data.results;

    }
    catch(error)
    {
        alert(error.message);
    }
}

async function init()
{
    await fetchAPI();

    prepareChars(null);
}

function buildCharacters(character)
{
    //card
    const characterCard = document.createElement("article");
    characterCard.classList.add("character-card")

    //img
    const charImg = document.createElement("img");
    charImg.classList.add("character-card__image");
    charImg.src = character.image;
    charImg.alt = character.name;

    //name
    const charName = document.createElement("p");
    charName.classList.add("character-card__name");
    charName.textContent = character.name;

    //species
    const charSpecies = document.createElement("p");
    charSpecies.classList.add("character-card__species");
    charSpecies.textContent = character.species

    //status
    const charStatus = document.createElement("p");
    charStatus.classList.add("character-card__status");
    charStatus.textContent = character.status;

    //details button
    const charButton = document.createElement("a");
    charButton.classList.add("character-card__button");
    charButton.href = `detalhes.html?id=${character.id}`;
    charButton.textContent = "DETALHES";

    characterCard.append(charImg, charName, charSpecies, charStatus, charButton);

    listaPersonagens.appendChild(characterCard);
}

function prepareChars(chars)
{
    listaPersonagens.replaceChildren();

    if(chars === null)
    {
        characters.forEach((character) => {
            buildCharacters(character);
        });
    }
    else
    {
        chars.forEach((character) => {
            buildCharacters(character);
        });
    }
}

inputPersonagens.addEventListener("input", (event) => {
    event.preventDefault();

    let pesquisa = inputPersonagens.value.trim().toLowerCase();

    let encontrados = characters.filter((character) => character.name.toLowerCase().includes(pesquisa) || character.species.toLowerCase().includes(pesquisa));    

    prepareChars(encontrados);

})

filtroTodos.addEventListener("click", (event) => {
    event.preventDefault();

    prepareChars(null);
})

filtroVivos.addEventListener("click", (event) => {
    event.preventDefault();

    let vivos = characters.filter((character) => character.status === "Alive");

    prepareChars(vivos);
})

filtroMortos.addEventListener("click", (event) => {
    event.preventDefault();

    let mortos = characters.filter((character) => character.status === "Dead");

    prepareChars(mortos);
})

filtroDesconhecidos.addEventListener("click", (event) => {
    event.preventDefault();

    let desconhecidos = characters.filter((character) => character.status === "unknown");

    prepareChars(desconhecidos);
})

init();