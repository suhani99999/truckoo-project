map.on('click', function(e) {
  marker.setLatLng(e.latlng);
  document.getElementById("latlng").value = e.latlng.lat + ", " + e.latlng.lng;
});
map.on('click', function(e) {
  marker.setLatLng(e.latlng);

  // lat/lng ko address me convert karna
  fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${e.latlng.lat}&lon=${e.latlng.lng}`)
     .then(res => res.json())
     .then(data => {
      document.getElementById("pickup").value = data.display_name;
    });
});

function calculateDistance(lat1, lon1, lat2, lon2) {
  var R = 6371; // Radius of earth in km
  var dLat = (lat2 - lat1) * Math.PI / 180;
  var dLon = (lon2 - lon1) * Math.PI / 180;
  var a = 
    0.5 - Math.cos(dLat)/2 + 
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    (1 - Math.cos(dLon))/2;

  return R * 2 * Math.asin(Math.sqrt(a));
}

// Example: distance nikalna
let distance = calculateDistance(28.6139, 77.2090, 28.7041, 77.1025); 
console.log(distance + " km");
let selecting = "pickup";  // default pickup
let pickupCoords = null;
let dropCoords = null;

map.on('click', function(e) {
  marker.setLatLng(e.latlng);

  // Address fetch karna
  fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${e.latlng.lat}&lon=${e.latlng.lng}')
    .then(res => res.json())
    .then(data => {
      if (selecting === "pickup") {
        document.getElementById("pickup").value = data.display_name;
        pickupCoords = e.latlng;
        selecting = "drop"; // next click drop hoga
        alert("Now select Drop location");
      } else {
        document.getElementById("drop").value = data.display_name;
        dropCoords = e.latlng;
        selecting = "pickup"; // reset
        alert("Pickup & Drop selected ✅");
      }
    });
});
function calculateFare() {
  if (pickupCoords && dropCoords) {
    let distance = calculateDistance(
      pickupCoords.lat, pickupCoords.lng,
      dropCoords.lat, dropCoords.lng
    );

    let fare = distance * 10; // 10 ₹ per km
    document.getElementById("fare").innerText = 
      `Distance: ${distance.toFixed(2)} km | Fare: ₹${fare.toFixed(0)}`;
  } else {
    alert("Please select both Pickup and Drop");
  }
}

map.on('click', function(e) {
  marker.setLatLng(e.latlng);

  // lat/lng -> address convert
  fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${e.latlng.lat}&lon=${e.latlng.lng}')
    .then(res => res.json())
    .then(data => {
      if (selecting === "pickup") {
        document.getElementById("pickup").value = data.display_name;
        pickupCoords = e.latlng;
        selecting = "drop"; // next click drop hoga
        alert("Pickup set ✅ | Now select Drop location");
      } else {
        document.getElementById("drop").value = data.display_name;
        dropCoords = e.latlng;
        selecting = "pickup"; // reset
        alert("Drop set ✅ | Now click 'Get Fare'");
      }
    });
});
function calculateFare() {
  if (pickupCoords && dropCoords) {
    let distance = calculateDistance(
      pickupCoords.lat, pickupCoords.lng,
      dropCoords.lat, dropCoords.lng
    );

    let fare = distance * 10; // Example ₹10 per km
    document.getElementById("fare").innerText = 
      `Distance: ${distance.toFixed(2)} km | Fare: ₹${fare.toFixed(0)}`;
  } else {
    alert("Please select both Pickup and Drop first!");
  }
}