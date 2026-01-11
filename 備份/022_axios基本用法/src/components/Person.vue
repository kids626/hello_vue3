<template>
 
 <div class="person">
 <h2>當前合為:{{sum}}</h2>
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
import{ref,reactive} from 'vue'
import axios from 'axios'


let sum=ref(0)
let dogList=reactive([
  'https://images.dog.ceo/breeds/pembroke/n02113023_3840.jpg'
])

function add(){
  sum.value++;
}

// 定義一個非同步（async）函式 getDog，用來取得新的狗狗圖片網址
async function getDog() {
  // 發送 GET 請求到狗狗圖片 API，等待請求結果回傳後才繼續往下執行（await 會暫停直到拿到資料）
  // axios.get 回傳的是一個 Promise，這裡透過 await 直接取得回應結果
  //let result = await axios.get('https://dog.ceo/api/breed/pembroke/images/random');
  
  // result.data.message 裡存放著 API 回傳的狗狗圖片網址。用 console.log 印出來方便除錯或觀察。
  //console.log(result.data.message);
  
  // 將拿到的新狗狗圖片網址（result.data.message）加到 dogList 這個陣列中
  // dogList 是 reactive 反應式的，所以畫面會自動更新，新增的狗狗圖片也會顯示在頁面上
  //dogList.push(result.data.message);

  try{
     let result=await axios.get('https://dog.ceo/api/breed/pembroke/images/random');
     dogList.push(result.data.message);
  }catch(errot){
     alert(errot.message);
  }
}
/*
【補充說明】
- async/await 語法讓非同步程式撰寫起來像同步一樣方便易懂。
- axios 是流行的 HTTP 請求函式庫，這裡用來向外部 API 拿取資訊。
- Vue 的 reactive 讓 dogList 的變化能自動反映到畫面上，陣列直接 .push 即可。
- API 每次會回傳一個隨機的柯基（pembroke）圖片網址。
*/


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

