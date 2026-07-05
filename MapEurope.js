async function infoCountry(id) {
    try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${id}`, {
            method: 'GET',
        });

        const info = await response.json();
        modalInfo(info);
    } catch (err) {
        console.log(err)
    }
};

const modalInfo = (arrayInfoCount) => {
    const modalCard = document.querySelector('.card-count');
    modalCard.innerHTML = '';

    arrayInfoCount.forEach(country => {
        modalCard.innerHTML = `
            <div class="flag">
                <img src="${country.flags.png}">
            </div>
            <div class="info">
                <p>Country: <strong>${country.name.official}</strong></p>
                <p>Capital: <strong>${country.capital}</strong></p>
                <p>Continents: <strong>${country.continents}</strong></p>
                <p>Region: <strong>${country.region}</strong></p>
                <p>Subregion: <strong>${country.subregion}</strong></p>
                <p>languages: <strong>${Object.values(country.languages)}</strong></p>
                <p>Currencies: <strong>${Object.keys(country.currencies)}</strong></p>
                <p class="time">Timezones: <strong>${country.timezones}</strong></p>
            </div>
        `;
    });
    document.querySelector('.modal').classList.add('active');
};

document.querySelectorAll('path').forEach(country => {
    country.addEventListener('click', (e) => {
        const idCountry = e.target.id;
        infoCountry(idCountry);
    });
});

window.addEventListener('click', (e) => {
    document.querySelector('.modal').classList.remove('active')
});

