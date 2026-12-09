/* =====================================================================
   CONFIGURAÇÃO DO SITE DE MÚSICAS — edite SOMENTE este arquivo.
   =====================================================================

   COMO ADICIONAR UMA MÚSICA
   1. Coloque o arquivo de áudio (mp3 ou m4a) na pasta "songs" do site.
      Use nomes simples, sem acentos nem espaços. Ex.: 3A.mp3
   2. No campo `link` da turma abaixo, escreva "songs/" + nome do arquivo.
      Ex.: link: "songs/3A.mp3"
   (Links do Google Drive também são aceitos, mas tocam no player do Drive.)
   Deixe `link: ""` para a turma aparecer como "em breve".

   Para pré-visualizar antes do lançamento, abra o site com ?preview no
   final do endereço (ex.: index.html?preview).
   ===================================================================== */

window.CONFIG = {
  tituloAba: "Músicas do 3º Ano | Anos Iniciais",

  // Data e hora do lançamento (ano-mês-diaThora:min). Use null para liberar já.
  lancamento: "2026-12-09T17:00:00",

  textos: {
    antes: {
      titulo: "Prepare os Fones de Ouvido",
      subtitulo:
        "As músicas incríveis que a turma gravou estarão disponíveis aqui muito em breve. Marque no calendário o dia do nosso lançamento oficial!",
    },
    depois: {
      titulo: "O Momento Chegou!",
      subtitulo: "As músicas já estão disponíveis. Aumente o volume e aproveite!",
    },
  },

  // Nome que aparece embaixo do título de cada música.
  artistaPadrao: "Terceiro Ano",

  musicas: [
    { id: "3A", titulo: "Turma 3A", link: "songs/3A.mp3" },
    { id: "3B", titulo: "Turma 3B", link: "songs/3B.mp3" },
    { id: "3C", titulo: "Turma 3C", link: "songs/3C.mp3" },
    { id: "3D", titulo: "Turma 3D", link: "songs/3D.mp3" },
    { id: "3E", titulo: "Turma 3E", link: "songs/3E.mp3" },
    { id: "3F", titulo: "Turma 3F", link: "songs/3F.mp3" },
    { id: "3G", titulo: "Turma 3G", link: "songs/3G.mp3" },
    { id: "3H", titulo: "Turma 3H", link: "songs/3H.mp3" },
    { id: "3I", titulo: "Turma 3I", link: "songs/3I.mp3" },
  ],
};
