<template>
 
 <div class="person">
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

//監視ref或reactive定義的對象類型數據中的某個屬性，且該屬性是基本類型的，要寫成函數式

//情況四:監視響應式對象的某個屬性，且該屬性是基本類型的，要寫成函數式
// watch(()=>person.name,(newValue,oldValue)=>{
//     console.log('person.name變化了',newValue,oldValue);
// })

//// 傳統函數()=>person.car
// watch(function() {
//     return person.car;
//}, callback)

//情況四:監視響應式對象的某個屬性，且該屬性是對象類型的，可以直接寫，也可以寫成函數式，更推薦寫成函數式
//如果需要監視的是對象內部的屬性，需要寫成函數式，並且需要開啟深度監視
watch(()=>person.car,(newValue,oldValue)=>{
    console.log('person.name變化了',newValue,oldValue);
},{deep:true})


</script>

<style scoped>
  

</style>

