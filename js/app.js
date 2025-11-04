window.addEventListener('DOMContentLoaded', () => {
  const content = document.getElementById('content');
  const links = document.querySelectorAll('nav a');

  const templates = {
    home: `
      <section class="intro">
        <h2>Bem-vindo ao Mundo Animal!</h2>
        <p>Os animais são incríveis e cheios de curiosidades! De gatos que “falam” com os donos até golfinhos que dão nomes uns aos outros — aqui você descobre fatos fascinantes sobre o reino animal.</p>
        <img src="https://images.unsplash.com/photo-1507149833265-60c372daea22" alt="Animais felizes" class="banner">
      </section>

      <section class="cards-section">
        <div class="card">
          <img src="https://images.unsplash.com/photo-1517849845537-4d257902454a" alt="Cachorro curioso">
          <h3>Cachorros entendem emoções</h3>
          <p>Pesquisas mostram que cães reconhecem expressões faciais humanas e até mudam de comportamento conforme o tom de voz do dono.</p>
        </div>

        <div class="card">
          <img src="https://www.bnews.com.br/media/uploads/novembro_2023/gato_dormindo.jpg" alt="Gato descansando">
          <h3>Gatos dormem até 16 horas por dia</h3>
          <p>Os felinos domésticos passam boa parte do tempo dormindo para conservar energia e se manterem prontos para a caça — mesmo dentro de casa!</p>
        </div>

        <div class="card">
          <img src="https://ufmg.br/thumbor/2ctDMPV7m_Q0kFCRNWlq0514FUM=/0x0:5208x3482/712x474/https://ufmg.br/storage/8/b/3/f/8b3f6b9ada3276d204a7721ddffb5489_15441281629578_2103214532.jpg" alt="Papagaio colorido">
          <h3>Papagaios têm excelente memória</h3>
          <p>Essas aves são capazes de imitar sons e lembrar palavras por anos, associando vozes e expressões aos humanos que convivem com elas.</p>
        </div>
      </section>
    `,

    pets: `
      <h2>🐕 Pets Famosos da Internet</h2>
      <p>Conheça alguns dos animais mais conhecidos do mundo digital!</p>

      <div class="card">
        <img src="https://media.wired.com/photos/5cdefb92b86e041493d389df/1:1/w_988,h_988,c_limit/Culture-Grumpy-Cat-487386121.jpg" alt="Grumpy Cat">
        <h3>Grumpy Cat</h3>
        <p>Um dos gatos mais icônicos da internet, famoso por sua expressão rabugenta e carisma involuntário.</p>
      </div>

      <div class="card">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb34RyJnyedvBElcU7TuC6kIDX0b33--TSBw&s" alt="Boo">
        <h3>Boo</h3>
        <p>Conhecido como “o cachorro mais fofo do mundo”, Boo conquistou milhões de seguidores e se tornou um fenômeno das redes sociais.</p>
      </div>

      <div class="card">
        <img src="https://e0.pxfuel.com/wallpapers/843/716/desktop-wallpaper-boo-the-dog-jiff-pom.jpg" alt="Jiffpom">
        <h3>Jiffpom</h3>
        <p>Este pequeno spitz pomerano é uma celebridade no Instagram, conhecido por suas fantasias e truques impressionantes!</p>
      </div>
    `,

    form: `
      <h2>Envie uma Curiosidade 📝</h2>
      <p>Você sabe algo incrível sobre animais? Compartilhe conosco!</p>

      <form id="curiosityForm">
        <label for="name">Seu Nome:</label>
        <input type="text" id="name" placeholder="Digite seu nome">
        <span id="nameError" class="error"></span>

        <label for="curiosity">Curiosidade:</label>
        <textarea id="curiosity" rows="4" placeholder="Escreva algo interessante..."></textarea>
        <span id="curiosityError" class="error"></span>

        <button type="submit">Enviar</button>
      </form>
    `
  };

  renderPage('home');

  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      renderPage(page);
    });
  });

  function renderPage(page) {
    content.innerHTML = templates[page];
    window.scrollTo(0, 0);
    if (page === 'form') initFormValidation();
  }

  function initFormValidation() {
    const form = document.getElementById('curiosityForm');
    const name = document.getElementById('name');
    const curiosity = document.getElementById('curiosity');
    const nameError = document.getElementById('nameError');
    const curiosityError = document.getElementById('curiosityError');

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      if (name.value.trim() === '') {
        nameError.textContent = 'Por favor, insira seu nome.';
        valid = false;
      } else {
        nameError.textContent = '';
      }

      if (curiosity.value.trim().length < 10) {
        curiosityError.textContent = 'A curiosidade deve ter pelo menos 10 caracteres.';
        valid = false;
      } else {
        curiosityError.textContent = '';
      }

      if (valid) {
        saveCuriosity(name.value, curiosity.value);
        form.reset();
        alert('Curiosidade enviada com sucesso!');
      }
    });
  }

  function saveCuriosity(name, curiosity) {
    const data = JSON.parse(localStorage.getItem('curiosities')) || [];
    data.push({ name, curiosity });
    localStorage.setItem('curiosities', JSON.stringify(data));
  }
});
