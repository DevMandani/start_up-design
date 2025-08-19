
  // let map;
  // let markers = [];
  // let currentLat = 23.0225, currentLon = 72.5714; // Default Ahmedabad

  // // Initialize Map
  // function initMap(lat, lon) {
  //   if (!map) {
  //     map = L.map('map').setView([lat, lon], 14);
  //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  //       attribution: '© OpenStreetMap contributors'
  //     }).addTo(map);
  //   } else {
  //     map.setView([lat, lon], 14);
  //   }

  //   L.marker([lat, lon]).addTo(map).bindPopup("📍 You are here").openPopup();
  // }

  // function clearMarkers() {
  //   markers.forEach(m => map.removeLayer(m));
  //   markers = [];
  // }

  // // Auto-detect location & show nearest petrol pump immediately
  // function autoLocate() {
  //   navigator.geolocation.getCurrentPosition(pos => {
  //     currentLat = pos.coords.latitude;
  //     currentLon = pos.coords.longitude;

  //     initMap(currentLat, currentLon);

  //     // 🚗 Auto show nearest petrol pump after location found
  //     loadPetrolPumps();
  //   }, err => {
  //     alert("⚠️ Please enable location to use this service.");
  //     initMap(currentLat, currentLon);
  //   });
  // }

  // // Nearest Petrol Pump
  // function loadPetrolPumps() {
  //   clearMarkers();

  //   let url = `https://overpass-api.de/api/interpreter?data=[out:json];node[amenity=fuel](around:3000,${currentLat},${currentLon});out;`;

  //   fetch(url).then(res => res.json()).then(data => {
  //     if (data.elements.length === 0) {
  //       alert("❌ No petrol pumps found nearby!");
  //       return;
  //     }

  //     // Calculate distance from user
  //     let pumps = data.elements.map(p => {
  //       let dist = Math.sqrt(
  //         Math.pow(currentLat - p.lat, 2) + Math.pow(currentLon - p.lon, 2)
  //       );
  //       return { ...p, dist };
  //     });

  //     // Sort and get nearest one
  //     pumps.sort((a, b) => a.dist - b.dist);
  //     let nearest = pumps[0];

  //     let marker = L.marker([nearest.lat, nearest.lon])
  //       .addTo(map)
  //       .bindPopup("⛽ Nearest Petrol Pump")
  //       .openPopup();
  //     markers.push(marker);
  //   });
  // }

  // // Nearest EV Station
  // function loadEVStations() {
  //   clearMarkers();

  //   let url = `https://api.openchargemap.io/v3/poi/?output=json&latitude=${currentLat}&longitude=${currentLon}&maxresults=10&distance=5`;

  //   fetch(url).then(res => res.json()).then(data => {
  //     if (data.length === 0) {
  //       alert("❌ No EV charging stations found nearby!");
  //       return;
  //     }

  //     let nearest = data[0];
  //     let marker = L.marker([nearest.AddressInfo.Latitude, nearest.AddressInfo.Longitude])
  //       .addTo(map)
  //       .bindPopup("🔋 Nearest EV Charging Station")
  //       .openPopup();
  //     markers.push(marker);
  //   });
  // }

  // // 🚀 Run auto-detect on page load
  // window.onload = autoLocate;


