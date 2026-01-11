import{ref,onMounted,computed} from 'vue'

export default function (){     
    //定義數據
     let sum=ref(0)

     let bigSum= computed(()=>{
        return sum.value*10;
     })
     //定義方法
     function add(){
       sum.value++;
     }


     onMounted(()=>{
        add();
    })

     //向外部提供東西(提供給組件使用)
     return {sum,add,bigSum}
}

