// Native disclosures keep every article readable without scripting.
const entries = [...document.querySelectorAll('.entries details')];
const links = [...document.querySelectorAll('.index nav a')];

function indicate(id) {
  for (const link of links) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function revealLinkedArticle() {
  const entry = entries.find(item => '#' + item.id === location.hash);
  if (!entry) return;
  entry.open = true;
  indicate(entry.id);
  entry.scrollIntoView({ block: 'start' });
}

for (const link of links) {
  // Clicking a link to the current fragment doesn't fire a hashchange.
  link.addEventListener('click', () => {
    if (link.hash === location.hash) revealLinkedArticle();
  });
}

for (const entry of entries) {
  const summary = entry.querySelector('summary');
  summary.addEventListener('click', () => {
    const opening = !entry.open;
    const hash = '#' + entry.id;
    if (opening) {
      history.replaceState(null, '', hash);
      indicate(entry.id);
      const top = summary.getBoundingClientRect().top;
      if (top > innerHeight * .25 || top < 0) {
        requestAnimationFrame(() => {
          if (entry.open && location.hash === hash) entry.scrollIntoView({ block: 'start' });
        });
      }
    } else {
      if (location.hash === hash) history.replaceState(null, '', '#experience');
      indicate(entries.find(item => item !== entry && item.open)?.id);
    }
  });
}

for (const link of document.querySelectorAll('.references a')) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(icon.namespaceURI, 'use');
  icon.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '#out');
  icon.append(use);
  link.append(icon);
}

// Keep the desktop index in sync when the reader scrolls between open articles.
function trackReadingPosition() {
  const readingLine = innerHeight * .32;
  const current = entries.find(entry => {
    const rect = entry.getBoundingClientRect();
    return entry.open && rect.top <= readingLine && rect.bottom > readingLine;
  });
  if (current) indicate(current.id);
  else if (entries[0].open && entries[0].getBoundingClientRect().top > readingLine) {
    indicate(entries[0].id);
  }
}

window.addEventListener('scroll', trackReadingPosition, { passive: true });
indicate(entries[0].id);
revealLinkedArticle();
window.addEventListener('hashchange', revealLinkedArticle);
