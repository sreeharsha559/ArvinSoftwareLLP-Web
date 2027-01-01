'use strict';

(() => {
  const key = 'arvin.workspace.session';
  const account = 'arvin.workspace.account';
  const form = document.querySelector('#login');
  const error = document.querySelector('#login-error');
  let profile;
  try {
    profile = JSON.parse(localStorage.getItem(account));
    if (!crypto.subtle) throw Error();
  } catch {
    error.textContent = 'Use HTTPS or localhost and enable browser storage.';
    form.inert = false;
    form.querySelector('button').disabled = true;
    return;
  }
  form.inert = false;
  const button = form.querySelector('button');
  if (!profile) {
    document.querySelector('#login-title').textContent = 'Set up workspace';
    document.querySelector('#login-title + p').textContent = 'Choose a local username and a password of at least 12 characters.';
    form.elements.password.minLength = 12;
    form.elements.password.autocomplete = 'new-password';
    button.textContent = 'Create workspace';
  }
  function signedIn() {
    return profile && sessionStorage.getItem(key) === profile.salt;
  }

  async function derive(password, salt) {
    const bytes = new TextEncoder();
    const material = await crypto.subtle.importKey('raw',bytes.encode(password),'PBKDF2',false,['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
      name:'PBKDF2', hash:'SHA-256', salt:bytes.encode(salt), iterations:600000
    },material,256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }

  function showDashboard() {
    const template = document.querySelector('#dashboard');
    document.querySelector('#login-panel').remove();
    template.replaceWith(template.content.cloneNode(true));
    const heading = document.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    document.querySelector('#logout').onclick = () => {
      sessionStorage.removeItem(key);
      location.replace('/admin/');
    };
    const script = document.createElement('script');
    script.src = '/js/careers.js';
    script.onerror = () => {
      document.querySelector('#status').textContent = 'Editor unavailable. Reload this page to retry.';
    };
    document.head.append(script);
  }

  form.onsubmit = async event => {
    event.preventDefault();
    const {username,password} = form.elements;
    const name = username.value.trim();
    if (!name) {
      error.textContent = 'Enter a username.';
      username.focus();
      return;
    }
    button.disabled = true;
    try {
      const salt = profile?.salt || crypto.randomUUID();
      const hash = await derive(password.value,salt);
      password.value = '';
      if (!profile) {
        if (localStorage.getItem(account)) throw Error();
        profile = {name,salt,hash};
        localStorage.setItem(account,JSON.stringify(profile));
      }
      if (profile.name !== name || profile.hash !== hash) {
        error.textContent = 'Incorrect username or password. Try again.';
        password.focus();
        return;
      }
      sessionStorage.setItem(key,salt);
      showDashboard();
    } catch {
      error.textContent = 'Unable to open this workspace. Check browser storage and reload.';
    } finally {
      button.disabled = false;
    }
  };
  if (signedIn()) showDashboard();
  window.addEventListener('pageshow', event => {
    if (event.persisted && signedIn() !== !!document.querySelector('#editor')) location.reload();
  });
})();
