<template>
 
 <div class="person">
    <h2>情況三:監視 reactive 定義的對象類型數據</h2>
    <h2>姓名:{{person.name}}</h2>
    <h2>年齡:{{person.age}}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年齡</button>
    <button @click="changePerson">修改整個人</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import {reactive ,watch} from 'vue';

let person =reactive({
    name:'張三',
    age:18
})

function changeName(){
    person.name+='~';
}
function changeAge(){
    person.age++;
}

function changePerson(){
    //reactive定義的對象類型數據，修改整個對象需要使用Object.assign
    Object.assign(person,{name:'周杰倫',age:45});
    Object.assign(person,{name:'李四',age:20});
}

// watch的第一個參數是:被監視的數據
// watch的第二個參數是:監視的回調
// watch的第三個參數是:配置對象(deep、immediate等等...)

// 監視 清況三 監視的對象是reactive定義的對象類型數據，且默認是開啟深度監視的
watch(person,(newValue,oldValue)=>{})

</script>

<style scoped>
  

</style>

