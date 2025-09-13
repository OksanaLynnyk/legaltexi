import { Swiper } from 'swiper';
import 'swiper/css';
import { Autoplay, Navigation, Pagination, Grid } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/grid';

document.querySelectorAll('.btn-prev, .btn-next').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.currentTarget.blur();
  });
});

let swiperGameplayInstance = null;

const initGameplaySwiper = () => {
  const container = document.querySelector('.swiper-gameplay');
  if (!container) return;

  const isMobile = window.innerWidth < 1442;

  if (isMobile && !swiperGameplayInstance) {
    swiperGameplayInstance = new Swiper(container, {
      modules: [Pagination],
      pagination: {
        el: '.gameplay-pagination',
        clickable: true,
        renderBullet: (index, className) => {
          return `<span class="${className} bullet"></span>`;
        },
      },

      loop: true,
      spaceBetween: 16,
      speed: 800,
      slidesPerView: 1,
    });
  } else if (!isMobile && swiperGameplayInstance) {
    swiperGameplayInstance.destroy(true, true);
    swiperGameplayInstance = null;
  }
};

window.addEventListener('resize', () => {
  initGameplaySwiper();
});

window.addEventListener('load', initGameplaySwiper);



let swiperProgressionInstance = null;

const initProgressionSwiper = () => {
  const container = document.querySelector('.swiper-progression');
  if (!container) return;

  const isMobile = window.innerWidth < 1442;

  if (isMobile && !swiperProgressionInstance) {
    swiperProgressionInstance = new Swiper(container, {
      modules: [Pagination],
      pagination: {
        el: '.progression-pagination',
        clickable: true,
        renderBullet: (index, className) => {
          return `<span class="${className} bullet"></span>`;
        },
      },

      loop: true,
      spaceBetween: 16,
      speed: 800,
      slidesPerView: 'auto',
    });
  } else if (!isMobile && swiperProgressionInstance) {
    swiperProgressionInstance.destroy(true, true);
    swiperProgressionInstance = null;
  }
};

window.addEventListener('resize', () => {
  initProgressionSwiper();
});

window.addEventListener('load', initProgressionSwiper);



