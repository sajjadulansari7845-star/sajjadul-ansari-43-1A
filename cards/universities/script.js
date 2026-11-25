const API = 'http://universities.hipolabs.com/search?country=';
 
const input = document.getElementById('countryInput');
const searchBtn = document.getElementById('searchBtn');
const statusEl = document.getElementById('status');
const table = document.getElementById('resultTable');
const tbody = document.getElementById('tbody');
 
async function searchUniversities() {
  const country = input.value.trim();
  if (country === '') {
    statusEl.textContent = 'Please enter a country name.';
    return;
  }
 
  statusEl.textContent = 'Loading...';
  table.style.display = 'none';
  tbody.innerHTML = '';
 
  try {
    const response = await fetch(API + encodeURIComponent(country));
    if (!response.ok) {
      throw new Error('Server error: ' + response.status);
    }
    const universities = await response.json();
 
    if (universities.length === 0) {
      statusEl.textContent = 'No universities found for "' + country + '".';
      return;
    }
 
    universities.forEach(function (uni, index) {
      const tr = document.createElement('tr');
 
      const tdNo = document.createElement('td');
      tdNo.textContent = index + 1;
 
      const tdName = document.createElement('td');
      tdName.textContent = uni.name;
 
      const tdWeb = document.createElement('td');
      if (uni.web_pages && uni.web_pages.length > 0) {
        const a = document.createElement('a');
        a.href = uni.web_pages[0];
        a.textContent = uni.web_pages[0];
        a.target = '_blank';
        tdWeb.appendChild(a);
      } else {
        tdWeb.textContent = 'N/A';
      }
 
      const tdState = document.createElement('td');
      tdState.textContent = uni['state-province'] ? uni['state-province'] : 'N/A';
 
      tr.append(tdNo, tdName, tdWeb, tdState);
      tbody.appendChild(tr);
    });
 
    statusEl.textContent = universities.length + ' universities found in ' + country + '.';
    table.style.display = 'table';
  } catch (error) {
    statusEl.textContent = 'Something went wrong. Check your internet connection and try again.';
    console.error(error);
  }
}
 
searchBtn.addEventListener('click', searchUniversities);
input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') searchUniversities();
});
