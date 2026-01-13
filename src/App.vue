<template>
 <!-- 1.網頁排版:導航區,展示區
 2.請來路由器
 3.制定路由的基本規則
 4.形成一個一個的xxx.vue Class.vue Subject.vue 等等 -->

  <!-- html -->  
  <div class="app">  
    <!-- Header組件 -->
    <Header/>

     <div class="navigate">
       <RouterLink to="/home" active-class="active">首頁</RouterLink>
       <RouterLink to="/news" active-class="active">新聞</RouterLink>
       <RouterLink to="/about" active-class="active">關於</RouterLink>
     </div>
    
     <div class="main-content">
       <!-- 展示各種組件的區域 -->
       <RouterView></RouterView>
     </div>
  </div>
</template>

<script lang="ts" setup name="App">  
import{RouterLink,RouterView} from 'vue-router'
import Header from '@/components/Header.vue'


</script>


<style scoped>
  /* App */
  .title {
    text-align: center;
    word-spacing: 5px;
    margin: 30px 0;
    height: 70px;
    line-height: 70px;
    background-image: linear-gradient(45deg, gray, white);
    border-radius: 10px;
    box-shadow: 0 0 2px;
    font-size: 30px;
  }
  .navigate {
    display: flex;
    justify-content: space-around;
    margin: 0 100px;
  }
  .navigate a {
    display: block;
    text-align: center;
    width: 90px;
    height: 40px;
    line-height: 40px;
    border-radius: 10px;
    background-color: gray;
    text-decoration: none;
    color: white;
    font-size: 18px;
    letter-spacing: 5px;
  }
  .navigate a.active {
    background-color: #64967E;
    color: #ffc268;
    font-weight: 900;
    text-shadow: 0 0 1px black;
    font-family: 微软雅黑;
  }
  .main-content {
    margin: 0 auto;
    margin-top: 30px;
    border-radius: 10px;
    width: 90%;
    height: 400px;
    border: 1px solid;
  }

</style>
