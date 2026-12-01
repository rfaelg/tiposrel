const dialog = document.getElementById('slide');
const secoes = document.querySelectorAll('.revelar');
function mostrarSlide() {
  dialog.showModal();
};
function sumirSlide() {
  dialog.close();
};
function scrollReveal() {
  const observador = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visivel');
        observer.unobserve(entry.target);
      };
    })
  });
  secoes.forEach((secao) =>  {
    observador.observe(secao);
  });
};
scrollReveal();