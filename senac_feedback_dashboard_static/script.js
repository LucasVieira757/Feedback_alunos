const feedbackItems = [
  {
    id: 1,
    date: '18/03/2026',
    type: 'Negativo',
    description: 'Dificuldade de acesso à plataforma no início do período.',
    image: ''
  },
  {
    id: 2,
    date: '12/03/2026',
    type: 'Positivo',
    description: 'Elogio ao suporte e acompanhamento do tutor.',
    image: 'https://placehold.co/700x420/243447/ffffff?text=Relato+2'
  },
  {
    id: 3,
    date: '09/03/2026',
    type: 'Negativo',
    description: 'Relato sobre lentidão e navegação confusa no ambiente.',
    image: 'https://placehold.co/700x420/22304a/ffffff?text=Relato+3'
  },
  {
    id: 4,
    date: '27/02/2026',
    type: 'Negativo',
    description: 'Mensagem com percepção de dificuldade para localizar atividades.',
    image: 'https://placehold.co/700x420/2a2f45/ffffff?text=Relato+4'
  },
  {
    id: 5,
    date: '20/02/2026',
    type: 'Positivo',
    description: 'Agradecimento pelo retorno rápido e clareza nas orientações.',
    image: 'https://placehold.co/700x420/202f39/ffffff?text=Relato+5'
  },
  {
    id: 6,
    date: '05/02/2026',
    type: 'Negativo',
    description: 'Percepção sobre instabilidade ao acessar conteúdos do curso.',
    image: 'https://placehold.co/700x420/2f2637/ffffff?text=Relato+6'
  }
];

const galleryGrid = document.getElementById('galleryGrid');
const detailImage = document.getElementById('detailImage');
const detailDate = document.getElementById('detailDate');
const detailType = document.getElementById('detailType');
const detailDescription = document.getElementById('detailDescription');

function getBadgeClass(type) {
  return type === 'Positivo' ? 'positive' : 'negative';
}

function renderGallery() {
  galleryGrid.innerHTML = '';

  feedbackItems.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'gallery-item';

    const imageHtml = item.image
      ? `<img class="gallery-thumb" src="${item.image}" alt="Imagem do relato ${item.id}">`
      : `<div class="gallery-thumb empty-thumb"></div>`;

    card.innerHTML = `
      ${imageHtml}
      <div class="gallery-content">
        <div class="gallery-meta">
          <span class="gallery-date">${item.date}</span>
          <span class="badge ${getBadgeClass(item.type)}">${item.type}</span>
        </div>
        <p class="gallery-description">${item.description}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('.gallery-item').forEach(el => el.classList.remove('active'));
      card.classList.add('active');
      updateDetail(item);
    });

    galleryGrid.appendChild(card);
  });
}

function updateDetail(item) {
  if (item.image) {
    detailImage.src = item.image;
    detailImage.style.display = 'block';
  } else {
    detailImage.removeAttribute('src');
    detailImage.style.display = 'none';
  }

  detailDate.textContent = item.date || '';
  detailType.textContent = item.type || '';
  detailType.className = `badge ${getBadgeClass(item.type)}`;
  detailDescription.textContent = item.description || '';
}

renderGallery();

// deixa o painel inicial em branco
detailImage.removeAttribute('src');
detailImage.style.display = 'none';
detailDate.textContent = '';
detailType.textContent = '';
detailType.className = 'badge neutral';
detailDescription.textContent = '';
