<template>
 
 <div class="person">
    <h2>需求當水溫達到</h2>
    <h2>當前水溫{{temp}}度</h2>
    <h2>當前水位{{height}}cm</h2>
    <button @click="changeTemp">水溫+10</button>
    <button @click="changeHeight">水位+10</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import { ref,watch,watchEffect } from 'vue';

let temp =ref(0);
let height=ref(0);

function changeTemp(){
    temp.value+=10;
}

function changeHeight(){
    height.value+=10;
}

// watch 實現
// watch([temp,height],(value)=>{
//     let [newTemp,newHeight]=value;
//     if(newTemp>=60 || newHeight>=80){
//         console.log('發送請求');
//     }
// })

//watcheffect 實現 立即運行一個函數,同時響應式的追蹤其依賴,在依賴更改時重新執行該函數
watchEffect(()=>{
    if(temp.value >=60 || height.value>=80){
        console.log('發送請求');
    }
})

//watch要明確指出監視的數據
//watchEffect不用明確指出監視的數據,函數中用到哪些屬性,那就監視哪些屬性

</script>

<style scoped>
  

</style>

