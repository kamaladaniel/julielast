const swiper = new Swiper('.sub-container', {
  // Optional parameters
  loop: true,
  spaceBetween:25,
  speed:1200,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay:3000.
  },
//   // responsive breaks
//   breakpoints: {
//     0:{
//         slidesPerView: 1
//     },
//     768:{
//         slidesPerView: 2
//     },
//     1024:{
//         slidesPerView: 3
//     }
//   }

});



  const counters = document.querySelectorAll('.impact-number');

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText.replace(/,/g, '');
      const increment = Math.ceil(target / 100);

      if (current < target) {
        counter.innerText = (current + increment).toLocaleString();
        setTimeout(updateCount, 25);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateCount();
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(counter);
  });


// Select DOM elements
const amountButtons = document.querySelectorAll('.amount-btn');

const customAmount = document.getElementById('customAmount');
const donateBtn = document.getElementById('donateBtn');

// Update active button and donation amount
amountButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    amountButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    customAmount.value = '';
    updateDonateText(btn.dataset.amount);
  });
});

// Update when typing custom amount
customAmount.addEventListener('input', () => {
  amountButtons.forEach(b => b.classList.remove('active'));
  updateDonateText(customAmount.value);
});

// Update donate button text
function updateDonateText(amount) {
  let value = parseFloat(amount);
  donateBtn.textContent = isNaN(value) || value < 1 ? 'Donate' : `Donate 
    
{value}`;
}


