let url = document.URL;
let params = new URLSearchParams(document.location.search);
const id = params.get("id");

const detailsSection = document.getElementById("details-content-id")
const imagemPersonagem = document.getElementById("imagemPersonagem");
const nomePersonagem = document.getElementById("nomePersonagem");
const statusPersonagem = document.getElementById("statusPersonagem");
const especiePersonagem = document.getElementById("especiePersonagem");
const generoPersonagem = document.getElementById("generoPersonagem");
const origemPersonagem = document.getElementById("origemPersonagem");
const localPersonagem = document.getElementById("localPersonagem");
const episodiosPersonagem = document.getElementById("episodiosPersonagem");

let character = {};

async function fetchAPI()
{
    try
    {
        let response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);

        if(!response.ok)
        {
            return false;
            
            throw new Error(`An error occurred while fetching, status code: ${response.status}`);
        }

        let data = await response.json();

        character = data;

        return true;
    }
    catch(error)
    {
        alert(error.message);
    }
}

async function init()
{
    try
    {
        let ok = await fetchAPI();

        if(!ok)
        {
            throw new Error("An error occurred while fetching character");
        }

        buildChar(character);
    }
    catch(error)
    {
        alert(error.message);
    }
}

 function buildChar(character)
 {
    //imagem
    imagemPersonagem.src = character.image;

    //nome
    nomePersonagem.textContent = character.name;

    //status
    statusPersonagem.textContent = character.status;

    //espécie
    especiePersonagem.textContent = character.species;

    //genero
    generoPersonagem.textContent = character.gender;

    //origem
    origemPersonagem.textContent = character.origin.name;

    //ultima localização
    localPersonagem.textContent = character.location.name;

    //episódios
    let episodios = character.episode;
    episodiosPersonagem.textContent = episodios.length;
 }


init();