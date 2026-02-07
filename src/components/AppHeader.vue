<template>
  <nav class="app-header" :class="{ 'scrolled': isScrolled }">
    <div class="header-container">
      <div class="logo" @click="goHome">
        云<span>·</span>CHENG
      </div>
      
      <ul class="nav-links">
        <li>
          <router-link to="/" :class="{ active: $route.path === '/' }">
            首页
          </router-link>
        </li>
        <li>
          <router-link to="/spots" :class="{ active: $route.path.startsWith('/spots') }">
            甄选景点
          </router-link>
        </li>
        <li>
          <router-link to="/food" :class="{ active: $route.path.startsWith('/food') }">
            地道美食
          </router-link>
        </li>
        <li>
          <router-link to="/hotel" :class="{ active: $route.path.startsWith('/hotel') }">
            极美住宿
          </router-link>
        </li>
        <li>
          <router-link to="/culture" :class="{ active: $route.path.startsWith('/culture') }">
            民俗文化
          </router-link>
        </li>
      </ul>
      
      <div class="user-panel">
        <div v-if="!userInfo" class="login-actions">
          <el-button 
            type="text" 
            class="user-btn"
            @click="goLogin"
          >
            <i class="fa-regular fa-user"></i>
            登录
          </el-button>
        </div>
        <div v-else class="user-info">
          <el-dropdown @command="handleUserAction">
            <div class="user-avatar">
              <img :src="userInfo.avatar" :alt="userInfo.username">
              <span class="username">{{ userInfo.username }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="orders">我的订单</el-dropdown-item>
                <el-dropdown-item command="favorites">我的收藏</el-dropdown-item>
                <el-dropdown-item command="admin" icon="Setting">管理后台</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
        <el-button 
          type="primary" 
          size="small"
          class="customize-btn"
          @click="startCustomize"
        >
          开始定制
        </el-button>
      </div>
      
      <!-- 移动端菜单按钮 -->
      <div class="mobile-menu-btn" @click="toggleMobileMenu">
        <i class="fa-solid fa-bars" v-if="!showMobileMenu"></i>
        <i class="fa-solid fa-times" v-else></i>
      </div>
    </div>
    
    <!-- 移动端菜单 -->
    <div class="mobile-menu" :class="{ show: showMobileMenu }">
      <ul class="mobile-nav-links">
        <li @click="closeMobileMenu">
          <router-link to="/">首页</router-link>
        </li>
        <li @click="closeMobileMenu">
          <router-link to="/spots">甄选景点</router-link>
        </li>
        <li @click="closeMobileMenu">
          <router-link to="/food">地道美食</router-link>
        </li>
        <li @click="closeMobileMenu">
          <router-link to="/hotel">极美住宿</router-link>
        </li>
        <li @click="closeMobileMenu">
          <router-link to="/culture">民俗文化</router-link>
        </li>
      </ul>
      <div class="mobile-user-panel">
        <el-button v-if="!userInfo" type="primary" block @click="goLogin">
          登录 / 注册
        </el-button>
        <div v-else class="mobile-user-info">
          <div class="user-avatar-mobile">
            <img :src="userInfo.avatar" :alt="userInfo.username">
            <span>{{ userInfo.username }}</span>
          </div>
          <el-button type="primary" block @click="startCustomize">
            开始定制
          </el-button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElButton, ElMessage, ElDropdown, ElDropdownMenu, ElDropdownItem } from 'element-plus'

const CURRENT_USER_KEY = 'yunCheng_currentUser'

const router = useRouter()
const route = useRoute()
const isScrolled = ref(false)
const showMobileMenu = ref(false)
const userInfo = ref(null)

// 页面加载时恢复登录状态
const restoreUser = () => {
  try {
    const saved = localStorage.getItem(CURRENT_USER_KEY)
    if (saved) {
      userInfo.value = JSON.parse(saved)
    }
  } catch {
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const goHome = () => {
  router.push('/')
}

const goLogin = () => {
  closeMobileMenu()
  router.push({ path: '/login', query: { redirect: route.fullPath } })
}

const handleUserAction = (command) => {
  switch (command) {
    case 'profile':
      ElMessage.info('个人中心功能开发中...')
      break
    case 'orders':
      ElMessage.info('订单管理功能开发中...')
      break
    case 'favorites':
      ElMessage.info('收藏功能开发中...')
      break
    case 'admin':
      router.push('/admin')
      break
    case 'logout':
      userInfo.value = null
      localStorage.removeItem(CURRENT_USER_KEY)
      ElMessage.success('已退出登录')
      break
  }
}

const startCustomize = () => {
  if (!userInfo.value) {
    ElMessage.warning('请先登录后再定制旅行方案')
    goLogin()
    return
  }
  ElMessage.success('开始为您定制专属旅行方案...')
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

// 监听 storage 变化（登录页登录后回来能刷新状态）
const handleStorageChange = () => {
  restoreUser()
}

onMounted(() => {
  restoreUser()
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('storage', handleStorageChange)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('storage', handleStorageChange)
})
</script>

<style scoped>
:root {
  --primary-gold: #D4A373;
  --deep-green: #1B4332;
  --accent-orange: #EF7C52;
  --bg-light: #F8F9FA;
  --glass: rgba(255, 255, 255, 0.95);
  --font-main: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  z-index: 1000;
  background: var(--glass);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.app-header.scrolled {
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 2px 20px rgba(0,0,0,0.1);
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 6%;
  max-width: 1400px;
  margin: 0 auto;
}

.logo {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--deep-green);
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logo:hover,
.logo:focus {
  transform: none;
  color: var(--accent-orange);
}

.logo span {
  color: var(--accent-orange);
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 35px;
  margin: 0;
  padding: 0;
}

.nav-links a {
  text-decoration: none;
  color: #444;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  padding: 8px 0;
}

.nav-links a:hover,
.nav-links a:focus {
  color: var(--deep-green);
  transform: none;
}

.nav-links a.active {
  color: var(--deep-green);
  font-weight: 600;
}

.nav-links a.active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--accent-orange);
  border-radius: 1px;
}

.user-panel {
  display: flex;
  align-items: center;
  gap: 15px;
}

.login-actions {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-avatar {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 20px;
  transition: all 0.2s ease;
}

.user-avatar:hover {
  background: rgba(27, 67, 50, 0.1);
}

.user-avatar img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.username {
  font-size: 0.9rem;
  font-weight: 500;
  color: #374151;
}

.mobile-user-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.user-avatar-mobile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
}

.user-avatar-mobile img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.user-avatar-mobile span {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1B4332;
}

.user-btn {
  font-size: 1.2rem;
  color: #6B7280;
  transition: all 0.2s ease;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
}

.user-btn:hover,
.user-btn:focus {
  color: var(--deep-green);
  background: rgba(27, 67, 50, 0.1);
  transform: none;
}

.customize-btn {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%);
  border: none;
  border-radius: 20px;
  padding: 10px 24px;
  font-weight: 600;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 15px rgba(27, 67, 50, 0.25);
  transition: all 0.2s ease;
}

.customize-btn:hover,
.customize-btn:focus {
  background: linear-gradient(135deg, #EF7C52 0%, #E85A4F 100%);
  box-shadow: 0 6px 20px rgba(239, 124, 82, 0.3);
  transform: none;
}

.customize-btn:active {
  transform: scale(0.98);
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  font-size: 1.5rem;
  color: var(--deep-green);
  cursor: pointer;
  transition: all 0.3s ease;
}

.mobile-menu-btn:hover,
.mobile-menu-btn:focus {
  color: var(--accent-orange);
  transform: none;
}

/* 移动端菜单 */
.mobile-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid rgba(0,0,0,0.1);
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
  transform: translateY(-100%);
  opacity: 0;
  transition: all 0.3s ease;
}

.mobile-menu.show {
  transform: translateY(0);
  opacity: 1;
}

.mobile-nav-links {
  list-style: none;
  margin: 0;
  padding: 20px 0;
}

.mobile-nav-links li {
  padding: 0 6%;
}

.mobile-nav-links a {
  display: block;
  padding: 15px 0;
  text-decoration: none;
  color: #444;
  font-size: 1.1rem;
  font-weight: 500;
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.3s ease;
}

.mobile-nav-links a:hover,
.mobile-nav-links a.router-link-active {
  color: var(--deep-green);
  background: rgba(27, 67, 50, 0.05);
}

.mobile-user-panel {
  padding: 20px 6% 30px;
  border-top: 1px solid #f0f0f0;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .header-container {
    padding: 0 4%;
  }
  
  .nav-links {
    gap: 25px;
  }
}

@media (max-width: 968px) {
  .header-container {
    padding: 0 4%;
  }
  
  .nav-links,
  .user-panel {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .mobile-menu {
    display: block;
  }
}

@media (max-width: 480px) {
  .logo {
    font-size: 1.3rem;
  }
  
  .header-container {
    padding: 0 20px;
  }
  
  .mobile-nav-links a {
    font-size: 1rem;
    padding: 12px 0;
  }
}
</style>
