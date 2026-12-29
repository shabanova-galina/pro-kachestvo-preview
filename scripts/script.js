const servicesData = {
  painting: {
    title: 'Малярные работы',
    images: [
      './images/painting-1.webp',
      './images/painting-2.webp',
      './images/painting-3.webp',
      './images/painting-4.webp',
      './images/painting-5.webp',
      './images/painting-6.webp'
    ],
    description: 'Подготовка стен под покраску и обои, выравнивание поверхностей, нанесение декоративных покрытий.'
  },
  engineering: {
    title: 'Инженерные работы',
    images: [
      './images/engineering-1.webp'
    ],
    description: 'Монтаж систем электроснабжения, водоснабжения, отопления.'
  },
  tiles: {
    title: 'Кафель',
    images: [
      './images/tile-1.webp'
    ],
    description: 'Укладка керамогранита, керамической плитки, керлита, малоформатной плитки.'
  },
  flooring: {
    title: 'Напольные покрытия',
    images: [
      './images/flooring-1.webp',
      './images/flooring-2.webp',
      './images/flooring-3.webp',
      './images/flooring-4.webp',
      './images/flooring-5.webp'
    ],
    description: 'Укладка инженерной доски, паркета, кварцвинила и ламината.'
  },
  moldings: {
    title: 'Молдинги. Галтели. Пилястры',
    images: [
      './images/moldings-1.webp',
      './images/moldings-2.webp',
      './images/moldings-3.webp',
      './images/moldings-4.webp',
      './images/moldings-5.webp',
      './images/moldings-6.webp'
    ],
    description: 'Монтаж молдингов, карнизов и плинтусов любой сложности. Используемые материалы - полиуретан, гипс, дюрополимер.'
  }
};

const modal = document.getElementById('service-modal');
const slider = modal.querySelector('.modal-slider');
const modalImage = document.getElementById('modal-image');
const modalDescription = document.getElementById('modal-description');
const closeButton = modal.querySelector('.modal-close');
const prevButton = modal.querySelector('.slider-btn-prev');
const nextButton = modal.querySelector('.slider-btn-next');
const serviceButtons = document.querySelectorAll('.service-button');

let currentImages = [];
let currentIndex = 0;

function updateSlide() {
  modalImage.src = currentImages[currentIndex];
  modalImage.alt = `Фото примера работ ${currentIndex + 1}`;
}

serviceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const serviceKey = button.dataset.service;
    const data = servicesData[serviceKey];

    if (data) {
      modalDescription.textContent = data.description;
      currentImages = data.images;
      currentIndex = 0;

      if (currentImages.length > 0) {
        slider.style.display = 'flex';
        const hasMultiple = currentImages.length > 1;
        prevButton.style.display = hasMultiple ? 'flex' : 'none';
        nextButton.style.display = hasMultiple ? 'flex' : 'none';
        updateSlide();
      } else {
        slider.style.display = 'none';
      }

      modal.showModal();
    }
  });
});

prevButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  updateSlide();
});

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updateSlide();
});

document.addEventListener('keydown', (event) => {
  if (!modal.open || currentImages.length <= 1) return;

  if (event.key === 'ArrowLeft') {
    prevButton.click();
  } else if (event.key === 'ArrowRight') {
    nextButton.click();
  }
});

closeButton.addEventListener('click', () => {
  modal.close();
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

// Очищаем картинку при любом способе закрытия (крестик, клик по фону или клавиша Esc)
modal.addEventListener('close', () => {
  modalImage.removeAttribute('src');
});

// Фоновая предзагрузка всех добавленных фотографий
window.addEventListener('load', () => {
  Object.values(servicesData).forEach((service) => {
    service.images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  });
});