// The links work without JavaScript. Highlight the section currently in view.
const links = document.querySelectorAll('nav a[href^="#"]');
const research = document.getElementById('research');
const masthead = document.querySelector('.masthead');

function updateNavigation() {
  const inResearch = research.getBoundingClientRect().top <= masthead.offsetHeight + 48;
  const current = inResearch ? '#research' : '#home';
  for (const link of links) {
    if (link.hash === current) {
      if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
updateNavigation();
