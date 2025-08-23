<template>
    <div class="Title">
        <section class="bg-[#8B5E3C] text-white py-30 mb-10" style="clip-path: polygon(0 0, 100% 0, 100% 65%, 0% 100%)">
            <div class="container mx-auto px-3 sm:px-10">
                <h1 class="md:text-6xl text-4xl font-bold mb-5 text-center md:text-start movinganimation1">{{ titletitle.title }}</h1>
                <p class="md:w-120 w-full text-center md:text-start movinganimation2">{{ titletitle.text }}</p>
            </div>
        </section>
    </div>
</template>

<script setup>
    defineProps({
    titletitle: {
        type: Object,
        required: true
    }
    })
</script>

<style scoped>
.movinganimation1{
  opacity: 0;
  animation: movingtotheup 1s forwards;
}
@keyframes movingtotheup {
  0%{
    transform: translateY(-100vh);
  }
  100%{
    opacity: 1;
    transform: translateY(0);
  }
}
.movinganimation2{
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
</style>