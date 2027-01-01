'use strict';
const key = 'arvin.careers.drafts.v2';
const editor = document.querySelector('#editor');
const filters = document.querySelector('#filters');
const statusBox = document.querySelector('#status');
const list = document.querySelector('#jobs');
const facets = {team:'All teams', location:'All locations', mode:'All arrangements'};
const fields = ['title','team','location','mode','requirements','responsibilities'];
let jobs = [], editing = null, snapshot;

function validLink(value) {
  try {
    const target = new URL(value);
    return /^https:\/\//i.test(value) && !target.username && !target.password;
  } catch { return false; }
}

function add(parent, tag, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

function complete(job) {
  return !job.demo && ['Hybrid','Remote','On-site'].includes(job.mode) &&
    job.location !== 'Location pending' && validLink(job.url);
}

async function load(message = '') {
  try {
    if (filters) {
      statusBox.textContent = 'Loading positions...';
      const response = await fetch('openings.json', {cache:'no-cache'});
      if (!response.ok) throw Error();
      jobs = await response.json();
    } else {
      snapshot = localStorage.getItem(key);
      const saved = snapshot ?? localStorage.getItem('arvin.careers.v1');
      jobs = saved === null ? [] : JSON.parse(saved).filter(job => !job.demo);
    }
    if (!Array.isArray(jobs) || !jobs.every(j => j &&
      fields.every(k => typeof j[k] === 'string' && j[k].trim()) &&
      ['Remote','Hybrid','On-site','Arrangement pending'].includes(j.mode) &&
      typeof j.url === 'string' && (!j.url || validLink(j.url)))) throw Error();
    if (filters && !jobs.every(complete)) throw Error();
  } catch {
    jobs = [];
    if (filters) {
      filters.hidden = true;
      list.replaceChildren();
      statusBox.textContent = 'We could not load positions. ';
      add(statusBox,'button','Try again').onclick = () => load();
      return;
    }
    list.replaceChildren();
    statusBox.textContent = 'Local listings unavailable. Check browser storage and saved data.';
    document.querySelector('#export').disabled = true;
    (editor || filters).querySelectorAll('input,textarea,select,button').forEach(el => el.disabled = true);
    return;
  }
  if (filters) {
    filters.hidden = !jobs.length;
    for (const [name,label] of Object.entries(facets)) {
      const select = filters.elements[name];
      const old = select.value;
      const values = [...new Set(jobs.map(j => j[name]))].sort();
      select.replaceChildren(new Option(label,''), ...values.map(v => new Option(v,v)));
      if (values.includes(old)) select.value = old;
    }
  }
  render(message);
}

function reportError(message) {
  statusBox.textContent = message;
  statusBox.tabIndex = -1;
  statusBox.focus();
}

function persist(next, message) {
  try {
    if (localStorage.getItem(key) !== snapshot) {
      reportError('Listings changed in another tab. Reload before editing.');
      return;
    }
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    reportError('Unable to save. Check browser storage permissions and space.');
    return;
  }
  editor.reset();
  load(message);
  statusBox.tabIndex = -1;
  statusBox.focus();
}

function render(message = '') {
  list.replaceChildren();
  const query = filters?.elements.keyword.value.trim().toLowerCase();
  const matches = filters ? jobs.filter(j =>
    fields.some(k => j[k].toLowerCase().includes(query)) &&
    Object.keys(facets).every(k => !filters.elements[k].value || filters.elements[k].value === j[k])
  ) : jobs;
  statusBox.classList.toggle('empty', !matches.length);
  statusBox.textContent = message || (!jobs.length ? (editor ? 'No drafts yet. Add a position to get started.' : 'There are no positions available right now. Please check back for future opportunities.') :
    !matches.length ? 'No matching roles. Try another keyword or clear the filters.' :
    matches.length + (matches.length === 1 ? ' role' : ' roles'));
  matches.forEach((job,i) => {
    const card = add(list,'article');
    function describe(parent) {
      if (editor) add(parent,'small',complete(job) ? 'Ready' : 'Incomplete').className = 'badge';
      const meta = add(parent,'span');
      meta.className = 'meta';
      for (const value of [job.team,job.location,job.mode]) add(meta,'span',value);
    }
    if (editor) {
      add(card,'h3',job.title);
      describe(card);
      const edit = add(card,'button','Edit');
      edit.setAttribute('aria-label','Edit ' + job.title);
      edit.onclick = () => {
        editor.reset();
        editing = i;
        card.classList.add('editing');
        document.querySelector('#form-title').textContent = 'Edit position';
        for (const k of [...fields,'url']) editor.elements[k].value = job[k];
        editor.elements.save.textContent = 'Save changes';
        editor.elements.title.focus();
      };
      const remove = add(card,'button','Remove');
      remove.className = 'plain';
      remove.setAttribute('aria-label','Remove ' + job.title);
      remove.onclick = () => {
        if (confirm('Remove ' + job.title + ' from this browser?')) {
          persist(jobs.filter((_,n) => n !== i),jobs.length === 1 ? 'Role removed. No drafts remain.' : 'Role removed.');
        }
      };
      return;
    }
    const details = add(card,'details');
    describe(add(details,'summary',job.title));
    for (const k of ['responsibilities','requirements']) {
      add(details,'h3',k[0].toUpperCase()+k.slice(1));
      add(details,'p',job[k]);
    }
    if (job.url) {
      const link = add(details,'a','Apply for ' + job.title + ' ↗');
      link.href = job.url;
      link.className = 'btn';
      link.rel = 'noreferrer';
    }
  });
}

if (filters) {
  filters.onsubmit = event => event.preventDefault();
  filters.oninput = () => render();
  filters.onreset = () => setTimeout(() => render(), 0);

  window.addEventListener('pageshow', e => { if (e.persisted) load(); });
} else {
  const download = document.querySelector('#export');
  download.disabled = false;
  download.onclick = () => {
    if (jobs.some(job => !complete(job))) {
      reportError('Complete the location, work arrangement and approved application link for every draft before export.');
      return;
    }
    if (!confirm('Export ' + jobs.length + ' approved listings as the full replacement for openings.json?')) return;
    const file = new Blob([JSON.stringify(jobs,null,2)], {type:'application/json'});
    const link = document.createElement('a');
    link.download = 'openings.json';
    link.href = URL.createObjectURL(file);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  };
  editor.oninput = e => e.target.setCustomValidity('');
  editor.onreset = () => {
    editing = null;
    list.querySelector('.editing')?.classList.remove('editing');
    document.querySelector('#form-title').textContent = 'Add position';
    editor.elements.save.textContent = 'Add position';
    for (const el of editor.elements) el.setCustomValidity('');
  };
  editor.onsubmit = e => {
    e.preventDefault();
    const job = {};
    for (const k of [...fields,'url']) {
      const el = editor.elements[k];
      job[k] = el.value.trim();
      if (k === 'url' ? job[k] && !validLink(job[k]) : !job[k]) {
        el.setCustomValidity(k === 'url' ? 'Enter an approved HTTPS link without credentials.' : 'Enter a value.');
        el.reportValidity();
        return;
      }
    }
    const next = jobs.slice();

    next[editing ?? jobs.length] = job;
    persist(next,editing === null ? 'Role added.' : 'Changes saved.');
  };
}
load();
