const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();
$('eye').onclick = () => { $('pw').type = $('pw').type === 'password' ? 'text' : 'password'; };

$('f').onsubmit = async e => {
  e.preventDefault();
  if (!APP_URL.startsWith('https://')) return void ($('msg').textContent = 'Set APP_URL in config.js first');
  if (!$('pw').value) return void ($('msg').textContent = 'Enter your password');
  $('open').disabled = true;
  $('msg').textContent = '';
  try {
    // text/plain keeps this a simple request, which Apps Script accepts from another site
    const res = await fetch(APP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ password: $('pw').value })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);
    location.href = APP_URL + '?t=' + encodeURIComponent(data.ticket);
  } catch (err) {
    $('msg').textContent = err instanceof TypeError || err instanceof SyntaxError
      ? 'Could not reach the server. Check the URL and deployment.' : err.message;
    $('open').disabled = false;
  }
};

// Coming back with the browser's Back button: reset the form
window.addEventListener('pageshow', () => { $('open').disabled = false; $('pw').value = ''; });
