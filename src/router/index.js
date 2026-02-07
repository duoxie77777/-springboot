import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import SpotsPage from '../views/SpotsPage.vue'
import SpotDetail from '../views/SpotDetail.vue'
import FoodPage from '../views/FoodPage.vue'
import CulturePage from '../views/CulturePage.vue'
import HotelPage from '../views/HotelPage.vue'
import LoginPage from '../views/LoginPage.vue'
import AdminPage from '../views/admin/AdminPage.vue'
import DashboardPage from '../views/admin/DashboardPage.vue'
import SpotsManage from '../views/admin/SpotsManage.vue'
import FoodManage from '../views/admin/FoodManage.vue'
import HotelManage from '../views/admin/HotelManage.vue'
import CultureManage from '../views/admin/CultureManage.vue'
import UsersManage from '../views/admin/UsersManage.vue'
import BookingsManage from '../views/admin/BookingsManage.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomePage
    },
    {
        path: '/login',
        name: 'Login',
        component: LoginPage
    },
    {
        path: '/spots',
        name: 'Spots',
        component: SpotsPage
    },
    {
        path: '/spots/:id',
        name: 'SpotDetail',
        component: SpotDetail
    },
    {
        path: '/food',
        name: 'Food',
        component: FoodPage
    },
    {
        path: '/culture',
        name: 'Culture',
        component: CulturePage
    },
    {
        path: '/hotel',
        name: 'Hotel',
        component: HotelPage
    },
    {
        path: '/admin',
        component: AdminPage,
        redirect: '/admin/dashboard',
        children: [
            { path: 'dashboard', name: 'AdminDashboard', component: DashboardPage },
            { path: 'spots', name: 'AdminSpots', component: SpotsManage },
            { path: 'food', name: 'AdminFood', component: FoodManage },
            { path: 'hotel', name: 'AdminHotel', component: HotelManage },
            { path: 'culture', name: 'AdminCulture', component: CultureManage },
            { path: 'bookings', name: 'AdminBookings', component: BookingsManage },
            { path: 'users', name: 'AdminUsers', component: UsersManage },
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router
