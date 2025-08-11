const locations = [
    {
        name: "Fort Worth Stockyards",
        coords: [32.7882, -97.3486],
        desc: "Histórico distrito de gado e cultura country."
    },
    {
        name: "Alamo",
        coords: [29.425967, -98.486142],
        desc: "Famosa missão e local de batalha em San Antonio."
    },
    {
        name: "Judge Roy Bean Visitor Center",
        coords: [29.8125, -101.5617],
        desc: "Casa do lendário 'Juiz do Oeste' em Langtry."
    },
    {
        name: "Frontier Texas!",
        coords: [32.4512, -99.7331],
        desc: "Museu interativo sobre o Velho Oeste em Abilene."
    },
    {
        name: "Texas Ranger Hall of Fame",
        coords: [31.5532, -97.1081],
        desc: "Museu dedicado aos Texas Rangers em Waco."
    }
];

const map = L.map('map').setView([31.9686, -99.9018], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const markers = locations.map(loc =>
    L.marker(loc.coords)
        .addTo(map)
        .bindPopup(`<b>${loc.name}</b><br>${loc.desc}`)
);

const cards = document.querySelectorAll('.card');
cards.forEach((card, i) => {
    card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        map.flyTo(locations[i].coords, 13);
        markers[i].openPopup();
    });
});