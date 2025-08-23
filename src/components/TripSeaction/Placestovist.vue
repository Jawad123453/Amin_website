<template>
  <div class="container mx-auto px-3 sm:px-10 mb-20 text-white">
    <div class="flex items-center justify-between text-center mb-10 movingit">
      <h1 class="text-3xl text-white">All Places</h1>
      <router-link to="/mytrip">
          <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300">View Your Trip List</button>
      </router-link>
    </div>
    

    <div class="flex flex-wrap text-center justify-start sm:justify-center gap-5 mb-10 movingit">
      <div class="flex gap-2 items-center">
        <label for="category" class="text-xl font-bold mr-2">Category:</label>
        <select v-model="selectedCategory" class="border px-3 py-2 rounded">
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>

      <div class="flex gap-2 items-center">
        <label class="text-xl font-bold mr-2">Type of Visit:</label>
        <select v-model="selectedType" class="border px-3 py-2 rounded">
          <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
        </select>
      </div>

      <div class="flex gap-2 items-center">
        <label class="text-xl font-bold mr-2">Kid Friendly:</label>
        <select v-model="kidFriendly" class="border px-3 py-2 rounded">
          <option value="All">All</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>

      <div class="flex gap-2 items-center">
        <label class="text-xl font-bold mr-2">Popularity:</label>
        <select v-model="popularity" class="border px-3 py-2 rounded">
          <option v-for="p in popularityLevels" :key="p" :value="p">
            {{ p === 'All' ? 'All' : p + ' Stars' }}
          </option>
        </select>
      </div>

      <div class="flex gap-2 items-center">
        <label for="search" class="text-xl font-bold mr-2">Search:</label>
        <input
          id="search"
          v-model="searchQuery"
          type="text"
          placeholder="Search by title or description"
          class="border px-4 py-2 rounded w-full sm:w-80"
        />
      </div>
    </div>

    <!-- Results -->
    <div
      class="flex lg:flex-row flex-col-reverse justify-between items-center gap-20 p-10 lg:border-2 lg:border-[#8B5E3C] lg:rounded-xl rounded-none border-0 mb-10 fadingin"
      v-for="info in filteredData"
      :key="info.id"
    >
      <div class="place_text lg:w-250 md:w-fit lg:text-start text-center text-white">
        <h1 class="text-3xl text-[#8B5E3C] font-bold mb-10 ">{{ info.title }}</h1>
        <p class="mb-10 text-white">{{ info.text }}</p>
        <p class="text-sm italic mb-2 text-white">
          Type: {{ info.typeOfVisit }} |
          Popularity: {{ info.popularity }}★ |
          Kid Friendly: {{ info.kidFriendly ? 'Yes' : 'No' }}
        </p>

        <!-- Trip Date -->
        <div class="mb-4">
          <label class="font-semibold mr-2">Trip Date:</label>
          <input type="date" v-model="tripDates[info.id]" class="border px-3 py-1 rounded" />
        </div>

        <div class="flex md:flex-row flex-col gap-3 items-center lg:justify-start justify-center">
          <a :href="info.googlemaplink" target="_blank" rel="noopener">
            <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full hover:-translate-y-2 transition duration-300">
              <i class="fa-solid fa-location-dot text-white"></i> Check Location
            </button>
          </a>

          <router-link :to="'/trip/' + info.id">
            <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full hover:-translate-y-2 transition duration-300">
              <i class="fa-solid fa-circle-info text-white"></i> More Info
            </button>
          </router-link>

          <button
            class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full hover:-translate-y-2 transition duration-300"
            @click="toggleItem(info)"
          >
            {{ isInMyList(info) ? 'Remove' : 'Add' }}
          </button>
        </div>
      </div>

      <div>
        <img :src="'/src/assets/' + info.image" class="w-150 rounded-4xl" />
      </div>
    </div>

    <div v-if="filteredData.length === 0" class="text-center text-xl text-gray-500">No places found.</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, addToList, removeFromList } from '../../Data/index.js'

// Filters
const selectedCategory = ref('All')
const selectedType = ref('All')
const kidFriendly = ref('All')
const popularity = ref('All')
const searchQuery = ref('')
const tripDates = ref({})

// Options
const categories = ['All', 'Café', 'Historical']
const types = ['All', 'Foodie', 'Cultural', 'Relaxing']
const popularityLevels = ['All', '5', '4', '3', '2', '1']

function isInMyList(item) {
  return state.viewmylist.some(i => i.id === item.id)
}

function toggleItem(item) {
  if (isInMyList(item)) {
    removeFromList(item.id)
  } else {
    const date = tripDates.value[item.id] || null
    addToList({ ...item, tripDate: date })
  }
}

const filteredData = computed(() => {
  return state.AboutSaydadata.filter((item) => {
    const matchCategory = selectedCategory.value === 'All' || item.category === selectedCategory.value
    const matchType = selectedType.value === 'All' || item.typeOfVisit === selectedType.value
    const matchKid =
      kidFriendly.value === 'All' ||
      (kidFriendly.value === 'Yes' && item.kidFriendly) ||
      (kidFriendly.value === 'No' && !item.kidFriendly)
    const matchPopularity = popularity.value === 'All' || item.popularity.toString() === popularity.value
    const q = searchQuery.value.toLowerCase()
    const matchSearch = item.title.toLowerCase().includes(q) || item.text.toLowerCase().includes(q)

    return matchCategory && matchType && matchKid && matchPopularity && matchSearch
  })
})
</script>

<style scoped>
.fadingin { opacity: 0; animation: fadin 1s 1s forwards; }
@keyframes fadin { 0% { opacity: 0; } 100% { opacity: 1; } }

.movingit { opacity: 0; animation: slidein 1s forwards; }
@keyframes slidein { 0% { transform: translateX(-100vw); } 100% { opacity: 1; transform: translateX(0); } }
</style>
