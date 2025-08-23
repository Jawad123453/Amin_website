<template>
    <div class="pt-20">
        <Title :titletitle="titletitle" />
        <MainMap />
        <div class="container mx-auto px-3 sm:px-10 mb-20">
            
        </div>
        <Placestovist/>
    </div>
</template>

<script setup>
import Title from '../components/General_Seaction_Folder/Title.vue';
import MainMap from '../components/General_Seaction_Folder/MainMap.vue';
import Placestovist from '../components/TripSeaction/Placestovist.vue';



const titletitle={
    title:"Best Places To Be In Sayda",
    text:"From ancient ruins to lively markets, Saida is full of unforgettable spots. Explore the Sea Castle, wander through the old souk, visit the Soap Museum, or enjoy local flavors in the heart of the old city — every corner offers a unique experience worth discovering."
}
</script>

<style scoped>

</style>