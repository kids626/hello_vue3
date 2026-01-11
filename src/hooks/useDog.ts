import { ref, reactive, onMounted } from 'vue'
import axios from 'axios'

export default function () {
    let dogList = reactive([
        'https://images.dog.ceo/breeds/pembroke/n02113023_3840.jpg'
    ])

    async function getDog() {

        try {
            let result = await axios.get('https://dog.ceo/api/breed/pembroke/images/random');
            dogList.push(result.data.message);
        } catch (errot) {
            alert(errot.message);
        }
    }

    onMounted(() => {
        getDog();
    })
    
    //向外部提供東西(提供給組件使用)
    return { dogList, getDog }
}


/*
【補充說明】
- async/await 語法讓非同步程式撰寫起來像同步一樣方便易懂。
- axios 是流行的 HTTP 請求函式庫，這裡用來向外部 API 拿取資訊。
- Vue 的 reactive 讓 dogList 的變化能自動反映到畫面上，陣列直接 .push 即可。
- API 每次會回傳一個隨機的柯基（pembroke）圖片網址。
*/