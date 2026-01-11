<template>
 
 <div class="person">
 <h2>當前合為:{{sum}}，放大10倍後為:{{bigSum}}</h2>
 <button @click="add">點我加sum+1</button>
 <hr>
  <!-- 
    v-for="(dog,index) in dogList"：
      這行是 Vue 的「v-for」指令，表示要對 dogList 陣列中的每個元素進行重複渲染。
      (dog, index)：這裡 dog 代表當前迭代到的狗狗圖片網址，index 則是該狗狗在陣列中的索引（從 0 開始）。

    :src="dog"：
      這是動態綁定 img 標籤的 src 屬性，也就是把當前這筆資料的網址 dog 放進 src，
      讓圖片正確載入對應的圖片網址。

    :key="index"：
      每個用 v-for 渲染出來的 item 建議都加上唯一 key，這裡用 index 當作 key，
      雖然如果資料有 id，建議用 id，但 index 在這裡也能避免渲染異常。
    -->

  <img v-for="(dog, index) in dogList" :src="dog" :key="index">
  <br>
  <button @click="getDog">再來一隻狗狗</button>
 </div>

</template>

<!-- 原本寫在data中的資料，現在寫在setup中，vue3中使用setup來定義組件 -->
<script setup lang="ts" name="Person">
import useSum from '@/hooks/useSum'
import useDog from '@/hooks/useDog'

// 從自訂的 useSum hook 中取得 sum、add 及 bigSum，方便在組件中直接使用
// const { sum, add, bigSum } = useSum()
// - useSum() 是一個自定義的 Hook（組件邏輯封裝），回傳一個物件，內含 sum(數值)、add(遞增數值的方法)、bigSum(sum 放大10倍的計算結果)
// - 這裡用「結構賦值」的方法把它們一行取出，不用寫 sum.value 之類的長名稱，方便後續在模板或方法中直接使用
const { sum, add, bigSum } = useSum()

// 同理，從自訂的 useDog hook 把 dogList 與 getDog 方法取出來
// const { dogList, getDog } = useDog()
// - useDog() 回傳一個包含 dogList 與 getDog 的物件
// - dogList: 存放狗狗圖片網址的陣列 (reactive形式, 變動會自動反映畫面)
// - getDog: 取得最新一隻狗狗圖片並加入 dogList 的方法（內部用 axios 非同步請求 api）
// - 這邊一樣用「結構賦值」取用，比直接用 useDog().dogList 操作方便，也讓變數名稱直觀
const { dogList, getDog } = useDog()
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

img{
  height: 200px;
  margin-right: 10px;
}

</style>

