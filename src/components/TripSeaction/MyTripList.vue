<template>
  <div class="container mx-auto px-3 sm:px-10 mb-20 text-white">
    <h1 class="text-3xl mb-10 text-white">My List</h1>

    <!-- Download buttons (shown when there is data) -->
    <div v-if="state.viewmylist.length > 0" class="mb-6 flex flex-wrap gap-3">
      <button
        @click="downloadCSV"
        class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer hover:-translate-y-2 transition duration-300"
      >
        ⬇ Download My List (CSV)
      </button>
    </div>

    <div v-if="state.viewmylist.length > 0">
      <div
        class="flex lg:flex-row flex-col-reverse justify-between items-center gap-20 p-10 lg:border-2 lg:border-[#241c15] lg:rounded-xl rounded-none border-0 mb-10 fadingin"
        v-for="info in state.viewmylist"
        :key="info.id"
      >
        <div class="place_text lg:w-250 md:w-fit lg:text-start text-center">
          <h1 class="text-3xl text-[#8B5E3C] font-bold mb-4">{{ info.title }}</h1>
          <p class="mb-4 text-white">{{ info.text }}</p>

          <p class="text-sm italic mb-2 text-white">
            Type: {{ info.typeOfVisit }} |
            Kid Friendly: {{ info.kidFriendly ? 'Yes' : 'No' }}
          </p>

          <p class="text-base font-semibold text-gray-700 mb-2 ">
            Trip Date:
            <span v-if="info.tripDate" class="text-white">{{ info.tripDate }}</span>
            <span v-else class="italic text-gray-400">Not selected</span>
          </p>

          <p class="mb-4 text-lg text-yellow-500">
            <span v-for="i in 5" :key="i">
              <i :class="i <= info.popularity ? 'fa-solid fa-star' : 'fa-regular fa-star'"></i>
            </span>
            <span class="text-sm text-gray-500 ml-2">({{ info.popularity }} / 5)</span>
          </p>

          <div class="flex md:flex-row flex-col gap-3 items-center lg:justify-start justify-center text-white">
            <a :href="info.googlemaplink" target="_blank" rel="noopener">
              <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer hover:-translate-y-2 transition duration-300">
                <i class="fa-solid fa-location-dot"></i> Check Location
              </button>
            </a>

            <router-link :to="'/trip/' + info.id">
              <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer hover:-translate-y-2 transition duration-300">
                <i class="fa-solid fa-circle-info"></i> More Info
              </button>
            </router-link>

            <button
              class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer hover:-translate-y-2 transition duration-300"
              @click="toggleItem(info)"
            >
              Remove
            </button>
          </div>
        </div>

        <div>
          <img :src="info.image" class="w-150 rounded-4xl" />
        </div>
      </div>
    </div>

    <div v-else>
      <h1 class="text-white text-center text-2xl">Nothing on Your List</h1>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch, computed } from 'vue'
import { state } from '/src/Data/index.js'

// Remove item
function toggleItem(item) {
  state.viewmylist = state.viewmylist.filter(i => i.id !== item.id)
  item.Addedtomylist = false
}

// Extract lat/lng from Google Maps link
function extractLatLng(url) {
  const match = url?.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
  return match ? { lat: parseFloat(match[1]), lng: parseFloat(match[2]) } : { lat: '', lng: '' }
}

// Create and download a file
function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}


// Convert to CSV (basic escaping for quotes/newlines/commas)
function csvEscape(val) {
  if (val === null || val === undefined) return ''
  const s = String(val)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
function downloadCSV() {
  const stamp = new Date().toISOString().slice(0, 10)
  const headers = [
    'id','title','text','typeOfVisit','kidFriendly','category','popularity','tripDate','googlemaplink','image','lat','lng'
  ]
  const rows = state.viewmylist.map(i => {
    const { lat, lng } = extractLatLng(i.googlemaplink)
    return [
      i.id,
      i.title ?? '',
      i.text ?? '',
      i.typeOfVisit ?? '',
      i.kidFriendly ? 'Yes' : 'No',
      i.category ?? '',
      i.popularity ?? '',
      i.tripDate ?? '',
      i.googlemaplink ?? '',
      i.image ?? '',
      lat,
      lng
    ].map(csvEscape).join(',')
  })
  const csv = [headers.join(','), ...rows].join('\n')
  downloadBlob(csv, `my-list-${stamp}.csv`, 'text/csv;charset=utf-8')
}

// Markers (kept from your code; not required for download)
const mapMarkers = computed(() =>
  state.viewmylist
    .map(item => ({ ...item, ...extractLatLng(item.googlemaplink) }))
    .filter(item => item.lat && item.lng)
)

// Load from localStorage
onMounted(() => {
  const savedList = localStorage.getItem('viewmylist')
  if (savedList) {
    try {
      state.viewmylist = JSON.parse(savedList)
    } catch (e) {
      console.error('Error loading list from localStorage:', e)
    }
  }
})

watch(
  () => state.viewmylist,
  (newList) => {
    localStorage.setItem('viewmylist', JSON.stringify(newList))
  },
  { deep: true }
)
</script>

<style scoped>
.fadingin {
  opacity: 0;
  animation: fadin 1s forwards;
}
@keyframes fadin {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
</style>
