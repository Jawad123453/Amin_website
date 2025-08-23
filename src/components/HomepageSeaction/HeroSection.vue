<template>
  <div class="HeroSection min-h-[calc(100vh - 100px)] sm:rounded-full rounded-none">
    <div class="flex flex-row items-center justify-center container mx-auto sm:pr-0 sm:pl-10 px-5 text-white h-[calc(100vh-100px)] gap-10">
        <div class="HeroSection-text text-center sm:text-start flex flex-col gap-5 goingright">
            <h1 class="text-5xl text-[#8B5E3C] font-extrabold uppercase">Saida</h1>
            <p class="text-xl">Saida is where the sea whispers stories of ancient kings and bustling souks invite you to lose track of time. It’s a city that blends history, flavor, and charm — all in one unforgettable journey.</p>
            <div>
              <router-link to="/contact">
                <button class="bg-[#8B5E3C] py-3 px-5 text-xl rounded-full cursor-pointer w-fit hover:-translate-y-2 transition duration-300 text-white">Conect Me</button>
              </router-link>
              
            </div>
          </div>
          <div class="HeroSection-img hidden sm:block movinganimation">
            <img src="/src/assets/Saydia_Casel.png" class="h-full" alt="">
          </div>
      </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.HeroSection{
    padding-top: 100px;
    background-image:linear-gradient(0, rgba(0, 0, 0, 0.8), rgba(0,0, 0, 0.7)), url('/src/assets/Saydia_bg.jpg'); 
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
}

.movinganimation{
  opacity: 0;
  animation: movingtotheright 2s 2s forwards;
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
.goingright{
  opacity: 0;
  animation: movingfromthetop 2s forwards;
}
@keyframes movingfromthetop {
  0%{
    
    transform: translateY(-100vh);
  }
  100%{
    opacity: 1;
    transform: translateY(0);
  }
}
</style>