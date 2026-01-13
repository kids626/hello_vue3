<template>
    <div class="home">
      <img :src="imgDog" >
    </div>
  </template>
  
<script setup lang="ts" name="Home">
import {ref,onMounted,onUnmounted} from 'vue'

import axios from 'axios'

 let imgDog=ref('https://images.dog.ceo/breeds/pembroke/n02113023_3840.jpg')
 let timer:number | null = null

 async function getDog(){
   let result = await axios.get('https://dog.ceo/api/breed/pembroke/images/random')
   imgDog.value = result.data.message
 }

 onMounted(()=>{
   getDog() // 立即獲取第一張圖片
   // 每5秒換一張圖片
   timer = setInterval(() => {
     getDog()
   }, 5000)
 })

 onUnmounted(() => {
   // 組件卸載時清除定時器
   if (timer) {
     clearInterval(timer)
   }
 })

 </script>
  
  <style scoped>
    .home {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
    }
  </style>