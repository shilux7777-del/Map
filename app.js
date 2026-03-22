const map = L.map('map').setView([35.6812, 139.7671], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

let points = [];

map.on('click', function(e) {
  const latlng = e.latlng;

  // 保存
  points.push(latlng);

  // マーカー
  L.marker(latlng).addTo(map);

  console.log(points);
});
