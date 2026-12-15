/* =====================================================
   map.js  -  Leaflet map for contact.html only
   Christian Jude I. Toribio | Event Driven Final Project

   LEAFLET BASICS
   - L.map("map")        creates a map inside <div id="map">
   - L.tileLayer(...)    loads the map pictures (OpenStreetMap)
   - L.marker([lat,lng]) drops a pin; .bindPopup(html) adds a popup
   - map.flyTo(...)      smoothly moves the camera to a spot

   IMPORTANT: the map CENTER (Tankulan, 8.3688, 124.8641) is accurate,
   but the pin positions below are APPROXIMATE. To fix a pin:
   open Google Maps, right-click the exact spot, click the numbers at
   the top of the menu to copy "latitude, longitude", then paste them
   into the matching line below.
   ===================================================== */

// ---------- THE LOCATION DATA ----------
// Each place is one object. Add, remove or edit entries freely.
// lat = latitude, lng = longitude.
var places = [
  { name: "Home (Barangay Agusan Canyon)", type: "Home", lat: 8.3263, lng: 124.8086,
    info: "General area of Barangay Agusan Canyon, Manolo Fortich. Not an exact address." },
  { name: "Northern Bukidnon State College (NBSC)", type: "School", lat: 8.3670, lng: 124.8620,
    info: "My college, where I study BS Information Technology." },
  { name: "Jollibee", type: "Food", lat: 8.3705, lng: 124.8645,
    info: "Favorite fast-food stop around Tankulan." },
  { name: "Church", type: "Church", lat: 8.3695, lng: 124.8635,
    info: "Local parish church in Tankulan." },
  { name: "Police Station", type: "Safety", lat: 8.3715, lng: 124.8655,
    info: "Manolo Fortich Municipal Police Station." },
  { name: "Fire Station", type: "Safety", lat: 8.3722, lng: 124.8630,
    info: "Bureau of Fire Protection, Manolo Fortich." },
  { name: "Municipal Hall", type: "Government", lat: 8.3698, lng: 124.8648,
    info: "Local government office of Manolo Fortich." },
  { name: "Public Market", type: "Market", lat: 8.3688, lng: 124.8660,
    info: "Where locals buy fresh produce and daily goods." },
  { name: "Town Plaza", type: "Park", lat: 8.3700, lng: 124.8640,
    info: "Open space for events and gatherings." },
  { name: "Hospital / Health Center", type: "Health", lat: 8.3680, lng: 124.8672,
    info: "Nearest hospital or health center." },
  { name: "Bus / Jeepney Terminal", type: "Transport", lat: 8.3675, lng: 124.8665,
    info: "Main terminal for rides in and out of town." }
];

// Wait for the page to load before touching the map container
document.addEventListener("DOMContentLoaded", function () {
  var mapDiv = document.getElementById("map");
  if (!mapDiv) return;

  // If the Leaflet script failed to load (for example offline), say so
  if (typeof L === "undefined") {
    mapDiv.innerHTML = "<p style='padding:1rem'>The map could not load. Check your internet connection.</p>";
    return;
  }

  // Create the map centered on Tankulan, zoom level 15
  var map = L.map("map").setView([8.3688, 124.8641], 15);

  // Background map pictures from OpenStreetMap (credit is required)
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  var list = document.getElementById("place-list");
  var markers = [];   // kept so the list buttons can find each marker
  var buttons = [];

  places.forEach(function (place, index) {
    // 1) Create the marker and its popup
    var marker = L.marker([place.lat, place.lng]).addTo(map);
    marker.bindPopup("<strong>" + place.name + "</strong><br><em>" + place.type + "</em><br>" + place.info);
    markers.push(marker);

    // 2) Create a button in the side list for the same place
    var li = document.createElement("li");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "place-btn";
    btn.innerHTML = place.name + "<small>" + place.type + "</small>";
    li.appendChild(btn);
    list.appendChild(li);
    buttons.push(btn);

    // 3) EVENT: clicking the list button flies the map to the marker
    btn.addEventListener("click", function () { focusPlace(index); });

    // 4) EVENT: clicking the marker highlights its button in the list
    marker.on("click", function () { highlightButton(index); });
  });

  function highlightButton(index) {
    buttons.forEach(function (b) { b.classList.remove("active"); });
    buttons[index].classList.add("active");
    buttons[index].scrollIntoView({ block: "nearest" });
  }

  function focusPlace(index) {
    var p = places[index];
    map.flyTo([p.lat, p.lng], 17, { duration: 1.2 });   // smooth animation
    markers[index].openPopup();
    highlightButton(index);
  }

  // EVENT: "Show all markers" zooms out so every pin fits on screen
  var showAll = document.getElementById("show-all");
  if (showAll) {
    showAll.addEventListener("click", function () {
      var group = L.featureGroup(markers);
      map.flyToBounds(group.getBounds().pad(0.2));
      map.closePopup();
      buttons.forEach(function (b) { b.classList.remove("active"); });
    });
  }

  // Fill in "X locations" from the data so the number is never wrong
  var countLabel = document.getElementById("place-count");
  if (countLabel) countLabel.textContent = places.length + " locations";
});
