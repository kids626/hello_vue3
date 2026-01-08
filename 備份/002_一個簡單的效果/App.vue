<template>
  <!-- html -->  
  <div class="app">
    <h1>你好啊</h1>
    <Person/>
  </div>
</template>

<script lang="ts">
// js或ts
import Person from './components/Person.vue'
export default {
  name: 'App' ,// 組件名稱
  components:{Person}
}

</script>




<style scoped>
/* 樣式 */
.app {
  background-color: #ddd;
  padding: 20px;
  border-radius: 10px;
}

</style>
