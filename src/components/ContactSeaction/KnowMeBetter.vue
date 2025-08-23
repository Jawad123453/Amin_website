<template>
    <div class="container mx-auto md:px-20 sm:px-15 px-0 mb-20 movinganimation">
        <div class="flex flex-col lg:flex-row justify-center items-center lg:gap-5 gap-0 w-full lg:border-2 border-0 border-[#8B5E3C] rounded-2xl p-10 pb-0">
            
            <img src="/src/assets/Amin.png" class=" w-full">
            <ul class="flex flex-col gap-5 lg:border-0 border-2 border-[#8B5E3C] lg:pb-0 p-5 pb-5 sm:p-10 sm:pb-10 rounded-2xl">
                <li>
                    <p class="text-xl text-white"><span class="text-[#8B5E3C] ">Name:</span> Amin Ibrahim</p>
                </li>
                <li>
                    <p class="text-xl text-white"><span class="text-[#8B5E3C]">Email:</span> Aminibrahime98@gmail.com</p>
                </li>
                <li>
                    <p class="text-xl text-white"><span class="text-[#8B5E3C]">Phone Number:</span>79306686</p>
                </li>
                <li>
                    <p class="text-xl text-white"><span class="text-[#8B5E3C]">Some Info:</span>I’m Amin Ibrahim, a Surveying Engineer on this project. I planned and executed the field surveys—setting control, collecting GNSS/total-station measurements, and checking accuracy—then processed everything in CAD/GIS to produce clean, decision-ready maps. My role connects precise measurements to usable outputs for planners and designers, with clear documentation and QA/QC.</p>
                </li>
            </ul>
            
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>
.movinganimation{
  opacity: 0;
  animation: fadein 1s 0.5s forwards;
}
@keyframes fadein {
  0%{
    opacity: 0;
  }
  100%{
    opacity: 1;
  }
}
</style>