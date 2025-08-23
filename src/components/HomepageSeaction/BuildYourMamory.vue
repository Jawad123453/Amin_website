<template>
    <div class="py-10 bg-[#8B5E3C] text-white">
        <div class="container mx-auto sm:px-15 px-0 relative space-y-8">
            <h1 class="text-4xl underline text-center appearnow">Build Your Mamory</h1>
            <div class="grid xl:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-10 justify-center text-center ">
                <div v-for="numbi in imgs" :key="numbi">
                    <div class="mainbody xl:w-70 xl:h-70 md:w-80 md:h-80 w-[320px] h-[320px] xl:rounded-full rounded-xl mx-auto goingright" :style="{ backgroundImage: `url('/src/assets/AboutSaydaIMG/${numbi}.jpg')` }"></div>
                </div>
            </div>
            
        </div>
        
    </div>
</template>

<script setup>
const imgs=['Abu_Rami','Al_Zira','Bab_Al_Saray','Castle_Boutique','Khan_al_Franj','Khan_Al_Saboun','New_Bathroom','Temple_of_Ashmun']
</script>

<style scoped>
.mainbody{
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}
.appearnow{
  opacity: 0;
  animation: appearnow 1s forwards;
}
@keyframes appearnow {
  0%{
    opacity: 0;
  }
  100%{
    opacity: 1;
  }
}

.goingright{
  opacity: 0;
  animation: movingfromtheright 1.5s 1s forwards;
}
@keyframes movingfromtheright {
  0%{
    transform: translateX(-100vh);
  }
  100%{
    opacity: 1;
    transform: translateX(0);
  }
}
</style>