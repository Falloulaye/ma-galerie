// Attente du chargement complet de la page
window.addEventListener('load', () => {
  console.log('Page chargée avec succès !');

  // Ajout automatique de tabindex pour navigation clavier
  const figures = document.querySelectorAll('figure');
  figures.forEach((fig, index) => {
    fig.setAttribute('tabindex', index + 1);
  });
});

// Effet de fond doux selon le mouvement de la souris
document.addEventListener('mousemove', (e) => {
  const r = (e.clientX / window.innerWidth) * 255;
  const g = (e.clientY / window.innerHeight) * 255;
  const b = 240;
  document.body.style.backgroundColor = `rgb(${255 - r}, ${255 - g}, ${b})`;
});

// Interaction clavier : zoom sur l’image avec la touche "Entrée"
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.activeElement.tagName === 'FIGURE') {
    const img = document.activeElement.querySelector('img');
    img.classList.toggle('zoom');
  }
});
