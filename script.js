// Produtos Natalinos com emojis distintos
const products = [
  { name: 'Árvore de Natal', emoji: '🎄', oldPrice: '150', newPrice: '99', discount: '34%' },
  { name: 'Bolas Natalinas', emoji: '🎁', oldPrice: '80', newPrice: '49', discount: '38%' },
  { name: 'Guirlanda Decorativa', emoji: '🌟', oldPrice: '60', newPrice: '35', discount: '42%' },
  { name: 'Meias de Natal', emoji: '🧦', oldPrice: '25', newPrice: '15', discount: '40%' },
];

const productsGrid = document.querySelector('.products-grid');

products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-image">${product.emoji}</div>
    <div class="discount-badge">${product.discount}</div>
    <div class="product-info">
      <h3 class="product-name">${product.name} ${product.emoji}</h3>
      <div class="price-container">
        <span class="old-price">R$ ${product.oldPrice}</span>
        <span class="new-price">R$ ${product.newPrice}</span>
      </div>
      <button class="buy-button">Comprar</button>
    </div>
  `;
  productsGrid.appendChild(card);
});

// Contador regressivo de Natal (exemplo: 25 de dezembro deste ano)
function countdown() {
  const now = new Date();
  const year = now.getFullYear();
  const christmas = new Date(`December 25, ${year} 00:00:00`);
  const diff = christmas - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days.toString().padStart(2, '0');
  document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
  document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
  document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

setInterval(countdown, 1000);
countdown();

// Canvas de neve
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const snowflakes = [];
for(let i=0;i<200;i++){
  snowflakes.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*4+1,
    d: Math.random()*1
  });
}

function drawSnow(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = 'white';
  ctx.beginPath();
  for(let i=0;i<snowflakes.length;i++){
    const f = snowflakes[i];
    ctx.moveTo(f.x,f.y);
    ctx.arc(f.x,f.y,f.r,0,Math.PI*2,true);
  }
  ctx.fill();
  moveSnow();
}

let angle = 0;
function moveSnow(){
  angle += 0.01;
  for(let i=0;i<snowflakes.length;i++){
    const f = snowflakes[i];
    f.y += Math.pow(f.d,2)+1;
    f.x += Math.sin(angle)*2;

    if(f.y>canvas.height){
      f.y = -f.r;
      f.x = Math.random()*canvas.width;
    }
  }
}

setInterval(drawSnow, 30);
window.addEventListener('resize',()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
