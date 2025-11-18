const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('btnSearch');
const clearBtn = document.getElementById('btnClear');
const resultContainer = document.getElementById('resultContainer');

// Function to fetch data
function searchCondition() {
    const input = searchInput.value.toLowerCase();
    resultContainer.innerHTML = ''; // Clear previous results

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            const countries = data.countries;
            const temples = data.temples;
            const beaches = data.beaches;

            // Logic for Keyword: Beach
            if (input.includes('beach')) {
                beaches.forEach(beach => {
                    createCard(beach);
                });
            }
            // Logic for Keyword: Temple
            else if (input.includes('temple')) {
                temples.forEach(temple => {
                    createCard(temple);
                });
            }
            // Logic for Keyword: Country (e.g., "Australia", "Japan")
            else {
                // Find if input matches a country name
                const countryData = countries.find(country => country.name.toLowerCase().includes(input));
                
                if (countryData) {
                    // If country found, display its cities
                    countryData.cities.forEach(city => {
                        createCard(city);
                    });
                } else {
                    resultContainer.innerHTML = '<p style="color: white; font-size: 1.2rem;">No results found. Try "beaches", "temples", or "Australia".</p>';
                }
            }
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            resultContainer.innerHTML = '<p>Failed to load data.</p>';
        });
}

// Helper function to create HTML for each result
function createCard(item) {
    // Calculate Local Time based on timeZone in JSON
    const options = { timeZone: item.timeZone, hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true };
    const timeString = new Date().toLocaleTimeString('en-US', options);

    const card = document.createElement('div');
    card.classList.add('recommendation-card');

    card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <div class="card-content">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="card-time">Current Time: ${timeString}</div>
            <button style="margin-top: 10px; width: 100%; background: #333;">Visit</button>
        </div>
    `;

    resultContainer.appendChild(card);
}

// Function to clear results
function clearResults() {
    searchInput.value = '';
    resultContainer.innerHTML = '';
}

// Event Listeners
searchBtn.addEventListener('click', searchCondition);
clearBtn.addEventListener('click', clearResults);

// Contact Form Handler (Mock)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you shortly.');
    this.reset();
});
