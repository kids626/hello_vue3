<template>
 
 <div class="person">
    <h2>當前求和為：{{sum}}</h2>
    <button @click="changeSum">點我sum+1</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import {ref ,watch} from 'vue';

let sum =ref(0);

function changeSum(){
    sum.value++;
}

//監視sum的變化 宣告const stopWatch接受收watch的返回值
//清況一:監視 ref 定義的基本類型數據
const stopWatch = watch(sum,(newValue,oldValue)=>{
    console.log('sum的值變化了',newValue,oldValue);

    if(newValue >= 10){
        stopWatch();
    }
})

</script>

<style scoped>
  

</style>

