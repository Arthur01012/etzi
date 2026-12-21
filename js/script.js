const quotes = [
  ['“Mi paz, mi tranquilidad, mi calma y mi lugar seguro eres tú, mi amor.”', 'Yaretzi Luzcelli'],
  ['“Siempre te voy a amar en todas tus versiones posibles, amor.”', 'Yaretzi Luzcelli'],
  ['“Eternamente juntos, siempre. Solo tú y yo.”', 'Yaretzi Luzcelli'],
  ['“Cada latido es simplemente para ti.”', 'Yaretzi Luzcelli'],
  ['“Tú eres todo lo que necesito para vivir.”', 'Yaretzi Luzcelli'],
  ['“Admito que ayer lloré porque me dio tanta felicidad tenerte conmigo.”', 'Arturo']
];

const views = document.querySelectorAll('.view');
const quoteGrid = document.getElementById('quoteGrid');

function renderQuotes() {
  quoteGrid.innerHTML = quotes.map(([text, date]) => `
    <article class="quote">
      <p>${text}</p>
      <small>${date}</small>
    </article>
  `).join('');
}

function showView(viewId) {
  views.forEach(view => {
    const isTarget = view.id === viewId;
    view.hidden = !isTarget;
    view.classList.toggle('is-active', isTarget);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState(null, '', viewId === 'welcome' ? window.location.pathname : `#${viewId}`);
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showView(button.dataset.go));
});

renderQuotes();
const initialView = window.location.hash.slice(1);
showView([...views].some(view => view.id === initialView) ? initialView : 'welcome');
