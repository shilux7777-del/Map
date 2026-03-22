const map = L.map('map').setView([35.6812, 139.7671], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

let points = [];
let markers = [];
let routeLine = null;

// 地点追加
map.on('click', function (e) {
  const latlng = e.latlng;
  points.push(latlng);

  const marker = L.marker(latlng).addTo(map);
  markers.push(marker);

  if (points.length >= 2) {
    drawOptimizedTrip();
  }
});

// 最適化ルート描画
function drawOptimizedTrip() {
  const coords = points.map(p => `${p.lng},${p.lat}`).join(';');

  // roundtrip=false にすると始点→終点の片道最適化っぽく使いやすい
  const url = `https://router.project-osrm.org/trip/v1/driving/${coords}?source=first&destination=last&roundtrip=false&overview=full&geometries=geojson`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (!data.trips || !data.trips.length) {
        console.error('tripデータがありません', data);
        return;
      }

      const trip = data.trips[0].geometry;

      if (routeLine) {
        map.removeLayer(routeLine);
      }

      routeLine = L.geoJSON(trip, {
        style: {
          color: 'blue',
          weight: 5
        }
      }).addTo(map);

      map.fitBounds(routeLine.getBounds());

      // waypoint順を確認したい時
      console.log('最適化順:', data.waypoints.map(w => ({
        waypoint_index: w.waypoint_index,
        location: w.location
      })));
    })
    .catch(err => {
      console.error('最適化ルート取得エラー:', err);
    });
}
