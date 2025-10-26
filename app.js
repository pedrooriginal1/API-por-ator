// Peguar chave gratuita: http://www.omdbapi.com/apikey.aspx
const CHAVE_API = "fbb863d7";
const URL_BASE = "https://www.omdbapi.com/";

// ===== CONEXÃO COM O HTML =====
const campoBusca = document.getElementById("campo-busca");
const listaResultados = document.getElementById("lista-resultados");
const mensagemStatus = document.getElementById("mensagem-status");

// ===== VARIÁVEIS DE CONTROLE =====
let termoBusca = "";      
let paginaAtual = 1;      

// ===== FUNÇÃO DO BOTÃO "BUSCAR" =====
function buscarFilmes() {
  termoBusca = campoBusca.value.trim();
  paginaAtual = 1;                      
  pesquisarFilmes();                    
}

// ===== FUNÇÃO DO BOTÃO "PRÓXIMA PÁGINA" =====
function proximaPagina() {
  paginaAtual++;
  pesquisarFilmes();
}

// ===== FUNÇÃO DO BOTÃO "ANTERIOR" =====
function paginaAnterior() {
  if (paginaAtual > 1) {
    paginaAtual--;
    pesquisarFilmes();
  }
}

// ===== FUNÇÃO PRINCIPAL DE PESQUISA =====
async function pesquisarFilmes() {
  // Valida se o campo está vazio
  if (!termoBusca) {
    mensagemStatus.textContent = "Digite o nome de um filme para pesquisar.";
    listaResultados.innerHTML = "";
    return;
  }

  // Mostra mensagem de carregando
  mensagemStatus.textContent = "Buscando filmes, aguarde...";
  listaResultados.innerHTML = "";

  try {
    // Monta a URL com a chave e o termo buscado
    const url = `${URL_BASE}?apikey=${CHAVE_API}&s=${encodeURIComponent(termoBusca)}&page=${paginaAtual}`;
    
   alert(url);
    // Faz a chamada na API
    const resposta = await fetch(url);
    const dados = await resposta.json();

    // Verifica se encontrou algo
    if (dados.Response === "False") {
      mensagemStatus.textContent = "Nenhum resultado encontrado.";
      listaResultados.innerHTML = "";
      return;
    }

    // Mostra os filmes na tela
    exibirFilmes(dados.Search);
    mensagemStatus.textContent = `Página ${paginaAtual} — mostrando resultados para "${termoBusca}"`;

  } catch (erro) {
    console.error(erro);
    mensagemStatus.textContent = "Erro ao buscar dados. Verifique sua conexão.";
  }
}

// ===== FUNÇÃO PARA MOSTRAR FILMES =====
function exibirFilmes(filmes) {
  listaResultados.innerHTML = ""; // limpa os resultados anteriores

  filmes.forEach(filme => {
    // Cria o container do card
    const div = document.createElement("div");
    div.classList.add("card");

    // Se não houver pôster, usa uma imagem padrão
    const poster = filme.Poster !== "N/A"
      ? filme.Poster
      : "https://via.placeholder.com/300x450?text=Sem+Poster";

    // Monta o HTML do card
    div.innerHTML = `
      <img src="${poster}" alt="Pôster do filme ${filme.Title}">
      <h3>${filme.Title}</h3>
      <p>Ano: ${filme.Year}</p>
    `;

    // Adiciona o card dentro da lista
    listaResultados.appendChild(div);
  });
}

// =============================================
// API OMDb - Busca filmes por nome
// =============================================
function buscarFilme() {
  const title = document.getElementById("movieTitle").value.trim();
  if (!title) {
    alert("Digite o nome de um filme!");
    return;
  }

  const apiKey = "fbb863d7"; // chave OMDb
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${title}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const filmesDiv = document.getElementById("filmes");
      filmesDiv.innerHTML = "";

      if (data.Response === "True") {
        data.Search.forEach(filme => {
          const img = document.createElement("img");
          img.src = filme.Poster !== "N/A" ? filme.Poster : "https://via.placeholder.com/200x300?text=Sem+Imagem";
          img.alt = filme.Title;
          filmesDiv.appendChild(img);
        });
      } else {
        filmesDiv.innerHTML = "<p>Nenhum filme encontrado.</p>";
      }
    })
    .catch(error => {
      console.error("Erro:", error);
    });
}

// ===================================
// API TMDb - Buscar filmes por ator  
// ===================================
const apiKeyTMDB = "46cbd37fdeb1b97cab729b4136ebbca1"; // Gere em https://www.themoviedb.org/settings/api
const urlBaseTMDB = "https://api.themoviedb.org/3";

const inputAtor = document.getElementById("inputAtor");
const btnBuscarAtor = document.getElementById("btnBuscarAtor");
const resultadoAtor = document.getElementById("resultadoAtor");

btnBuscarAtor.addEventListener("click", async () => {
  const nomeAtor = inputAtor.value.trim();
  if (!nomeAtor) {
    alert("Digite o nome de um ator ou atriz!");
    return;
  }

  resultadoAtor.innerHTML = "<p>Buscando...</p>";

  try {
    // Buscar o ID do ator
    const respAtor = await fetch(`${urlBaseTMDB}/search/person?api_key=${apiKeyTMDB}&language=pt-BR&query=${nomeAtor}`);
    const dadosAtor = await respAtor.json();

    if (!dadosAtor.results || dadosAtor.results.length === 0) {
      resultadoAtor.innerHTML = `<p>Nenhum ator encontrado com o nome "${nomeAtor}".</p>`;
      return;
    }

    const ator = dadosAtor.results[0];
    const atorId = ator.id;

    // Buscar os filmes desse ator
    const respFilmes = await fetch(`${urlBaseTMDB}/person/${atorId}/movie_credits?api_key=${apiKeyTMDB}&language=pt-BR`);
    const dadosFilmes = await respFilmes.json();

    resultadoAtor.innerHTML = `<h3>Filmes de ${ator.name}</h3>`;

    // Exibir os filmes encontrados
    dadosFilmes.cast.forEach(filme => {
      const img = document.createElement("img");
      img.src = filme.poster_path
        ? `https://image.tmdb.org/t/p/w500${filme.poster_path}`
        : "https://via.placeholder.com/200x300?text=Sem+Imagem";
      img.title = filme.title;
      resultadoAtor.appendChild(img);
    });

  } catch (erro) {
    console.error("Erro na busca por ator:", erro);
    resultadoAtor.innerHTML = "<p>Erro ao buscar os filmes do ator.</p>";
  }
});

