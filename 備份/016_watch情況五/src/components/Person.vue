<template>
 
 <div class="person">
    <h1>情況五:監視上述的多個數據</h1>
    <h2>姓名:{{person.name}}</h2>
    <h2>年齡:{{person.age}}</h2>
    <h2>第一台車:{{ person.car.c1 }}</h2>
    <h2>第二台車:{{ person.car.c2 }}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年齡</button>
    <button @click="changeC1">修改第一台車</button>
    <button @click="changeC2">修改第二台車</button>
    <button @click="changeCar">修改整個車</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import {reactive,watch} from 'vue';

let person=reactive({
    name:'張三',
    age:18,
    car:{
        c1:'奧迪',
        c2:'寶馬',
    }
})


function changeName(){
    person.name+='~';
}
function changeAge(){
    person.age++;
}
function changeC1(){
    person.car.c1='Tesla';
}
function changeC2(){
    person.car.c2='Benz';
}
function changeCar(){
    person.car={c1:'亞瑟',c2:'艾瑪'};
}


//情況五:監視上述的多個數據
watch([()=>person.name,()=>person.car.c1],(newValue,oldValue)=>{
    console.log('person.name變化了',newValue,oldValue);
},{deep:true})


</script>

<style scoped>
  

</style>

