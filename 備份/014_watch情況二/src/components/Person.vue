<template>
 
 <div class="person">
    <h2>情況二:監視 ref 定義的對象類型數據</h2>
    <h2>姓名:{{person.name}}</h2>
    <h2>年齡:{{person.age}}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年齡</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import {ref ,watch} from 'vue';

let person =ref({
    name:'張三',
    age:18
})

function changeName(){
    person.value.name+='~';
}
function changeAge(){
    person.value.age++;
}

// watch的第一個參數是:被監視的數據
// watch的第二個參數是:監視的回調
// watch的第三個參數是:配置對象(deep、immediate等等...)

watch(person,(newValue,oldValue)=>{},{deep:true})

</script>

<style scoped>
  

</style>

