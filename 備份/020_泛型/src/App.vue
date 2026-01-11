<template>
  <!-- html -->  
  <div class="app">  
    <!-- 組件標籤 -->
    <Person/> 
  </div>
</template>

<script lang="ts" setup name="App">  
  // 導入(引入) Person 子組件，路徑指向 components 資料夾下的 Person.vue 檔案
  // 這樣才能在本檔案(App.vue)中直接使用 <Person /> 標籤
  import Person from './components/Person.vue';
  // 注意：這裡使用的是 ES6 的 import 語法，只能在 script 標籤(特別是帶 setup 的語法)中使用

  // script 標籤的屬性說明：
  // lang="ts" 代表這裡可以寫 TypeScript 語法，讓開發時有型別檢查的好處
  // setup 是 Vue 3 的組件語法糖，讓元件邏輯更加精簡直觀
  // name="App" 則是給該元件取一個名稱"App"，方便除錯或 devtools 檢查
</script>
