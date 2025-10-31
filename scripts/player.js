
function tocarMusica() {
      document.querySelector('audio').play();
      document.querySelector('.botao-pause').style.display = 'inline'
      document.querySelector('.botao-play').style.display = 'none'
}

document.querySelector('.botao-play').addEventListener('click', tocarMusica)
document.querySelector('.botao-pause').addEventListener('click', pausarMusica)

function pausarMusica() {
      document.querySelector('audio').pause();
      document.querySelector('.botao-pause').style.display = 'none'
      document.querySelector('.botao-play').style.display = 'inline'
}