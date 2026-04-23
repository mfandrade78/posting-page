//Seletores de entrada
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');

//Seletores de renderização
const renderizadorTitulo = document.querySelector('#renderizador-titulo');
const renderizadorConteudo = document.querySelector('#renderizador-conteudo');

//Outros seletores
const form = document.querySelector('#post-form');
const btn = document.querySelector('#btn-post');
const feedSection = document.querySelector('#feed-section');
const emptyHint = document.querySelector('#empty-hint');
const badgeContainer = document.querySelector('#badge-container');
const postId = document.querySelector('#post-id');
const postTime = document.querySelector('#post-time');

//Evento de submit
form.addEventListener('submit', async (e) => {
    e.preventDefault();
});

    //Objeto de dados
    const data = {
        title: titulo.value,
        body: conteudo.value,
        userId: 1
    };

    //Estado de carregamento
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Publicando...';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {'Content-type': 'application/json; charset=UTF-8'}
        });

        const returned = await response.json();

        //Renderização do retorno
        renderizadorTitulo.innerHTML = data.title;
        renderizadorConteudo.innerHTML = data.body;

        postId.innerHTML = 'Post ID retornado pela API: <strong>#' + returned.id + '</strong> · userId: ' + returned.userId;
        postTime.textContent = 'agora mesmo · ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
 
        badgeContainer.innerHTML = '<div class="badge"><span class="badge-dot"></span>Post criado com sucesso via API</div>';

        feedSection.style.display = 'block';
        emptyHint.style.display = 'none';

        form.reset();

    } catch (err) {
        badgeContainer.innerHTML = '<p style="color:#dc2626;font-size:13px;padding:8px 0;">Erro ao publicar. Verifique sua conexão e tente novamente.</p>';
        feedSection.style.display = 'block';
        emptyHint.style.display = 'none';

    } finally {
        btn.disabled = false;
        btn.innerHTML = 'Publicar';
    }