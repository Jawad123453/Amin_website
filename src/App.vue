<script setup>
import Header from './components/General_Seaction_Folder/Header.vue';
import Footer from './components/General_Seaction_Folder/Footer.vue'
</script>

<template>
  <Header />
  <router-view />
  <Footer />
</template>

<style>
body{
  background-color: #1A2027;
  font-family: 'Poppins', sans-serif;
}
</style>