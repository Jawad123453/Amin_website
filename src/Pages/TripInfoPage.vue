<template>
  <div class="pt-35">
    <div class="container mx-auto px-10 mb-20 text-white">
      <div v-if="trip">
        <h1 class="text-3xl mb-10 newanimation1 text-white">{{ trip.title }}</h1>

        <!-- Only render the image if we have a valid url -->
        <img
          v-if="imageUrl"
          :src="imageUrl"
          class="mb-10 w-full newanimation2"
          alt="Trip image"
        />

        <div class="flex items-start lg:items-center lg:gap-5 gap-2 flex-col lg:flex-row mb-10 newanimation3">
          <p class="text-white">
            <span class="text-[#8B5E3C] text-xl">Type Of Visit: </span> {{ trip.typeOfVisit }}
          </p>
          <p class="text-white">
            <span class="text-[#8B5E3C] text-xl">kid Friendly: </span> {{ trip.kidFriendly ? 'YES' : 'NO' }}
          </p>
          <p class="text-white">
            <span class="text-[#8B5E3C] text-xl">Category: </span> {{ trip.category }}
          </p>
          <p class="text-lg text-yellow-500">
            <span v-for="i in 5" :key="i">
              <i :class="i <= trip.popularity ? 'fa-solid fa-star' : 'fa-regular fa-star'"></i>
            </span>
            <span class="text-sm text-gray-500">({{ trip.popularity }} / 5)</span>
          </p>
        </div>

        <p class="mb-10 newanimation4 text-white">
          <span class="text-[#8B5E3C] text-xl">Discription</span>: {{ trip.Discription }}
        </p>

        <p class="mb-10 newanimation5 text-white">
          <span class="text-[#8B5E3C] text-xl">Why Visit: </span> {{ trip.VisitResoan }}
        </p>

        <div class="mb-10 newanimation6 text-white">
          <span class="block text-[#8B5E3C] text-xl mb-2">Nearby Attractions:</span>
          <ul class="flex flex-col lg:flex-row gap-3 flex-wrap">
            <li
              v-for="location in trip.Nearbylocations"
              :key="location"
              class="p-2 border-2 border-[#8B5E3C] text-white rounded"
            >
              {{ location }}
            </li>
          </ul>
        </div>

        <button
          class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300 newanimation7"
        >
          <a :href="trip.googlemaplink" target="_blank">
            <i class="fa-solid fa-location-dot text-white"></i> Location
          </a>
        </button>
      </div>

      <div v-else>
        <h1>No Data</h1>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { state } from '../Data/index.js'

const route = useRoute()
const id = route.params.id
const trip = state.AboutSaydadata.find(t => t.id === Number(id))

// For images placed in /public:
// - trip.image = "images/pic.jpg"  -> resolves to "/images/pic.jpg"
// - or use an absolute URL (http/https) and it will be used as-is.
const imageUrl = computed(() => {
  if (!trip || !trip.image) return ''
  const p = String(trip.image)
  if (/^https?:\/\//i.test(p)) return p               // external URL
  return p.startsWith('/') ? p : `/${p}`               // ensure leading slash for /public files
})
</script>

<style scoped>
.newanimation1{
  opacity: 0;
  animation: movingfromthetop 1s forwards;
}
.newanimation2{
  opacity: 0;
  animation: movingfromthetop 1s 0.5s forwards;
}
.newanimation3{
  opacity: 0;
  animation: movingfromthetop 1s 1s forwards;
}
.newanimation4{
  opacity: 0;
  animation: movingfromthetop 1s 1.5s forwards;
}
.newanimation5{
  opacity: 0;
  animation: movingfromthetop 1s 2s forwards;
}
.newanimation6{
  opacity: 0;
  animation: movingfromthetop 1s 2.5s forwards;
}
.newanimation7{
  opacity: 0;
  animation: movingfromthetop 1s 3s forwards;
}
@keyframes movingfromthetop {
  0%{
    transform: translateX(-100vw);
  }
  100%{
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
