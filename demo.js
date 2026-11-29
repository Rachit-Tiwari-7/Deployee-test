'use strict';

const button = document.querySelector('#probe-button');
const result = document.querySelector('#probe-result');
const diagram = document.querySelector('#diagram');

button.hidden = false;
button.addEventListener('click', async () => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);

  button.disabled = true;
  result.hidden = false;
  result.dataset.state = 'loading';
  result.textContent = 'Requesting a file from the server…';
  diagram.dataset.probe = 'active';

  try {
    const response = await fetch('probe.json', { cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error('HTTP request failed');

    const body = await response.json();
    if (body.demo !== 'deployee-static') throw new Error('Unexpected response');

    const protocol = new URL(response.url).protocol === 'https:' ? 'HTTPS' : 'HTTP';
    result.dataset.state = 'success';
    result.textContent = `Connection verified. The server returned probe.json over ${protocol}.`;
  } catch {
    result.dataset.state = 'error';
    result.textContent = 'Could not reach the demo file. Check the connection and try again.';
  } finally {
    window.clearTimeout(timeout);
    delete diagram.dataset.probe;
    button.disabled = false;
  }
});
