const API_URL = 'https://official-joke-api.appspot.com/random_joke';
 
const setupEl = document.getElementById('setup');
const punchlineEl = document.getElementById('punchline');
const jokeBtn = document.getElementById('jokeBtn');
 
async function getJoke() {
  jokeBtn.disabled = true;
  setupEl.textContent = 'Loading...';
  punchlineEl.textContent = '';
 
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Server error: ' + response.status);
    }
    const data = await response.json();   // { setup: "...", punchline: "..." }
    setupEl.textContent = data.setup;
    punchlineEl.textContent = data.punchline;
  } catch (error) {
    setupEl.textContent = 'Could not load a joke. Please check your internet and try again.';
    console.error(error);
  } finally {
    jokeBtn.disabled = false;
  }
}
 
jokeBtn.addEventListener('click', getJoke);
getJoke();   // show one joke when the page loads
