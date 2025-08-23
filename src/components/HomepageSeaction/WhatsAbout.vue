<template>
  <div class="whatsAbout py-10 bg-[#1A2027] text-white">
    <div class="container mx-auto sm:px-10 px-5 space-y-8">

      <!-- First Row -->
      <div class="flex flex-col md:flex-row md:items-stretch gap-8">
        <div class="box flex flex-col justify-between p-6 bg-[#8B5E3C] rounded-2xl w-full md:w-1/2 goingright1">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h1 class="text-4xl mb-2">About Us</h1>
                <h3 class="text-xl">Learn More About What Saida Has to Offer</h3>
              </div>
              <i class="fa-solid fa-school fa-3x"></i>
            </div>
            <p>
              From ancient landmarks to vibrant souks and local flavors, Saida is a city full of history, culture, and hidden gems. Explore its charming streets, discover iconic spots, and experience the authentic spirit of southern Lebanon.
            </p>
          </div>
          <div class="flex justify-end mt-6">
            <router-link to="/about">
              <button class="bg-[#1A2027] py-3 px-5 text-xl text-[#8B5E3C] rounded-full flex gap-3 items-center hover:-translate-y-2 transition duration-300 cursor-pointer">
                See Yourself <i class="fa-solid fa-arrow-right"></i>
              </button>
            </router-link>
          </div>
        </div>

        <div class="box flex flex-col justify-between p-6 bg-[#8B5E3C] rounded-2xl w-full md:w-1/2 goingright2">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h1 class="text-4xl mb-2">Saida Castle</h1>
                <h3 class="text-xl">Find Out What Makes Saida Special</h3>
              </div>
              <i class="fa-solid fa-chess-rook fa-3x"></i>
            </div>
            <p>
              Built by the Crusaders in the 13th century, Saida Castle stands proudly by the sea, offering breathtaking views and a glimpse into Lebanon’s rich history.
            </p>
          </div>
          <div class="flex justify-end mt-6">
            <router-link to="/castle">
              <button class="bg-[#1A2027] py-3 px-5 text-xl text-[#8B5E3C] rounded-full flex gap-3 items-center hover:-translate-y-2 transition duration-300 cursor-pointer">
                See Yourself <i class="fa-solid fa-arrow-right"></i>
              </button>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Second Row -->
      <div class="flex flex-col md:flex-row md:items-stretch gap-8">
        <div class="box flex flex-col justify-between p-6 bg-[#8B5E3C] rounded-2xl w-full md:w-1/2 goingright3">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h1 class="text-4xl mb-2">Build Your Trip</h1>
                <h3 class="text-xl">Explore Saida’s Wonders and Plan Your Perfect Trip</h3>
              </div>
              <i class="fa-solid fa-shapes fa-3x"></i>
            </div>
            <p>
              From ancient castles to vibrant markets, Saida is full of stories waiting to be discovered. Browse top attractions, find hidden gems, and start planning a trip you’ll never forget.
            </p>
          </div>
          <div class="flex justify-end mt-6">
            <router-link to="/trip">
              <button class="bg-[#1A2027] py-3 px-5 text-xl text-[#8B5E3C] rounded-full flex gap-3 items-center hover:-translate-y-2 transition duration-300 cursor-pointer">
                See Yourself <i class="fa-solid fa-arrow-right"></i>
              </button>
            </router-link>
          </div>
        </div>

        <div class="box flex flex-col justify-between p-6 bg-[#8B5E3C] rounded-2xl w-full md:w-1/2 goingright4">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h1 class="text-4xl mb-2">About Me</h1>
                <h3 class="text-xl">Learn About the Mind Behind the Work</h3>
              </div>
              <i class="fa-solid fa-circle-user fa-3x"></i>
            </div>
            <p>
              Behind every project is a story — and this one starts with curiosity, creativity, and a deep love for bringing ideas to life. I'm the mind behind the work, blending passion with purpose to build experiences that matter. Let’s turn vision into reality, one idea at a time.
            </p>
          </div>
          <div class="flex justify-end mt-6">
            <router-link to="/contact">
              <button class="bg-[#1A2027] py-3 px-5 text-xl text-[#8B5E3C] rounded-full flex gap-3 items-center hover:-translate-y-2 transition duration-300 cursor-pointer">
                See Yourself <i class="fa-solid fa-arrow-right"></i>
              </button>
            </router-link>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
<style scoped>
.goingright1{
  opacity: 0;
  animation: movingfromtheright 1s forwards;
}
.goingright2{
  opacity: 0;
  animation: movingfromtheright 1s 1s forwards;
}
.goingright3{
  opacity: 0;
  animation: movingfromtheright 1s 2s forwards;
}
.goingright4{
  opacity: 0;
  animation: movingfromtheright 1s 3s forwards;
}
@keyframes movingfromtheright {
  0%{
    
    transform: translateX(-100vw);
  }
  100%{
    opacity: 1;
    transform: translateX(0);
  }
}
</style>