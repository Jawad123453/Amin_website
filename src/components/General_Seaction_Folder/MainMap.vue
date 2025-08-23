<template>
  <div class="container mx-auto px-3 sm:px-10 mb-20 fadingin">
    <h1 class="text-3xl font-bold mb-6 text-white">Your Travel Wishlist</h1>
    <div id="map" style="height: 500px; width: 100%; border-radius: 12px;"></div>
    <button @click="centerMap" class="mt-6 bg-blue-600 text-white px-4 py-2 rounded shadow">
      Center Map
    </button>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { state, syncFromStorage } from '../../Data/index.js'

let map = null
let userMarker = null
let markers = []
let lines = []

// NEW: keep a handle for the route and a small distance badge
let routeLine = null
let totalDistanceControl = null

function extractLatLng(url) {
  try {
    const match = url?.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
    return match ? { lat: parseFloat(match[1]), lng: parseFloat(match[2]) } : null
  } catch {
    return null
  }
}

function clearLayers() {
  markers.forEach(m => map && map.removeLayer(m))
  lines.forEach(l => map && map.removeLayer(l))
  markers = []
  lines = []

  // NEW: also clear the route + control if they exist
  if (routeLine && map) {
    map.removeLayer(routeLine)
    routeLine = null
  }
  if (totalDistanceControl && map) {
    map.removeControl(totalDistanceControl)
    totalDistanceControl = null
  }
}

function renderMarkers() {
  if (!map) return
  clearLayers()

  const bounds = L.latLngBounds()

  state.viewmylist.forEach(place => {
    const coords = extractLatLng(place.googlemaplink)
    if (!coords) {
      console.warn('Invalid map link for:', place?.title, place?.googlemaplink)
      return
    }

    const marker = L.marker([coords.lat, coords.lng]).addTo(map)
      .bindPopup(
        `<strong>${place.title ?? ''}</strong><br>
         ${place.text ?? ''}<br>
         <em>Type:</em> ${place.typeOfVisit ?? '-'}<br>
         <em>Kid Friendly:</em> ${place.kidFriendly ? 'Yes' : 'No'}`
      )

    marker.bindTooltip(`${place.title ?? ''}`, { permanent: false })
    markers.push(marker)
    bounds.extend([coords.lat, coords.lng])
  })

  if (bounds.isValid()) {
    map.fitBounds(bounds, { padding: [50, 50] })
  }

  // distance lines from user
  if (userMarker) {
    const userLatLng = userMarker.getLatLng()
    state.viewmylist.forEach(place => {
      const coords = extractLatLng(place.googlemaplink)
      if (!coords) return

      const dist = map.distance(userLatLng, [coords.lat, coords.lng]) / 1000
      const line = L.polyline([userLatLng, [coords.lat, coords.lng]], {
        color: 'blue',
        dashArray: '4 6'
      }).addTo(map)
      lines.push(line)

      L.marker([coords.lat, coords.lng])
        .bindTooltip(`${place.title} - ${dist.toFixed(2)} km`, {
          permanent: true,
          offset: [0, -15]
        })
        .addTo(map)
    })
  }

  // NEW: connect all places with a single route line + total distance badge
  drawRoute()
}

// NEW: helper to draw a single route through all places
function drawRoute() {
  if (!map) return

  // remove previous route + control if any
  if (routeLine) {
    map.removeLayer(routeLine)
    routeLine = null
  }
  if (totalDistanceControl) {
    map.removeControl(totalDistanceControl)
    totalDistanceControl = null
  }

  // collect coords in the same order as the list
  const coordsList = state.viewmylist
    .map(p => extractLatLng(p.googlemaplink))
    .filter(Boolean)
    .map(c => [c.lat, c.lng])

  if (coordsList.length < 2) return

  // draw the route polyline
  routeLine = L.polyline(coordsList, {
    color: '#FF3B30',
    weight: 4,
    opacity: 0.9
  }).addTo(map)

  // keep it in lines so clearLayers cleans it too
  lines.push(routeLine)

  // compute total distance
  const totalKm = coordsList.slice(1).reduce((sum, cur, i) => {
    return sum + (map.distance(coordsList[i], cur) / 1000)
  }, 0)

  // small UI badge for route length
  totalDistanceControl = L.control({ position: 'bottomleft' })
  totalDistanceControl.onAdd = function () {
    const div = L.DomUtil.create('div', 'route-distance')
    div.innerHTML = `Route length: ${totalKm.toFixed(2)} km`
    div.style.background = 'white'
    div.style.padding = '6px 10px'
    div.style.borderRadius = '8px'
    div.style.boxShadow = '0 2px 10px rgba(0,0,0,.15)'
    div.style.font = '14px/1.2 system-ui, -apple-system, Segoe UI, Roboto, Arial'
    return div
  }
  totalDistanceControl.addTo(map)
}

function centerMap() {
  const bounds = L.latLngBounds(markers.map(m => m.getLatLng()))
  if (bounds.isValid()) {
    map.fitBounds(bounds, { padding: [50, 50] })
  }
}

function handleStorage() {
  // pull updates if something changed localStorage externally
  syncFromStorage()
}

function handleVisibility() {
  if (document.visibilityState === 'visible') {
    syncFromStorage()
  }
}

onMounted(() => {
  // Ensure we have the latest list on load/route enter
  syncFromStorage()

  map = L.map('map').setView([33.5606, 35.3757], 14)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  renderMarkers()

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const userLat = position.coords.latitude
      const userLng = position.coords.longitude

      userMarker = L.marker([userLat, userLng], {
        icon: L.icon({
          iconUrl: 'https://cdn-icons-png.flaticon.com/512/64/64113.png',
          iconSize: [32, 32]
        })
      }).addTo(map).bindPopup('📍 You are here').openPopup()

      renderMarkers()
    }, () => {
      console.warn('Could not get your location.')
    })
  }

  window.addEventListener('storage', handleStorage)
  document.addEventListener('visibilitychange', handleVisibility)
})

onBeforeUnmount(() => {
  window.removeEventListener('storage', handleStorage)
  document.removeEventListener('visibilitychange', handleVisibility)
})

watch(
  () => state.viewmylist,
  () => renderMarkers(),
  { deep: true }
)
</script>

<style scoped>
#map { box-shadow: 0 0 12px rgba(0, 0, 0, 0.2); }
.fadingin { opacity: 0; animation: fadin 1s 1s forwards; }
@keyframes fadin { 0% { opacity: 0; } 100% { opacity: 1; } }

/* NEW: tiny style for the distance badge */
.route-distance { user-select: none; }
</style>
