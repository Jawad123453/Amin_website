<template>
  <div class="Header fixed top-0 w-full flex justify-center items-center bg-[#1A2027] shadow px-10">
    <div class="container mx-auto flex justify-between items-center ">
      <div class="logo text-2xl md:text-2xl sm:text-xl font-extrabold 2xl:text-4xl cursor-pointer text-[#8B5E3C]" >Sidon Travel</div>
      <i class="disapear fa-solid fa-bars text-xl block sm:hidden cursor-pointer text-white" @click="isThere = true"></i>
        <ul class="mainlist flex flex-col w-full absolute top-0 left-0 h-screen justify-evenly items-center bg-[#1A2027] sm:flex-row sm:gap-6 sm:relative sm:justify-start sm:w-fit sm:h-fit text-white" v-if="isThere">
          <i class="fa-solid fa-circle-xmark disapear sm:text-lg text-2xl absolute top-5 right-5 block sm:hidden cursor-pointer text-white" @click="isThere = false"></i>
          <li class="sm:text-lg text-2xl 2xl:text-2xl cursor-pointer relative text-white" active-class="active" exact @click="closeafterclick"><router-link to="/">Home</router-link></li>
          <li class="sm:text-lg text-2xl 2xl:text-2xl  cursor-pointer relative text-white" active-class="active" @click="closeafterclick"> <router-link to="/about">About</router-link></li>
          <li class="sm:text-lg text-2xl 2xl:text-2xl  cursor-pointer relative text-white" active-class="active" @click="closeafterclick"> <router-link to="/castle">Castle</router-link></li>
          <li class="sm:text-lg text-2xl 2xl:text-2xl  cursor-pointer relative text-white" active-class="active" @click="closeafterclick"> <router-link to="/trip">Trip</router-link></li>
          <li class="sm:text-lg text-2xl 2xl:text-2xl  cursor-pointer relative text-white" active-class="active" @click="closeafterclick"> <router-link to="/contact">Contact Us</router-link></li>
          
          
        </ul>
    </div>
  </div>
  
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isThere = ref(window.innerWidth > 640)

const checkWidth = () => {
  isThere.value = window.innerWidth > 640
}

onMounted(() => {
  window.addEventListener('resize', checkWidth)
  checkWidth()
})

onUnmounted(() => {
  window.removeEventListener('resize', checkWidth)
})

const closeafterclick = () => {
  if (window.innerWidth <= 640) {
    isThere.value = false
  }
}
</script>

<style scoped>
.disapear{
  display: none;
}
@media (max-width:640px) {
  
.disapear{
  display: block;
}
}
.Header{
  height: 100px;
  z-index: 100;
}
li:hover,
li.active{
  color:#8B5E3C;
  transition: 0.3s linear;
}
li::after{
  content: "";
  position: absolute;
  bottom:0;
  left:0;
  width: 0%;
  height:2px;
  background-color: #8B5E3C;
  transition: 0.3s linear;
}
li.active::after{
  content: "";
  position: absolute;
  bottom:0;
  left:0;
  width: 100%;
  height:2px;
  background-color: #8B5E3C;
  transition: 0.3s linear;
}
li:hover::after{
  width: 100%;
}
</style>