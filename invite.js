'use strict';
// Only the URL fragment carries the code. No automatic claim, analytics or clipboard access.
const element = id => document.getElementById(id);
function displayInvite() {
  const code = /^#([0-9a-f]{16})$/i.exec(location.hash)?.[1].toUpperCase() || '';
  if (code) element('open').href = 'batchshoot-invite://apply/' + code;
  else element('open').removeAttribute('href');
  element('panel').hidden = !code;
  element('code').textContent = code;
  element('status').textContent = '';
  if (code) element('steps').textContent = 'Open BatchShoot and tap Apply code before your first cut. If you need to install the app, come back and open this link again. You can also paste the code in Home → Invite friends.';
}
const initialSteps = element('steps').textContent;
window.addEventListener('hashchange', () => {
  element('steps').textContent = initialSteps;
  displayInvite();
});
element('copy').addEventListener('click', async () => {
  const code = element('code').textContent;
  if (!code) return;
  let status = 'Code copied.';
  try { await navigator.clipboard.writeText(code); }
  catch { status = 'Select the code above to copy it manually.'; }
  if (code === element('code').textContent) element('status').textContent = status;
});
displayInvite();
