document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.menu-carousel');
  const btnLeft = document.querySelector('.carousel-btn.left');
  const btnRight = document.querySelector('.carousel-btn.right');
  
  // Define o quanto rolar. Você pode ajustar esse valor.
  const scrollAmount = 400; 

  // --- BOTÃO DIREITA (>) ---
  btnRight.addEventListener('click', () => {
    // Calcula o ponto máximo de scroll
    // (Largura Total - Largura Visível)
    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;

    // Verifica se estamos perto do fim (com uma margem de 1px para garantir)
    if (carousel.scrollLeft >= (maxScrollLeft - 1)) {
      // Se sim, volta ao início
      carousel.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
    } else {
      // Se não, rola normalmente
      carousel.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  });

  // --- BOTÃO ESQUERDA (<) ---
  btnLeft.addEventListener('click', () => {
    // Verifica se estamos no início
    if (carousel.scrollLeft <= 0) {
      // Se sim, pula para o fim
      carousel.scrollTo({
        left: carousel.scrollWidth,
        behavior: 'smooth'
      });
    } else {
      // Se não, rola normalmente
      carousel.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    }
  });
});

// === LÓGICA DO CARRINHO ===

// 1. Selecionar os elementos
const cartDrawer = document.getElementById('cartDrawer');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const subtotalElement = document.getElementById('subtotal');
const menuItems = document.querySelectorAll('.menu-item'); // Seus produtos

let cart = []; // Array para guardar os itens

// 2. Abrir e Fechar o Carrinho
openCartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
});

// 3. Adicionar itens ao clicar no produto
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        // Pegar informações do produto clicado
        const name = item.querySelector('h3').innerText;
        const priceText = item.querySelector('.price').innerText;
        // Transformar "R$ 8,00" em número (8.00)
        const price = parseFloat(priceText.replace('R$ ', '').replace(',', '.'));

        addToCart(name, price);
        cartDrawer.classList.add('open'); // Abre o carrinho automaticamente
    });
    
    // Adiciona estilo de cursor para indicar que é clicável
    item.style.cursor = "pointer";
});

// Função para adicionar ao array e atualizar a tela
function addToCart(name, price) {
    cart.push({ name, price });
    updateCartDisplay();
}

// Função para remover item
function removeFromCart(index) {
    cart.splice(index, 1); // Remove 1 item na posição index
    updateCartDisplay();
}

// Função para atualizar o HTML do carrinho
function updateCartDisplay() {
    // Limpa a lista atual
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>${item.name}</div>
            <div>
                R$ ${item.price.toFixed(2).replace('.', ',')}
                <span class="cart-item-remove" onclick="removeFromCart(${index})">×</span>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    // Atualiza o total
    subtotalElement.innerText = total.toFixed(2).replace('.', ',');
}

// === FINALIZAR COMPRA ===
const checkoutBtn = document.getElementById('checkoutBtn');

checkoutBtn.addEventListener('click', () => {
    
    // VERIFICA SE O CARRINHO ESTÁ VAZIO
    if (cart.length === 0) {
        Swal.fire({
            title: 'Ops! 😿',
            text: 'Seu carrinho está vazio! Adicione gatinhos... digo, cafés!',
            icon: 'warning',
            confirmButtonText: 'Ir para o Cardápio',
            confirmButtonColor: '#A06F53', // Marrom da sua marca
            background: '#fdfbf7',         // Fundo clarinho
            color: '#5a4636'               // Texto marrom escuro
        }).then((result) => {
            // Se a pessoa clicar no botão, leva ela para as comidas
            if (result.isConfirmed) {
                // Fecha a gaveta do carrinho
                cartDrawer.classList.remove('open');
                // Rola até o cardápio
                window.location.href = '#cardapio';
            }
        });
        return;
    }

    // SE TIVER ITENS, SEGUE O FLUXO NORMAL...
    localStorage.setItem('nekoCart', JSON.stringify(cart));
    window.location.href = 'checkout.html';
});

// --- CÓDIGO DO SLIDER DE GATOS ---
  
  // 1. Capturar os elementos
  const gatoSlides = document.querySelectorAll('.gato-slide');
  const gatoBtnLeft = document.querySelector('.gato-btn.left');
  const gatoBtnRight = document.querySelector('.gato-btn.right');
  
  // 2. Definir o slide inicial
  let currentGatoSlide = 0;

  // 3. Função para mostrar o slide
  function showGatoSlide(index) {
    // Esconde todos os slides
    gatoSlides.forEach(slide => {
      slide.classList.remove('active');
    });
    
    // Mostra o slide do 'index' (número) que a gente quer
    gatoSlides[index].classList.add('active');
  }

  // 4. Evento do Botão Direito
  gatoBtnRight.addEventListener('click', () => {
    // Tira o 'active' do slide atual
    gatoSlides[currentGatoSlide].classList.remove('active');
    
    // Avança o contador
    currentGatoSlide++;
    
    // Verifica se chegamos no fim (Loop)
    if (currentGatoSlide >= gatoSlides.length) {
      currentGatoSlide = 0; // Volta para o primeiro
    }
    
    // Mostra o novo slide
    gatoSlides[currentGatoSlide].classList.add('active');
  });

  // 5. Evento do Botão Esquerdo
  gatoBtnLeft.addEventListener('click', () => {
    // Tira o 'active' do slide atual
    gatoSlides[currentGatoSlide].classList.remove('active');
    
    // Diminui o contador
    currentGatoSlide--;
    
    // Verifica se chegamos no começo (Loop)
    if (currentGatoSlide < 0) {
      currentGatoSlide = gatoSlides.length - 1; // Vai para o último
    }
    
    // Mostra o novo slide
    gatoSlides[currentGatoSlide].classList.add('active');
  });

// === MENU MOBILE ===
const menuBtn = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-links');

// 1. Abrir/Fechar ao clicar no botão (Risquinhos)
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
    });
}

// 2. Fechar ao clicar em um link (Para ir até a seção)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// 3. NOVO: Fechar ao clicar FORA do menu
document.addEventListener('click', (event) => {
    // Verifica se o menu está aberto
    const isMenuOpen = navList.classList.contains('active');
    
    // Verifica se o clique foi DENTRO do menu ou DENTRO do botão
    const clickedInsideMenu = navList.contains(event.target);
    const clickedOnButton = menuBtn.contains(event.target);

    // Se estiver aberto E o clique NÃO foi no menu E NEM no botão...
    if (isMenuOpen && !clickedInsideMenu && !clickedOnButton) {
        navList.classList.remove('active'); // ...então fecha!
    }
});