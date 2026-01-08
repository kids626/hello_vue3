<template>
    <div class="person">
        <h2>姓名：{{ name }}</h2>
        <h2>年齡：{{ age }}</h2>
        <button @click="changeName">修改姓名</button>
        <button @click="changeAge">修改年齡</button>
        <button @click="showTel">顯示電話</button>
    </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person123">
    let name = '張三';
    let age=18;
    let tel='12345678';

    function changeName(){
        name='宇豪';
    }
    function changeAge(){
        age++;
    }
    function showTel(){
        alert(tel);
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

