  // 1. Configuración de la ventana modal (Fancybox)
  Fancybox.bind('[data-fancybox="galeria-panzano"]', {
    Toolbar: {
      display: {
        left: ["infobar"],
        middle: [],
        right: ["zoom", "slideshow", "fullscreen", "close"],
      },
    },
    Images: {
      Panzoom: {
        maxScale: 3,
      },
    },
  });

// 1. Modo claro/oscuro
const themeToggle = document.getElementById('themeToggle');
const themeToggleIcon = document.getElementById('themeToggleIcon');
const savedTheme = localStorage.getItem('panzano-theme');

const setTheme = (isDark) => {
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Activar modo claro' : 'Activar modo oscuro');
  themeToggle.title = isDark ? 'Modo claro' : 'Modo oscuro';
  themeToggleIcon.textContent = isDark ? '🌙' : '☀️';
};

setTheme(savedTheme !== 'light');
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme !== 'dark';
  setTheme(isDark);
  localStorage.setItem('panzano-theme', isDark ? 'dark' : 'light');
});

// 2. Lógica para Expandir y Contraer la Galería
const loadMoreBtn = document.getElementById('loadMoreBtn');
const imagesPerLoad = 8; // Fotos a revelar por cada clic
const allGalleryLinks = Array.from(document.querySelectorAll('.gallery-grid a'));
const initialVisibleCount = window.matchMedia('(max-width: 768px)').matches ? 4 : 8;

const serviceDetails = {
  eventos: {
    title: 'Eventos',
    categories: [
      {
        title: 'Plato principal',
        items: [
          { name: 'Ñoquis', description: 'Ñoquis suaves acompañados de salsa y queso rallado.', image: 'imagenes/interfaces/ñoquis.png' },
          { name: 'Pizza de jamón crudo y rúcula', description: 'Pizza con mozzarella, jamón crudo y rúcula fresca.', image: 'imagenes/interfaces/pizza jamon crudo y rucula.png' },
          { name: 'Pizza de morrones', description: 'Pizza horneada con mozzarella y morrones asados.', image: 'imagenes/interfaces/pizza morrones.jpg' },
        ],
      },
      {
        title: 'Salados & finger food',
        items: [
      { name: 'Bocados crujientes', description: 'Chicken tenders individuales acompañados de salsas dip.', image: 'imagenes/interfaces/Bocados crujientes.png' },
      { name: 'Brusqueta Caprese', description: 'Mozzarella, tomate y albahaca fresca.', image: 'imagenes/interfaces/Bruzqueta capprese.png', cropImage: true },
      { name: 'Brusqueta de berenjena', description: 'Berenjenas escabechadas o pasta de vegetales.', image: 'imagenes/interfaces/Bruzqueta de berenjena.png' },
      { name: 'Brusqueta de jamón', description: 'Jamón crudo o serrano, rúcula y pan tostado.', image: 'imagenes/interfaces/Bruzqueta de jamon crudo.png' },
      { name: 'Brusqueta de tomate', description: 'Concassé de tomates frescos, ajo y albahaca.', image: 'imagenes/interfaces/Bruzqueta de tomate.png', cropImage: true },
      { name: 'Canastitas de jamón y queso', description: 'Pequeñas canastitas horneadas con relleno cremoso de jamón y queso.', image: 'imagenes/interfaces/canastitas de jamon y queso.png' },
      { name: 'Chipa', description: 'Bocados horneados de almidón de mandioca y queso, dorados por fuera y tiernos por dentro.', image: 'imagenes/interfaces/chipa.png' },
      { name: 'Pinchos Caprese', description: 'Brochetas de tomate cherry, mozzarella y albahaca, terminadas con un toque de oliva.', image: 'imagenes/interfaces/pincho capresse.jpg' },
      { name: 'Roles de berenjena', description: 'Berenjena grillada enrollada con relleno cremoso, acompañada de rúcula y tomates secos.', image: 'imagenes/interfaces/roles de berenjena.jpg' },
      { name: 'Sanguchitos de jamón y queso', description: 'Pan tierno relleno con jamón cocido y queso, en tamaño ideal para servir como finger food.', image: 'imagenes/interfaces/sanguchito de jamon y queso.png' },
      { name: 'Sanguchitos de miga Caprese', description: 'Sándwiches de miga rellenos con tomate, mozzarella y albahaca fresca.', image: 'imagenes/interfaces/sanguchito de miga capresse.png' },
      { name: 'Sanguchitos de miga de jamón y queso', description: 'Clásicos sándwiches de miga con jamón cocido y queso, preparados en tamaño individual.', image: 'imagenes/interfaces/sanguchito de miga jamon y queso.png' },
      { name: 'Sanguchitos de pastrón y pepinillo', description: 'Pastrón, pepinillos y hojas verdes en pan suave, con un contraste fresco y sabroso.', image: 'imagenes/interfaces/sanguchito de pastrone y pepinillo.png' },
      { name: 'Sanguchitos de rúcula y jamón crudo', description: 'Pan suave con jamón crudo, rúcula fresca y un toque cremoso.', image: 'imagenes/interfaces/sanguchito rucula y jamon crudo.png' },
        ],
      },
      {
        title: 'Mesa dulce & pastelería',
        items: [
          { name: 'Alfajores de maicena', description: 'Alfajorcitos de maicena rellenos de dulce de leche y coco rallado.', image: 'imagenes/interfaces/Alfajorcitos.jpg' },
          { name: 'Brownies', description: 'Brownies de chocolate con nuez, dulce de leche y merengue flameado.', image: 'imagenes/interfaces/brownie.jpg' },
          { name: 'Cheesecake', description: 'Cheesecake individual con cubierta de frutos rojos y crema chantilly.', image: 'imagenes/interfaces/cheesecake.png' },
          { name: 'Chocotorta', description: 'Squares de chocotorta elaborados con galletas de chocolate y dulce de leche.', image: 'imagenes/interfaces/chocotorta.jpg' },
          { name: 'Flan casero', description: 'Flan suave de huevo con caramelo, acompañado de dulce de leche.', image: 'imagenes/interfaces/flan.png' },
          { name: 'Lemon Pie', description: 'Tarta individual de crema de limón, base crocante y merengue flameado.', image: 'imagenes/interfaces/lemon pie.jpg' },
          { name: 'Medialunas', description: 'Medialunas de manteca.', image: 'imagenes/interfaces/medialunas.jpg' },
          { name: 'Muffins de chocolate', description: 'Muffins húmedos de chocolate con cobertura cremosa y granas.', image: 'imagenes/interfaces/muffins.png' },
          { name: 'Pinchos de fruta', description: 'Brochetas de frutilla, ananá y kiwi.' },
          { name: 'Pies de manzana', description: 'Bocados de masa crocante rellenos con manzana y un toque de canela.', image: 'imagenes/interfaces/pies de manzana.jpg' },
        ],
      },
    ],
  },
  viandas: {
    title: 'Viandas',
    categories: [
      {
        title: 'Sándwiches',
        items: [
          { name: 'Sándwich de semillas', description: 'Pan de semillas, bagel o ciabatta pequeño con relleno a elección.' },
          { name: 'Sándwiches salados', description: 'Sándwiches de miga o croissants rellenos de jamón y queso.' },
          { name: 'Sanguchitos de jamón y queso', description: 'Pan tierno relleno con jamón cocido y queso, en tamaño individual.', image: 'imagenes/interfaces/sanguchito de jamon y queso.png' },
          { name: 'Sanguchitos de miga Caprese', description: 'Sándwiches de miga rellenos con tomate, mozzarella y albahaca fresca.', image: 'imagenes/interfaces/sanguchito de miga capresse.png' },
          { name: 'Sanguchitos de miga de jamón y queso', description: 'Clásicos sándwiches de miga con jamón cocido y queso, preparados en tamaño individual.', image: 'imagenes/interfaces/sanguchito de miga jamon y queso.png' },
          { name: 'Sanguchitos de pastrón y pepinillo', description: 'Pastrón, pepinillos y hojas verdes en pan suave, con un contraste fresco y sabroso.', image: 'imagenes/interfaces/sanguchito de pastrone y pepinillo.png' },
          { name: 'Sanguchitos de rúcula y jamón crudo', description: 'Pan suave con jamón crudo, rúcula fresca y un toque cremoso.', image: 'imagenes/interfaces/sanguchito rucula y jamon crudo.png' },
        ],
      },
      {
        title: 'Bocados salados',
        items: [
          { name: 'Chipa', description: 'Bocados horneados de almidón de mandioca y queso, dorados por fuera y tiernos por dentro.', image: 'imagenes/interfaces/chipa.png' },
        ],
      },
      {
        title: 'Complementos y presentación',
        items: [
          { name: 'Alfajores de maicena', description: 'Alfajores de maicena rellenos de dulce de leche y coco, envasados individualmente.', image: 'imagenes/interfaces/Alfajorcitos.jpg' },
          { name: 'Bebida y branding', description: 'Bebida individual y tarjeta de bienvenida personalizada.' },
        ],
      },
    ],
  },
};

const serviceCards = document.querySelectorAll('.service-card');
const serviceModal = document.getElementById('serviceModal');
const serviceModalTitle = document.getElementById('serviceModalTitle');
const serviceModalDescription = document.getElementById('serviceModalDescription');
const serviceModalItems = document.getElementById('serviceModalItems');
const serviceModalCta = document.getElementById('serviceModalCta');
const serviceModalConfirm = document.getElementById('serviceModalConfirm');
const serviceModalClose = document.getElementById('serviceModalClose');
const serviceModalPrev = document.getElementById('serviceModalPrev');
const serviceModalNext = document.getElementById('serviceModalNext');
const contactSection = document.getElementById('contacto');
const contactLinks = document.querySelectorAll('a[href="#contacto"]');
const whatsappButton = document.getElementById('quickEventInquiryButton');
let currentServiceKey = 'eventos';
let currentCategoryIndex = 0;
let serviceModalSelectionMode = false;
let contactHighlightTimeout;
let whatsappBounceTimeout;

const highlightContactSection = (event) => {
  clearTimeout(whatsappBounceTimeout);
  whatsappButton.classList.remove('whatsapp-attention');
  void whatsappButton.offsetWidth;
  whatsappButton.classList.add('whatsapp-attention');
  whatsappBounceTimeout = setTimeout(() => {
    whatsappButton.classList.remove('whatsapp-attention');
  }, 4000);

  clearTimeout(contactHighlightTimeout);
  contactSection.classList.remove('contact-highlight');
  void contactSection.offsetWidth;
  contactSection.classList.add('contact-highlight');
  contactHighlightTimeout = setTimeout(() => {
    contactSection.classList.remove('contact-highlight');
    }, 4000);
};

const closeServiceModal = () => {
  const wasSelectionMode = serviceModalSelectionMode;
  serviceModal.classList.remove('is-open');
  serviceModal.classList.remove('is-selection-mode');
  serviceModal.setAttribute('aria-hidden', 'true');
  serviceModalSelectionMode = false;
  if (wasSelectionMode && eventPlannerModal.classList.contains('is-open')) {
    eventPlannerModal.removeAttribute('inert');
    eventPlannerModal.setAttribute('aria-hidden', 'false');
  }
  document.body.style.overflow = eventPlannerModal.classList.contains('is-open') ? 'hidden' : '';
  if (wasSelectionMode) {
    menuSelectionToggle.focus();
  }
};

const renderService = (serviceKey, categoryIndex = 0) => {
  const service = serviceDetails[serviceKey];
  if (!service) return;

  const categories = service.categories || [{ title: service.title, items: service.items }];
  const category = categories[categoryIndex];
  if (!category) return;

  serviceModalTitle.textContent = service.title;
  serviceModalDescription.textContent = serviceModalSelectionMode
    ? 'Marcá las comidas que querés incluir en tu propuesta.'
    : service.description;
  const categorySection = document.createElement('section');
  categorySection.className = 'service-modal-category';
  const categoryTitle = document.createElement('h3');
  categoryTitle.className = 'service-modal-category-title';
  categoryTitle.textContent = category.title;
  categorySection.appendChild(categoryTitle);

  const rows = category.items.map((item) => {
      const row = document.createElement('article');
      row.className = 'service-modal-item';
      const media = document.createElement('div');
      media.className = 'service-modal-item-media';
      media.setAttribute('aria-label', item.image ? `Imagen de ${item.name}` : `Espacio para imagen de ${item.name}`);

      if (item.image) {
        media.classList.add('has-image');
        if (item.cropImage) media.classList.add('crop-image');
        const image = document.createElement('img');
        image.src = item.image;
        image.alt = item.name;
        media.appendChild(image);
      } else {
        media.innerHTML = '<span>Imagen</span>';
      }

      const copy = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = item.name;
      const description = document.createElement('p');
      description.textContent = item.description || '';
      copy.append(title, description);
      row.append(media, copy);

      if (serviceModalSelectionMode) {
        row.classList.add('is-selectable');
        const selectButton = document.createElement('button');
        const isSelected = selectedFoods.has(item.name);
        selectButton.type = 'button';
        selectButton.className = 'service-menu-select';
        selectButton.setAttribute('aria-pressed', String(isSelected));
        selectButton.setAttribute('aria-label', `${isSelected ? 'Quitar' : 'Incluir'} ${item.name}`);

        const indicator = document.createElement('span');
        indicator.setAttribute('aria-hidden', 'true');
        indicator.textContent = isSelected ? '✓' : '+';
        selectButton.appendChild(indicator);
        row.classList.toggle('is-selected', isSelected);
        const toggleFoodSelection = () => {
          const willSelect = !selectedFoods.has(item.name);
          if (willSelect) {
            selectedFoods.add(item.name);
          } else {
            selectedFoods.delete(item.name);
          }
          row.classList.toggle('is-selected', willSelect);
          selectButton.setAttribute('aria-pressed', String(willSelect));
          selectButton.setAttribute('aria-label', `${willSelect ? 'Quitar' : 'Incluir'} ${item.name}`);
          indicator.textContent = willSelect ? '✓' : '+';
          updateMenuSelectionSummary();
          menuSelectionHint.textContent = 'Elegí al menos una opción del menú.';
        };
        row.addEventListener('click', (event) => {
          if (event.target.closest('button')) return;
          toggleFoodSelection();
        });
        selectButton.addEventListener('click', (event) => {
          event.stopPropagation();
          toggleFoodSelection();
        });
        row.appendChild(selectButton);
      }

      return row;
  });
  categorySection.append(...rows);
  serviceModalItems.replaceChildren(categorySection);
  serviceModalPrev.hidden = categoryIndex === 0;
  serviceModalNext.hidden = categoryIndex === categories.length - 1;
};

const openServiceModal = (serviceKey, selectionMode = false) => {
  currentServiceKey = serviceKey;
  currentCategoryIndex = 0;
  serviceModalSelectionMode = selectionMode;
  serviceModal.classList.toggle('is-selection-mode', selectionMode);
  serviceModalCta.hidden = selectionMode;
  serviceModalConfirm.hidden = !selectionMode;
  renderService(currentServiceKey, currentCategoryIndex);
  serviceModal.classList.add('is-open');
  serviceModal.setAttribute('aria-hidden', 'false');
  if (selectionMode) {
    eventPlannerModal.setAttribute('inert', '');
    eventPlannerModal.setAttribute('aria-hidden', 'true');
  }
  document.body.style.overflow = 'hidden';
  serviceModalClose.focus();
};

const showAdjacentService = (direction) => {
  const categories = serviceDetails[currentServiceKey].categories || [{ title: '', items: serviceDetails[currentServiceKey].items }];
  const nextIndex = currentCategoryIndex + direction;
  if (nextIndex < 0 || nextIndex >= categories.length) return;

  currentCategoryIndex = nextIndex;
  renderService(currentServiceKey, currentCategoryIndex);
};

serviceCards.forEach((card) => {
  card.addEventListener('click', () => openServiceModal(card.dataset.service));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openServiceModal(card.dataset.service);
    }
  });
});

serviceModalClose.addEventListener('click', closeServiceModal);
serviceModalCta.addEventListener('click', closeServiceModal);
serviceModalConfirm.addEventListener('click', closeServiceModal);
serviceModalPrev.addEventListener('click', () => showAdjacentService(-1));
serviceModalNext.addEventListener('click', () => showAdjacentService(1));
contactLinks.forEach((link) => link.addEventListener('click', highlightContactSection));
serviceModal.addEventListener('click', (event) => {
  if (event.target === serviceModal) closeServiceModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && serviceModal.classList.contains('is-open')) {
    closeServiceModal();
    return;
  }
  if (event.key === 'Escape' && eventPlannerModal.classList.contains('is-open')) {
    closeEventPlanner();
  }
  if (event.key === 'Tab' && serviceModalSelectionMode) {
    const focusableElements = serviceModal.querySelectorAll('button:not([hidden]), input:not([hidden]), a[href]:not([hidden])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
    return;
  }
  if (event.key === 'Tab' && eventPlannerModal.classList.contains('is-open')) {
    const focusableElements = Array.from(eventPlanner.querySelectorAll('button:not([hidden]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'))
      .filter((element) => !element.closest('[hidden]'));
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
  if (event.key === 'ArrowLeft' && serviceModal.classList.contains('is-open')) {
    showAdjacentService(-1);
  }
  if (event.key === 'ArrowRight' && serviceModal.classList.contains('is-open')) {
    showAdjacentService(1);
  }
});

allGalleryLinks.forEach((link, index) => {
  if (index >= initialVisibleCount) {
    link.classList.add('hidden-img');
  }
});

loadMoreBtn.addEventListener('click', () => {
  const hiddenImages = document.querySelectorAll('.gallery-grid a.hidden-img');

      // SI EL BOTÓN DICE "VER MENOS": Contrae la galería al estado inicial
  if (loadMoreBtn.textContent === 'Ver menos') {
    allGalleryLinks.forEach((link, index) => {
      if (index >= initialVisibleCount) {
        link.classList.add('hidden-img');
      }
    });

        // Cambia el texto del botón y hace scroll suave de regreso al inicio de la galería
    loadMoreBtn.textContent = 'Ver más fotos';
    document.getElementById('galeria').scrollIntoView({ behavior: 'smooth' });
    return;
  }

      // SI EL BOTÓN DICE "VER MÁS FOTOS": Muestra el siguiente lote de imágenes
  for (let i = 0; i < imagesPerLoad && i < hiddenImages.length; i++) {
    hiddenImages[i].classList.remove('hidden-img');
  }

      // Si ya se mostraron todas las imágenes, cambia la función del botón a "Ver menos"
  if (document.querySelectorAll('.gallery-grid a.hidden-img').length === 0) {
    loadMoreBtn.textContent = 'Ver menos';
  }
});

// 3. Planificación de la fecha del evento
const eventPlanner = document.getElementById('eventPlanner');
const eventDate = document.getElementById('eventDate');
const quickEventInquiry = document.getElementById('quickEventInquiry');
const quickEventDate = document.getElementById('quickEventDate');
const quickEventCalendarButton = document.getElementById('quickEventCalendarButton');
const guestCount = document.getElementById('guestCount');
const eventPlannerModal = document.getElementById('eventPlannerModal');
const eventPlannerTitle = document.getElementById('eventPlannerTitle');
const eventPlannerDescription = document.getElementById('eventPlannerDescription');
const plannerService = document.getElementById('plannerService');
const eventDateLabel = document.getElementById('eventDateLabel');
const eventTimeFields = document.getElementById('eventTimeFields');
const eventStartTime = document.getElementById('eventStartTime');
const eventEndTime = document.getElementById('eventEndTime');
const guestCountLabel = document.getElementById('guestCountLabel');
const eventTypeField = document.getElementById('eventTypeField');
const mealTimesField = document.getElementById('mealTimesField');
const mealTimeOptions = eventPlanner.querySelectorAll('.meal-time-option');
const selectedMealTimes = new Set();
const eventLocation = document.getElementById('eventLocation');
const eventLocationLabel = document.getElementById('eventLocationLabel');
const eventDetails = document.getElementById('eventDetails');
const eventDetailsLabel = document.getElementById('eventDetailsLabel');
const eventPlannerSubmit = document.getElementById('eventPlannerSubmit');
const menuSelectionHint = document.getElementById('menuSelectionHint');
const menuSelectionToggle = document.getElementById('menuSelectionToggle');
const menuSelectionSummary = document.getElementById('menuSelectionSummary');
const menuSelectionPreview = document.getElementById('menuSelectionPreview');
const eventBeverageField = document.getElementById('eventBeverageField');
const beverageMenu = document.getElementById('beverageMenu');
const beverageSelectionGrid = document.getElementById('beverageSelectionGrid');
const beverageSelectionHint = document.getElementById('beverageSelectionHint');
const beverageSelectionHintText = document.getElementById('beverageSelectionHintText');
const beverageRequiredMarker = document.getElementById('beverageRequiredMarker');
const beverageServiceOptions = eventPlanner.querySelectorAll('input[name="beverageService"]');
const openEventPlannerButtons = document.querySelectorAll('.open-event-planner');
const closeEventPlannerButton = document.getElementById('closeEventPlanner');
const cancelEventPlannerButton = document.getElementById('cancelEventPlanner');
const whatsappNumber = '5491124750836';
let eventPlannerOpener;
const selectedFoods = new Set();
const selectedBeverages = new Set();
const beverageItems = [
  { name: 'Coca-Cola', icon: '🥤' },
  { name: 'Coca-Cola Zero', icon: '🥤' },
  { name: 'Sprite', icon: '🥤' },
  { name: 'Agua', icon: '💧' },
];

const setEventDateMinimum = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const minimumDate = `${year}-${month}-${day}`;
  eventDate.min = minimumDate;
  quickEventDate.min = minimumDate;
};

const updateMenuSelectionSummary = () => {
  const selectedCount = selectedFoods.size;
  if (selectedCount === 0) {
    menuSelectionSummary.textContent = 'Todavía no seleccionaste comidas.';
  } else {
    menuSelectionSummary.textContent = `${selectedCount} ${selectedCount === 1 ? 'opción seleccionada' : 'opciones seleccionadas'}`;
  }
  const selectedItems = Array.from(selectedFoods, (name) => {
    const item = document.createElement('li');
    item.textContent = name;
    return item;
  });
  menuSelectionPreview.replaceChildren(...selectedItems);
  menuSelectionPreview.hidden = selectedCount === 0;
};

const openMenuSelection = () => {
  openServiceModal(plannerService.value === 'Viandas' ? 'viandas' : 'eventos', true);
};

const updatePlannerToggleStyles = (options) => {
  options.forEach((option) => {
    option.closest('.planner-toggle-option').classList.toggle('is-selected', option.checked);
  });
};

const renderBeverageSelection = () => {
  selectedBeverages.clear();
  beverageSelectionGrid.replaceChildren(...beverageItems.map((item) => {
    const selectButton = document.createElement('button');
    selectButton.type = 'button';
    selectButton.className = 'beverage-choice';
    selectButton.setAttribute('aria-pressed', 'false');
    selectButton.setAttribute('aria-label', `Incluir ${item.name}`);

    const icon = document.createElement('span');
    icon.className = 'beverage-choice-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = item.icon;

    const name = document.createElement('span');
    name.className = 'beverage-choice-name';
    name.textContent = item.name;

    const indicator = document.createElement('span');
    indicator.className = 'beverage-choice-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    indicator.textContent = '+';

    selectButton.append(icon, name, indicator);
    selectButton.addEventListener('click', () => {
      if (selectedBeverages.has(item.name)) {
        selectedBeverages.delete(item.name);
        selectButton.classList.remove('is-selected');
        selectButton.setAttribute('aria-pressed', 'false');
        indicator.textContent = '+';
      } else {
        selectedBeverages.add(item.name);
        selectButton.classList.add('is-selected');
        selectButton.setAttribute('aria-pressed', 'true');
        indicator.textContent = '✓';
      }
    });

    return selectButton;
  }));
};

// Un único estado (selectedMealTimes) manda sobre el aspecto de los botones
const renderMealTimes = () => {
  mealTimeOptions.forEach((option) => {
    const isSelected = selectedMealTimes.has(option.dataset.meal);
    option.classList.toggle('is-selected', isSelected);
    option.setAttribute('aria-pressed', String(isSelected));
  });
};

const openEventPlanner = (plannerType = 'eventos') => {
  eventPlannerOpener = document.activeElement;
  eventPlanner.reset();
  selectedMealTimes.clear();
  selectedFoods.clear();
  selectedBeverages.clear();
  setEventDateMinimum();
  const isViandas = plannerType === 'viandas';

  eventPlannerTitle.textContent = isViandas ? 'Consultá por viandas' : 'Planificá tu evento';
  eventPlannerDescription.textContent = isViandas
    ? 'Completá la fecha de entrega y la cantidad aproximada para recibir una propuesta por WhatsApp.'
    : 'Completá estos datos y te contactamos por WhatsApp con una propuesta.';
  eventDateLabel.textContent = isViandas ? 'Fecha de entrega' : 'Fecha del evento';
  eventTimeFields.hidden = isViandas;
  eventStartTime.disabled = isViandas;
  eventStartTime.required = !isViandas;
  eventEndTime.disabled = isViandas;
  eventEndTime.required = !isViandas;
  eventStartTime.setCustomValidity('');
  eventEndTime.setCustomValidity('');
  guestCountLabel.textContent = isViandas ? 'Cantidad de viandas' : 'Cantidad de comensales';
  eventTypeField.hidden = isViandas;
  mealTimesField.hidden = isViandas;
  eventBeverageField.hidden = isViandas;
  eventLocationLabel.textContent = isViandas ? 'Lugar o dirección de entrega' : 'Localidad o lugar del evento';
  eventDetailsLabel.textContent = isViandas
    ? 'Opciones preferidas, horarios o restricciones alimentarias'
    : 'Detalles, preferencias o restricciones alimentarias';
  guestCount.placeholder = isViandas ? 'Ej.: 25' : 'Ej.: 80';
  eventPlannerSubmit.textContent = 'Solicitar propuesta por WhatsApp';
  plannerService.value = isViandas ? 'Viandas' : 'Eventos';
  menuSelectionHint.textContent = 'Elegí al menos una opción del menú.';
  updateMenuSelectionSummary();
  renderBeverageSelection();
  beverageMenu.hidden = true;
  beverageRequiredMarker.hidden = true;
  updatePlannerToggleStyles(beverageServiceOptions);
  renderMealTimes();

  eventPlannerModal.removeAttribute('inert');
  eventPlannerModal.classList.add('is-open');
  eventPlannerModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  eventPlannerTitle.focus();
};

const closeEventPlanner = () => {
  if (serviceModalSelectionMode) closeServiceModal();
  eventPlannerModal.classList.remove('is-open');
  eventPlannerModal.setAttribute('aria-hidden', 'true');
  eventPlannerModal.setAttribute('inert', '');
  document.body.style.overflow = '';
  if (eventPlannerOpener) eventPlannerOpener.focus();
};

setEventDateMinimum();
window.addEventListener('focus', setEventDateMinimum);

quickEventCalendarButton.addEventListener('click', () => {
  if (typeof quickEventDate.showPicker === 'function') {
    quickEventDate.showPicker();
    return;
  }

  quickEventDate.focus();
  quickEventDate.click();
});

openEventPlannerButtons.forEach((button) => button.addEventListener('click', (event) => {
  event.stopPropagation();
  openEventPlanner(button.dataset.planner);
}));

openEventPlannerButtons.forEach((button) => {
  const card = button.closest('.service-card');
  if (!card) return;

  button.addEventListener('mouseenter', () => card.classList.add('is-button-hover'));
  button.addEventListener('mouseleave', () => card.classList.remove('is-button-hover'));
});

menuSelectionToggle.addEventListener('click', openMenuSelection);
mealTimeOptions.forEach((option) => option.addEventListener('click', () => {
  const meal = option.dataset.meal;
  if (selectedMealTimes.has(meal)) {
    selectedMealTimes.delete(meal);
  } else {
    selectedMealTimes.add(meal);
  }
  renderMealTimes();
}));

const validateEventTimes = () => {
  eventEndTime.setCustomValidity('');
  if (!eventTimeFields.hidden && eventStartTime.value && eventEndTime.value
      && eventStartTime.value === eventEndTime.value) {
    eventEndTime.setCustomValidity('La hora de cierre debe ser distinta de la hora de inicio.');
  }
};

eventStartTime.addEventListener('input', validateEventTimes);
eventEndTime.addEventListener('input', validateEventTimes);
beverageServiceOptions.forEach((option) => option.addEventListener('change', () => {
  updatePlannerToggleStyles(beverageServiceOptions);
  const wantsBeverages = option.value === 'yes' && option.checked;
  beverageMenu.hidden = !wantsBeverages;
  if (!wantsBeverages) {
    beverageRequiredMarker.hidden = true;
    selectedBeverages.clear();
    renderBeverageSelection();
    return;
  }
  beverageRequiredMarker.hidden = false;
  beverageSelectionHintText.textContent = 'Elegí qué bebidas querés incluir en la propuesta.';
}));
closeEventPlannerButton.addEventListener('click', closeEventPlanner);
cancelEventPlannerButton.addEventListener('click', closeEventPlanner);
eventPlannerModal.addEventListener('click', (event) => {
  if (event.target === eventPlannerModal) closeEventPlanner();
});

quickEventInquiry.addEventListener('submit', (event) => {
  event.preventDefault();
  setEventDateMinimum();

  if (!quickEventInquiry.reportValidity()) return;

  let formattedDate = '';
  if (quickEventDate.value) {
    const [year, month, day] = quickEventDate.value.split('-').map(Number);
    formattedDate = new Date(year, month - 1, day).toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  const message = `Hola, quisiera solicitar información y una cotización para un evento${formattedDate ? ` el ${formattedDate}` : ''}. ¿Me podrían brindar más detalles? Gracias.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

eventPlanner.addEventListener('submit', (event) => {
  event.preventDefault();
  setEventDateMinimum();

  validateEventTimes();
  if (!eventPlanner.reportValidity()) return;
  if (selectedFoods.size === 0) {
    menuSelectionHint.textContent = 'Seleccioná al menos una comida para solicitar la propuesta.';
    openMenuSelection();
    return;
  }

  const formData = new FormData(eventPlanner);
  const plannerType = formData.get('plannerService');
  const wantsBeverages = formData.get('beverageService') === 'yes';
  if (plannerType === 'Eventos' && wantsBeverages && selectedBeverages.size === 0) {
    beverageSelectionHintText.textContent = 'Seleccioná al menos una bebida o marcá “No”.';
    beverageSelectionHint.focus();
    beverageMenu.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const [year, month, day] = eventDate.value.split('-').map(Number);
  const formattedDate = new Date(year, month - 1, day).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const guests = formData.get('guestCount');
  const eventType = formData.get('eventType') || 'A definir';
  const mealTimes = Array.from(mealTimeOptions, (option) => option.dataset.meal)
    .filter((meal) => selectedMealTimes.has(meal));
  const eventLocation = formData.get('eventLocation');
  const eventDetails = formData.get('eventDetails');
  const optionalDetails = [
    eventDetails ? `Detalles y restricciones: ${eventDetails}` : '',
  ].filter(Boolean);
  const selectedMenuText = selectedFoods.size
    ? Array.from(selectedFoods).map((name) => `- ${name}`)
    : [];
  const message = [
    plannerType === 'Viandas'
      ? 'Hola, quisiera consultar por viandas.'
      : 'Hola, quisiera consultar por un evento.',
    `${plannerType === 'Viandas' ? 'Fecha de entrega' : 'Fecha'}: ${formattedDate}`,
    ...(plannerType === 'Viandas' ? [] : [
      `Hora de inicio: ${formData.get('eventStartTime')}`,
      `Hora de cierre: ${formData.get('eventEndTime')}`,
    ]),
    `${plannerType === 'Viandas' ? 'Cantidad de viandas' : 'Cantidad de comensales'}: ${guests}`,
    `Lugar o dirección: ${eventLocation}`,
    ...(plannerType === 'Viandas' ? [] : [
      `Momento/s del servicio: ${mealTimes.length ? mealTimes.join(', ') : 'A definir'}`,
    ]),
    ...(plannerType === 'Viandas' ? [] : [
      `Tipo de evento: ${eventType}`,
      `Servicio de bebidas: ${wantsBeverages ? 'Sí' : 'No'}`,
      ...(wantsBeverages
        ? ['Bebidas seleccionadas:', ...Array.from(selectedBeverages).map((name) => `- ${name}`)]
        : []),
    ]),
    'Comidas seleccionadas:',
    ...selectedMenuText,
    ...optionalDetails,
    'Gracias.',
  ].join('\n');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  eventPlanner.reset();
  closeEventPlanner();
});

// 3. Navegación rápida al salir de la portada
const hero = document.querySelector('.hero');
const quickNav = document.getElementById('quickNav');
const quickNavToggle = document.getElementById('quickNavToggle');
const quickNavLinks = document.getElementById('quickNavLinks');
const quickNavIcon = quickNavToggle.querySelector('.quick-nav-icon');

if (window.matchMedia('(max-width: 768px)').matches) {
  quickNav.classList.add('is-collapsed');
  quickNavToggle.setAttribute('aria-expanded', 'false');
  quickNavIcon.textContent = '▼';
}

const updateQuickNav = () => {
  const shouldShow = window.scrollY > hero.offsetHeight - 120;
  quickNav.classList.toggle('is-visible', shouldShow);
};

quickNavToggle.addEventListener('click', () => {
  const isCollapsed = quickNav.classList.toggle('is-collapsed');
  quickNavToggle.setAttribute('aria-expanded', String(!isCollapsed));
  quickNavIcon.textContent = isCollapsed ? '▼' : '▲';
});

quickNavLinks.addEventListener('click', () => {
  quickNav.classList.remove('is-collapsed');
  quickNavToggle.setAttribute('aria-expanded', 'true');
  quickNavIcon.textContent = '▲';
});

window.addEventListener('scroll', updateQuickNav, { passive: true });
updateQuickNav();