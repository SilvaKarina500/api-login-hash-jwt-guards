const token = localStorage.getItem('token');

const mensagem = document.getElementById('mensagem');
const botaoSair = document.getElementById('sair');

if (!token) {
  window.location.href = 'login.html';
}

fetch('http://localhost:3000/auth/privada', {
  method: 'GET',
  headers: {
    Authorization: `Bearer ${token}`,
  },
})
  .then((resposta) => {
    if (!resposta.ok) {
      throw new Error('Acesso negado');
    }

    return resposta.json();
  })
  .then((dados) => {
    mensagem.innerText = dados.mensagem;
  })
  .catch(() => {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
  });

botaoSair.addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
});