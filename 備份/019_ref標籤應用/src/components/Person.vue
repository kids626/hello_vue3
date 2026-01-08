<template>
 
 <div class="person">
   <h1 ref="title2">中國</h1>
   <h2>美國</h2>
   <h3>日本</h3>
   <button @click="showLog">點我輸出h2這個元素</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import {ref,defineExpose} from 'vue';

let title2=ref();

function showLog(){
    console.log(title2.value);
}

//defineExpose暴露組件中的數據
defineExpose({title2});

//ref標籤應用 ->dom元素或是用在組件標籤上
// ->組件標籤使用ref標籤拿到的是實例對象時，需要使用defineExpose暴露組件中的數據

</script>

<style scoped>
.person {
  background-color: skyblue;
  box-shadow: 0 0 10px;
  border-radius: 10px;
  padding: 20px;
}
button {
  margin: 0 5px;
}

</style>

