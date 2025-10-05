let map; // variable global
let userMarkers = []; // marcadores temporales añadidos por el usuario

document.addEventListener('DOMContentLoaded', () => {
  map = L.map('map').setView([4.31, -76.20], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // Cargar ubicaciones desde el archivo JSON
  fetch('data/places.json')
    .then(res => res.json())
    .then(data => {
      const markers = [];
      data.forEach(place => {
        const horarios = place.schedule
          ? Object.entries(place.schedule)
              .map(([deporte, hora]) => `<li>${deporte}: ${hora}</li>`)
              .join('')
          : `<li>Horario general: ${place.hours}</li>`;

        const popup = `
          <strong>${place.name}</strong><br>
          <ul>${horarios}</ul>
          <button class="fav-btn" onclick="addFavorite('${place.name}')">⭐ Añadir a favoritos</button>
        `;

        const marker = L.marker([place.lat, place.lng]).addTo(map);
        marker.bindPopup(popup);
        markers.push(marker);
      });

      // Ajustar vista al grupo de marcadores iniciales
      if (markers.length) {
        const group = L.featureGroup(markers);
        map.fitBounds(group.getBounds().pad(0.2));
      }
    })
    .catch(err => console.error(err));
});

// Mostrar formulario emergente
function showForm() {
  document.getElementById('overlay').style.display = 'flex';
}

// Ocultar formulario
function hideForm() {
  document.getElementById('overlay').style.display = 'none';
}

// Simula guardar nueva ubicación y añade marcador visual
function saveLocation() {
  const name = document.getElementById('name').value.trim();
  const sport = document.getElementById('sport').value;
  const hours = document.getElementById('hours').value.trim();

  if (!name || !hours) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  // Crear marcador en una posición aleatoria cerca del centro (solo demostrativo)
  const offsetLat = (Math.random() - 0.5) * 0.01;
  const offsetLng = (Math.random() - 0.5) * 0.01;
  const center = map.getCenter();
  const newLat = center.lat + offsetLat;
  const newLng = center.lng + offsetLng;

  const popup = `
    <strong>${name}</strong><br>
    <ul><li>${sport}: ${hours}</li></ul>
    <button class="fav-btn" onclick="addFavorite('${name}')">⭐ Añadir a favoritos</button>
  `;

  const marker = L.marker([newLat, newLng], { color: 'green' }).addTo(map);
  marker.bindPopup(popup).openPopup();
  userMarkers.push(marker);

  hideForm();

  alert(`Ubicación "${name}" añadida al mapa (solo demostración).`);
}

// Simula añadir a favoritos
function addFavorite(name) {
  alert(`"${name}" se ha añadido a tus favoritos 🏅`);
}
