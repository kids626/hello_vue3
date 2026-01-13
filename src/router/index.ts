//1.引入路由器
import {createRouter,createWebHistory} from 'vue-router'

//引入組件
import Home from '@/pages/Home.vue'
import News from '@/pages/News.vue'
import About from '@/pages/About.vue'

//2.創建路由器  
const router = createRouter({
    history:createWebHistory(),//路由器的工作模式
    routes:[//一個一個的路由規則，每一個路由規則對應一個組件
        {
            path:'/home',
            component:Home
        },
        {
            path:'/news',
            component:News
        },
        {
            path:'/about',
            component:About
        }
    ]

})

export default router //暴露出去router