<template>
    <div class="person">
       <h2>一輛{{car.brand}},價格是{{car.price}}萬</h2>
       <button @click="changePrice">修改價格</button>
    </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
 import {reactive} from 'vue';
 //對象數據響應式
 let car =reactive({brand:'奧迪',price:100})

 function changePrice(){
    car.price+=10;
    console.log(car.price);
 }
   
</script>

<style scoped>
    .person {
        background-color: #skyblue;
        padding: 20px;
        border-radius: 10px;
        }
    button{
        margin-right: 10px;
    }

</style>

