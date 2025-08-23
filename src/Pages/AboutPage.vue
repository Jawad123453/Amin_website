<template>
    <div class="pt-20">
        <Title :titletitle="titletitle"/>
        <IntrotoAboutSeaction />
    </div>
</template>

<script setup>
import Title from '../components/General_Seaction_Folder/Title.vue';
import IntrotoAboutSeaction from '../components/AboutSeaction/IntrotoAboutSeaction.vue';

const titletitle={
    title:"History of this city",
    text:"Saida, historically known as Sidon, is one of the oldest continuously inhabited cities in the world. Once a powerful center of the Phoenician civilization, it played a key role in trade, craftsmanship, and maritime exploration across the Mediterranean. Its rich heritage is still visible today in its ancient ruins, sea castle, and bustling old souks."
}
</script>

<style scoped>

</style>