<template>
    <div class="py-30">
        <Title :titletitle="titletitle"/>
        <Intro />
    </div>
</template>

<script setup>
import Title from '../components/General_Seaction_Folder/Title.vue'
import Intro from '../components/CasileSeaction/Intro.vue';
const titletitle={
    title:"Best Place in the city",
    text:"Saida Castle is the city's most iconic landmark, built by the Crusaders in the 13th century on a small island connected to the mainland. Surrounded by the sea, it offers stunning views and a unique glimpse into Lebanon’s medieval past. A visit to Saida isn’t complete without exploring this historic fortress."
}
</script>

<style scoped>

</style>