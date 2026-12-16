// The disclosures, articles and external links work without JavaScript.
const stories = document.querySelectorAll('.experience details');

function openFromLink() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches('.experience details')) return;
  // A shared link needs the full height before the browser positions the page.
  target.removeAttribute('data-unfold');
  target.open = true;
  target.scrollIntoView({ behavior: 'instant', block: 'start' });
}

openFromLink();
window.addEventListener('hashchange', openFromLink);

for (const story of stories) {
  const summary = story.querySelector('summary');
  summary.addEventListener('click', () => {
    // Native activation (including Enter and Space) follows the click event.
    story.setAttribute('data-unfold', '');
    const hash = '#' + story.id;
    if (story.open) {
      if (location.hash === hash) history.replaceState(null, '', '#experience');
      return;
    }
    history.replaceState(null, '', hash);
    if (summary.getBoundingClientRect().bottom > window.innerHeight * .58) {
      requestAnimationFrame(() => {
        if (story.open && location.hash === hash) story.scrollIntoView({ block: 'start' });
      });
    }
  });
}

const heading = document.getElementById('heading');
const title = document.getElementById('travel-title');
function showHeading() {
  title.textContent = heading.value;
  title.toggleAttribute('data-long', heading.value.trim().length > 11);
}
heading.addEventListener('input', showHeading);
heading.addEventListener('focus', () => heading.select());
heading.closest('.lesson-edit').hidden = false;
showHeading();

// The original test starts with "fori" and ends with linked index placeholders.
const complete = document.getElementById('complete');
const snippet = document.getElementById('snippet');
const expanded = snippet.cloneNode(true);
const actions = ['Expand fori', 'Rename i to j', 'Reset example'];
let step = 0;

function showSnippet() {
  snippet.classList.toggle('renamed', step === 2);
  if (step === 0) {
    snippet.replaceChildren('fori', document.createElement('i'));
  } else {
    snippet.replaceChildren(...expanded.cloneNode(true).childNodes);
    if (step === 2) {
      for (const variable of snippet.querySelectorAll('mark')) variable.textContent = 'j';
    }
  }
  complete.textContent = actions[step];
}

showSnippet();
complete.hidden = false;
complete.addEventListener('click', () => {
  step = (step + 1) % actions.length;
  showSnippet();
});
