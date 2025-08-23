<template>
    <div  class="pt-20">
        <Title :titletitle="titletitle" />
        <KnowMeBetter />
    </div>
</template>

<script setup>
import Title from '../components/General_Seaction_Folder/Title.vue'
import KnowMeBetter from '../components/ContactSeaction/KnowMeBetter.vue';

const titletitle={
    title:"Contact Us",
    text:"Have questions or want to learn more? Feel free to reach out! This project was built with passion and a love for Saida by someone who believes in sharing its beauty with the world. Whether you're curious about the places featured or just want to connect, the person behind the scenes is here to help."
}
</script>

<style scoped>

</style>