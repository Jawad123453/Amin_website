<template>
    <div class="bg-[#7B4F32] w-full">
        <div class="py-10 container mx-auto lg:px-35 px-0 flex sm:flex-row flex-col items-center justify-between gap-10">
            <div class="smallbox sm:w-40 sm:h-40 md:w-60 md:h-60 xl:w-80 xl:h-80 w-60 h-60 bg-[#1A2027] rounded-full flex flex-col items-center justify-center gap-5 hover:-translate-y-2 hover:bg-transparent transition duration-300 popout1" >
                <i class="fa-solid fa-cookie-bite fa-3x text-[#8B5E3C] hover:text-white"></i>
                <p class="text-3xl text-white"><i>Eat</i></p>
                <p class="text-center text-white">Explore a variety of Lebanese foods.</p>
            </div>
            <div class="smallbox sm:w-40 sm:h-40 md:w-60 md:h-60 xl:w-80 xl:h-80 w-60 h-60 bg-[#1A2027] rounded-full flex flex-col items-center justify-center gap-5
            hover:-translate-y-2 hover:bg-transparent transition duration-300 popout2">
                <i class="fa-solid fa-face-laugh-beam fa-3x text-[#8B5E3C] hover:text-white"></i>
                <p class="text-3xl text-white"><i>Play</i></p>
                <p class="text-center text-white">Enjoy everything Lebanon has to offer.</p>
            </div>
            <div class="smallbox sm:w-40 sm:h-40 md:w-60 md:h-60 xl:w-80 xl:h-80 w-60 h-60 bg-[#1A2027] rounded-full flex flex-col items-center justify-center gap-5
            hover:-translate-y-2 hover:bg-transparent transition duration-300 popout3">
                <i class="fa-solid fa-couch fa-3x text-[#8B5E3C] hover:text-white"></i>
                <p class="text-3xl text-white"><i>Relax</i></p>
                <p class="text-center text-white">Free yourself from all the stress.</p>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>
.popout1{
    opacity: 0;
    animation: smalltobig 1s forwards;
}
.popout2{
    opacity: 0;
    animation: smalltobig 1s 1s forwards;
}
.popout3{
    opacity: 0;
    animation: smalltobig 1s 2s forwards;
}
@keyframes smalltobig {
  0%{
    transform: scale(0);
  }
  100%{
    opacity: 1;
    transform:  scale(100%);
  }
}
</style>