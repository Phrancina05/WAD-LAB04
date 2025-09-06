document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  const live = document.getElementById('live');
  let profiles = []; // store profiles while page is open

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // gather values
    const first = document.getElementById('first').value.trim();
    const last  = document.getElementById('last').value.trim();
    const email = document.getElementById('email').value.trim();
    const prog  = document.getElementById('prog').value;
    const photo = document.getElementById('photo').value.trim();
    const yearEl = document.querySelector('input[name="year"]:checked');
    const year = yearEl ? yearEl.value : '';
    const interests = Array.from(document.querySelectorAll('input[name="interests"]:checked')).map(i => i.value);

    // clear previous errors
    ['err-first','err-last','err-email','err-prog','err-year','err-photo'].forEach(id => document.getElementById(id).textContent = '');

    // simple validations
    let ok = true;
    if (!first) { document.getElementById('err-first').textContent = 'First name is required.'; ok = false; }
    if (!last)  { document.getElementById('err-last').textContent = 'Last name is required.'; ok = false; }
    if (!validateEmail(email)) { document.getElementById('err-email').textContent = 'Please enter a valid email.'; ok = false; }
    if (!prog) { document.getElementById('err-prog').textContent = 'Please choose a programme.'; ok = false; }
    if (!year) { document.getElementById('err-year').textContent = 'Select a year of study.'; ok = false; }
    if (photo && !isValidUrl(photo)) { document.getElementById('err-photo').textContent = 'Photo URL looks invalid.'; ok = false; }

    if (!ok) {
      live.textContent = 'Fix the errors before submitting.';
      return;
    }

    const id = Date.now().toString(); // unique-ish id
    const profile = { id, first, last, email, prog, year, interests, photo };

    // keep it in memory and render
    profiles.unshift(profile);
    addCard(profile);
    addTableRow(profile);

    live.textContent = 'Profile added.';
    form.reset();
    document.getElementById('first').focus();
  });

  function validateEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }
  function isValidUrl(v) {
    try { new URL(v); return true; } catch (e) { return false; }
  }

  function addCard(profile) {
    const cards = document.getElementById('cards');
    const article = document.createElement('article');
    article.className = 'card-person';
    article.dataset.id = profile.id;

    const img = document.createElement('img');
    img.src = profile.photo || 'https://placehold.co/128';
    img.alt = `${profile.first} ${profile.last} photo`;

    const info = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = `${profile.first} ${profile.last}`;

    const pBadges = document.createElement('p');
    const spanProg = document.createElement('span');
    spanProg.className = 'badge'; spanProg.textContent = profile.prog;
    const spanYear = document.createElement('span');
    spanYear.className = 'badge'; spanYear.textContent = `Year ${profile.year}`;
    pBadges.append(spanProg, document.createTextNode(' '), spanYear);

    const pInterests = document.createElement('p');
    pInterests.textContent = profile.interests.length ? `Interests: ${profile.interests.join(', ')}` : '';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'remove-btn';
    btn.textContent = 'Remove';
    btn.setAttribute('aria-label', `Remove ${profile.first} ${profile.last}`);
    btn.addEventListener('click', () => removeEntry(profile.id));

    info.append(h3, pBadges, pInterests, btn);
    article.append(img, info);
    cards.prepend(article);
  }

  function addTableRow(profile) {
    const tbody = document.querySelector('#summary tbody');
    const tr = document.createElement('tr');
    tr.dataset.id = profile.id;

    const tdName = document.createElement('td');
    tdName.textContent = `${profile.first} ${profile.last}`;

    const tdProg = document.createElement('td');
    tdProg.textContent = profile.prog;

    const tdYear = document.createElement('td');
    tdYear.textContent = profile.year;

    const tdInt = document.createElement('td');
    tdInt.textContent = profile.interests.join(', ');

    const tdAct = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'remove-btn';
    btn.textContent = 'Remove';
    btn.addEventListener('click', () => removeEntry(profile.id));
    tdAct.appendChild(btn);

    tr.append(tdName, tdProg, tdYear, tdInt, tdAct);
    tbody.prepend(tr);
  }

  function removeEntry(id) {
    const card = document.querySelector(`#cards [data-id="${id}"]`);
    const row  = document.querySelector(`#summary tbody tr[data-id="${id}"]`);
    if (card) card.remove();
    if (row) row.remove();
    profiles = profiles.filter(p => p.id !== id);
    live.textContent = 'Profile removed.';
  }
});
