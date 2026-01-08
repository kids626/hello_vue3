<template>
    <div class="person">
        <h2>姓名：{{ name }}</h2>
        <h2>年齡：{{ age }}</h2>
        <button @click="changeName">修改姓名</button>
        <button @click="changeAge">修改年齡</button>
        <button @click="showTel">顯示電話</button>
    </div>

</template>

<script lang="ts">
    export default {
        name:'person',
        data(){
            return {
                name:'張三',
                age:18,
                tel:'1234567890'
            }
        },
        methods:{
            changeName(){
                this.name='宇豪';
            },
            changeAge(){
                this.age++;
            },
            showTel(){
                alert(this.tel)
            }
        }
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

