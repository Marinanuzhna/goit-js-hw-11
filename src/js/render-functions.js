import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.css';

const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
});
const gal = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

export const createGallery = images => {
  const markup = images
    .map(
      image =>
        `<li class="gallery-item"><a class="gallery-link" href="${image.largeImageURL}" data-description="${image.tags}">
      <img class="gallery-img" src="${image.webformatURL}" alt="${image.tags}"></a>
      <div class="info"><p><b>Likes</b>${image.likes}</p><p><b>Views</b>${image.views}</p><p><b>Comments</b>${image.comments}</p>
      <p><b>Downloads</b>${image.downloads}</p></div></li>`
    )
    .join('');

  gal.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
};

export const clearGallery = () => {
  gal.innerHTML = '';
};
export const showLoader = () => {
  loader.classList.remove('is-hidden');
};
export const hideLoader = () => {
  loader.classList.add('is-hidden');
};
