<template>
    <div class="container mx-auto md:px-20 sm:px-15 px-5 mb-20 ">
        <p class="movinganimation text-white">Tourism in Saida is one of the oldest in the region, rooted in the city's rich Phoenician, Crusader, and Ottoman history. Over time, Saida has transformed from an ancient port into a vibrant cultural destination, offering visitors a unique blend of heritage, traditional markets, and coastal charm. This timeline highlights key moments in the evolution of tourism in Saida — from its historical significance to its modern revival.</p>
        <div class="HistorySeaction-text m-10">
            <h1 class="text-4xl text-[#8B5E3C] mb-10 text-center lg:text-start movinganimation2">Timeline Eras:</h1>
            <div class="flex flex-col-reverse lg:flex-row iteams-center justify-between gap-10">
                <div class="flex flex-col justify-between gap-10">
                    <ul class="flex flex-col gap-3 list-disc movinganimationn1">
                        <h1 class="text-2xl text-[#e6af4a] flex gap-2 items-center"><img src="/src/assets/world-map.png" class="w-5"> Ancient Phoenician Period</h1>
                        <li class="ml-5 text-white">Saida as a major seaport and center for trade, glassmaking, and purple dye.</li>
                        <li class="ml-5 text-white">Attracted sailors and traders across the Mediterranean.</li>
                    </ul>
                    <ul class="flex flex-col gap-3 list-disc movinganimationn2">
                        <h1 class="text-xl text-[#e6af4a] flex gap-2 items-center"><i class="fa-solid fa-house-medical-flag "></i> Medieval & Islamic Eras</h1>
                        <li class="ml-5 text-white">Home to the Sea Castle and Great Mosque.</li>
                        <li class="ml-5 text-white">Visited by Crusaders, pilgrims, and merchants.</li>
                    </ul>
                    <ul class="flex flex-col gap-3 list-disc movinganimationn3">
                        <h1 class="text-xl text-[#e6af4a] flex gap-2 items-center"><img src="/src/assets/france.png" class="w-5"> French Mandate / Early 1900s</h1>
                        <li class="ml-5 text-white">Modest tourism by Europeans.</li>
                        <li class="ml-5 text-white">Local heritage sites like Khan al-Franj and Debbane Palace gained attention.</li>
                    </ul>
                    <ul class="flex flex-col gap-3 list-disc movinganimationn4">
                        <h1 class="text-xl text-[#e6af4a] flex gap-2 items-center"><img src="/src/assets/tea.png" class="w-5">Modern Cultural Revival</h1>
                        <li class="ml-5 text-white">Restoration of historic buildings.</li>
                        <li class="ml-5 text-white">Growth in food and eco-tourism.</li>
                        <li class="ml-5 text-white">Cafés like Bab Al‑Saray become popular.</li>
                    </ul>
                    <ul class="flex flex-col gap-3 list-disc movinganimationn5">
                        <h1 class="text-xl  text-[#e6af4a]"><i class="fa-solid fa-calendar"></i> Today</h1>
                        <li class="ml-5 text-white">Saida as a day-trip gem near Beirut.</li>
                        <li class="ml-5 text-white">Known for history, hospitality, old souks, and sea views.</li>
                    </ul>
                </div>
            <img src="/src/assets/history.png" class="max-w-xl w-full rotateandgettingbig">

            </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-10 my-10 mt-20">
            <div class="w-full flex flex-col gap-5 fadingin">
                <h1 class="text-3xl text-white">Cadestral Map Saida</h1>
                <img src="/src/assets/CadestralSaida.jpg" class="w-full rounded-3xl">
                <p class="text-white">This city-scale cadastral map of Saida (Sidon) outlines land-use zones coded A, D1, D2, D3, F, Q1, B, T, C1, NP, and M—covering historical/residential/commercial areas, tourism investments, coastal frontage, low/high-density housing, cafeterias & restaurants, the fish market, and designated green/arcade areas.The legend highlights points of interest such as antiquities, beach, protective and heritage-conservation areas, mosques, stadium, markets, banks, port, parking lots, municipality, and hospitals.Parking availability is categorized as surface, underground, prepaid (surface/underground), and free. A light radial grid backdrop frames a fine-lined street network running along Saida’s coastline.</p>
        </div>
        <div class="w-full flex flex-col gap-5 lg:mt-30 mt-0 movinganimation3">
            <div class="flex items-center justify-between">
                <h1 class="text-3xl text-white">LULU Saida</h1>
                
                <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300" @click="showVideo = true">Video</button>
                <transition name="fade">
                <div
                    v-if="showVideo"
                    class="fixed inset-0 bg-[#1A2027] flex  items-center justify-center z-50"
                >
                    <div class="relative w-full max-w-4xl mx-auto px-4">
                    <!-- Close Button -->
                    <button
                        @click="closeVideo"
                        class="absolute top-2 right-2 text-white text-3xl z-50 hover:text-red-400"
                    >
                        &times;
                    </button>

                    <!-- Video Player -->
                    <video
                        ref="myVideo"
                        controls
                        autoplay
                        class="w-full rounded-lg shadow-xl"
                    >
                        <source src="/src/assets/Videos/LuLuVideo.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    </div>
                </div>
                </transition>





            </div>
            <img src="/src/assets/LULU.jpg" class="w-full rounded-3xl">
            <p class="text-white">This LULC map of Saida classifies the landscape into five categories. Built Area (red) dominates the urban core and along major corridors, while Crops (yellow) trace the coastal/plain zones. Scattered Trees (green) mark orchards and greener pockets; Water (blue) outlines the shoreline and inlets; and Rangeland (light gray) covers sparsely vegetated or open areas. The map provides a quick snapshot for urban planning, green-space assessment, and land-management decisions.</p>
        </div>
        </div>
        


        <div class="lg:text-end text-center movinganimationn1">
        <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300"><router-link to="/trip" class="flex gap-3 items-center">Build Your Trip <i class="fa-solid fa-arrow-right"></i></router-link></button>
        </div>
    </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const showVideo = ref(false)
const myVideo = ref(null)

function openVideo() {
  showVideo.value = true
  nextTick(() => {
    myVideo.value?.play()
  })
}

function closeVideo() {
  myVideo.value?.pause()
  showVideo.value = false
}
</script>

<style scoped>
/* Fade-in Transition */

.movinganimation{
  opacity: 0;
  animation: fadein 1s forwards;
}
@keyframes fadein {
  0%{
    opacity: 0;
  }
  100%{
    opacity: 1;
  }
}

.movinganimation2{
  opacity: 0;
  animation: movingtotheright 1s 1s forwards;
}
.fadingin{
  opacity: 0;
  animation: fadein 1s forwards;
}
.movinganimation3{
  opacity: 0;
  animation: movingtotheright 1s 1s forwards;
}
@keyframes movingtotheright {
  0%{
    transform: translateX(-100vw);
  }
  100%{
    opacity: 1;
    transform: translateX(0);
  }
}

.movinganimationn1{
  opacity: 0;
  animation: movingtotheright 1s 2s forwards;
}
.movinganimationn2{
  opacity: 0;
  animation: movingtotheright 1s 2.5s forwards;
}
.movinganimationn3{
  opacity: 0;
  animation: movingtotheright 1s 3s forwards;
}
.movinganimationn4{
  opacity: 0;
  animation: movingtotheright 1s 3.5s forwards;
}
.movinganimationn5{
  opacity: 0;
  animation: movingtotheright 1s 4s forwards;
}


.rotateandgettingbig{
  opacity: 0;
  animation: movingandrotaing 1s 2s forwards;
}
@keyframes movingandrotaing {
  0%{
    transform:scale(0) rotate(-360);
  }
  100%{
    opacity: 1;
    transform:scale(1) rotate(+360);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

</style>