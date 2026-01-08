<template>
  <!-- html -->  
  <div class="app">
    <h2 ref="title2">你好</h2>
    <button @click="showLog">點我輸出h2這個元素</button>
    <!-- 組件標籤 -->
    <Person ref="ren"/> 
  </div>
</template>

<script lang="ts" setup name="App">
  
  import Person from './components/Person.vue';
  import {ref} from 'vue';
  let title2=ref();

  let ren=ref();

  function showLog(){
    console.log(title2.value.innerText);
    console.log(ren.value.title2);
  } 

</script>
