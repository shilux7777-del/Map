const map = L.map('map').setView([35.6812, 139.7671], 13); // 東京駅

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

// クリックでピン
map.on('click', function(e) {
  L.marker(e.latlng).addTo(map);
});