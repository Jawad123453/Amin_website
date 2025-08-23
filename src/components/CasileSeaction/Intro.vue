<template>
    <div class="container mx-auto md:px-20 sm:px-15 px-5">
        <h1 class="mb-5 fadingin text-white">Sidon Sea Castle is a historic fortress built by the Crusaders in the early 13th century on a small island off the coast of Sidon, Lebanon. Connected to the mainland by a narrow causeway, the castle once protected the city’s harbor and remains one of Sidon’s most iconic landmarks. With its stone towers and sea views, it offers a glimpse into the city's rich maritime and military history.</h1>
        <div class="flex xl:flex-row flex-col-reverse justify-between items-center xl:gap-20 gap-5">
            <div class="flex flex-col gap-10 moveingright1">
                <h1 class="text-[#8B5E3C] text-3xl lg:text-start text-center"><i class="fa-solid fa-chess-rook"></i> Sidon Sea Castle – A Timeless Sentinel on the Mediterranean</h1>
                <p class="lg:text-start text-center text-white">Nestled along the shimmering coast of southern Lebanon, Sidon Sea Castle stands as a majestic relic of the Crusader era, echoing centuries of maritime history and architectural brilliance. Built in 1228 AD by the Crusaders of the Kingdom of Jerusalem, the castle was strategically erected on a small island facing the city’s harbor to protect and control the vital seaport of ancient Sidon—once a thriving Phoenician city known for its shipbuilding, glass, and purple dye.

                The structure originally served as a fortified naval base, and its design reflected the military strategies of the time. Two large stone towers, once connected by thick defensive walls, overlooked both land and sea.</p>
            </div>
            <img src="/src/assets/Sadia_big_img.png" alt="" class="w-full scallup1">
        </div>
        <div class="flex xl:flex-row-reverse flex-col-reverse justify-between gap-20 mt-10 scallup2">
            <div class="flex flex-col gap-10">
                <h1 class="text-[#8B5E3C] text-3xl"><i class="fa-solid fa-chess"></i> A Fortress by the Sea – Discover Saida’s Legendary Castle</h1>
                <p class="text-white"> A narrow stone causeway, about 80 meters long, links the fortress to the mainland. While parts of the castle were destroyed and rebuilt multiple times—most notably during the Mamluk and Ottoman periods—the foundational architecture still reflects its Crusader roots, blending with later Islamic styles.

                Visitors entering the site pass through arched gateways and winding stone stairs leading to panoramic views of the Mediterranean. The ruins include the remains of an ancient church, defensive bastions, and vaulted halls. One of the most striking features is the sea-facing tower, offering a dramatic viewpoint for watching the sun set over Sidon’s port.</p>
            </div>
            <img src="/src/assets/Said-img-2.png" alt="" class="xl:w-100 w-full rounded-xl moveingright2">
        </div>
        <div class="flex xl:flex-row flex-col-reverse justify-between items-center gap-20 mt-20">
            <div class="flex flex-col gap-10 moveingright3">
                <h1 class="text-[#8B5E3C] text-3xl"><i class="fa-solid fa-suitcase"></i> The Pride of Saida – Sea Castle Through Time</h1>
                <p class="text-white">Beyond its physical beauty, the castle tells the story of Sidon’s layered past. From Phoenicians to Romans, Crusaders to Ottomans, the site has witnessed the rise and fall of empires. It remains a symbol of resilience and a gateway into Lebanon’s rich coastal heritage.

                Today, Sidon Sea Castle is not only a prominent tourist attraction, but also a cultural and educational site—welcoming history lovers, school groups, and curious travelers. Surrounded by fishermen’s boats, seagulls, and the rhythmic sound of waves, the castle offers a rare blend of tranquility and historical intrigue. Just a short walk away lies the bustling Old Souk, Khan al-Franj, and Soap Museum, making it a central point for any cultural journey through Sidon.</p>


                <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-black rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300" @click="showVideo = true">3d Video Castle</button>




                <transition name="fade">
                <div
                    v-if="showVideo"
                    class="fixed inset-0 bg-[#1A2027] text-white flex items-center justify-center z-50"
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
                        <source src="/src/assets/Videos/3D Casel .mp4" type="video/mp4" class="text-white"/>
                        Your browser does not support the video tag.
                    </video>
                    </div>
                </div>
                </transition>
            </div>
            <img src="/src/assets/Said-img-3.png" alt="" class="xl:w-100 w-full rounded-xl scallup3">
        </div>
        <div class="lg:text-end text-center mt-20 moveingright1">
        <button class="bg-[#8B5E3C] py-3 px-5 text-xl text-white rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300"><router-link to="/trip" class="flex gap-3 items-center ">Build Your Trip <i class="fa-solid fa-arrow-right"></i></router-link></button>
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
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fadingin{
  opacity: 0;
  animation: fading 1.5s forwards;
}
@keyframes fading {
  0%{
    opacity: 0;
  }
  100%{
    opacity: 1;
  }
}

.moveingright1{
  opacity: 0;
  animation: moments 1s forwards;
}
.moveingright2{
  opacity: 0;
  animation: moments 1s 1s forwards;
}
.moveingright3{
  opacity: 0;
  animation: moments 1s 2s forwards;
}
@keyframes moments {
  0%{
    transform: translateX(-100vw);
  }
  100%{
    transform: translateX(0);
    opacity: 1;
  }
}

.scallup1{
  opacity: 0;
  animation: scall 1s forwards;
}
.scallup2{
  opacity: 0;
  animation: scall 1s 1s forwards;
}
.scallup3{
  opacity: 0;
  animation: scall 1s 2s forwards;
}
@keyframes scall {
  0%{
    transform: scale(0);
  }
  100%{
    transform: scale(1);
    opacity: 1;
  }
}
</style>