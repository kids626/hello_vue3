<template>
 
  <div class="person">
   <h1 v-for="p in personList" :key="p.id">
     {{p.name}} -- {{p.age}}
   </h1>
  </div>
 
 </template>
 
 <!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
 <script setup lang="ts" name="Person">
 import {type PersonInter,type Persons} from '@/types/index' 
 
 //let person:PersonInter = {id:'asyud7asfd01',name:'张三',age:60}
 
 let personList:Persons=[
     {id:'asyud7asfd01',name:'张三',age:60},
     {id:'asyud7asfd02',name:'李四',age:18},
     {id:'asyud7asfd03',name:'王五',age:5}
 ]
 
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
 
 