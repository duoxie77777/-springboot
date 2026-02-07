<template>
  <div class="admin-layout">
    <!-- 侧边栏 -->
    <aside class="admin-sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="admin-logo" v-show="!sidebarCollapsed">
          <span class="logo-text">云程</span>
          <span class="logo-sub">管理中心</span>
        </div>
        <button class="collapse-btn" @click="sidebarCollapsed = !sidebarCollapsed">
          <i :class="sidebarCollapsed ? 'fa-solid fa-angles-right' : 'fa-solid fa-angles-left'"></i>
        </button>
      </div>

      <nav class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: currentRoute === item.path }"
        >
          <i :class="item.icon"></i>
          <span v-show="!sidebarCollapsed">{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <router-link to="/" class="nav-item back-home">
          <i class="fa-solid fa-arrow-left"></i>
          <span v-show="!sidebarCollapsed">返回前台</span>
        </router-link>
      </div>
    </aside>

    <!-- 主内容区 -->
    <div class="admin-main" :class="{ expanded: sidebarCollapsed }">
      <header class="admin-topbar">
        <div class="topbar-left">
          <h2>{{ currentPageTitle }}</h2>
          <span class="breadcrumb">管理后台 / {{ currentPageTitle }}</span>
        </div>
        <div class="topbar-right">
          <div class="topbar-actions">
            <span class="current-time">{{ currentTime }}</span>
            <span class="admin-user">
              <i class="fa-solid fa-user-shield"></i>
              {{ currentUser }}
            </span>
            <el-button size="small" type="danger" plain @click="handleLogout">退出登录</el-button>
          </div>
        </div>
      </header>

      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElButton, ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const sidebarCollapsed = ref(false)
const currentTime = ref('')

const menuItems = [
  { path: '/admin/dashboard', label: '数据概览', icon: 'fa-solid fa-chart-pie' },
  { path: '/admin/spots', label: '景点管理', icon: 'fa-solid fa-mountain-sun' },
  { path: '/admin/food', label: '美食管理', icon: 'fa-solid fa-utensils' },
  { path: '/admin/hotel', label: '住宿管理', icon: 'fa-solid fa-bed' },
  { path: '/admin/culture', label: '文化管理', icon: 'fa-solid fa-masks-theater' },
  { path: '/admin/bookings', label: '预约管理', icon: 'fa-solid fa-calendar-check' },
  { path: '/admin/users', label: '用户管理', icon: 'fa-solid fa-users' },
]

const currentRoute = computed(() => route.path)

const currentPageTitle = computed(() => {
  const item = menuItems.find(m => m.path === route.path)
  return item ? item.label : '管理后台'
})

const currentUser = computed(() => {
  try {
    const user = JSON.parse(localStorage.getItem('yunCheng_currentUser') || '{}')
    return user.username || '管理员'
  } catch { return '管理员' }
})

let timer = null
const updateTime = () => {
  const now = new Date()
  currentTime.value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

const handleLogout = () => {
  localStorage.removeItem('yunCheng_currentUser')
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #EFF3F8;
  width: 100%;
}

/* 侧边栏 - 蓝白色调 */
.admin-sidebar {
  width: 240px;
  background: linear-gradient(180deg, #1A3A5C 0%, #0F2440 100%);
  color: white;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  box-shadow: 2px 0 15px rgba(15, 36, 64, 0.3);
}
.admin-sidebar.collapsed { width: 64px; }

.sidebar-header {
  padding: 20px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  min-height: 68px;
}

.admin-logo { display: flex; flex-direction: column; }
.logo-text { font-size: 1.4rem; font-weight: 800; letter-spacing: 3px; color: #60A5FA; }
.logo-sub { font-size: 0.7rem; opacity: 0.6; letter-spacing: 2px; margin-top: 2px; }

.collapse-btn {
  background: none; border: none; color: rgba(255,255,255,0.5);
  cursor: pointer; font-size: 0.9rem; padding: 6px;
  transition: color 0.2s;
}
.collapse-btn:hover { color: white; }

.sidebar-nav { flex: 1; padding: 12px 8px; overflow-y: auto; }

.nav-item {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 16px; border-radius: 8px;
  color: rgba(255,255,255,0.65); text-decoration: none;
  font-size: 0.9rem; transition: all 0.2s; margin-bottom: 4px;
  white-space: nowrap;
}
.nav-item:hover { background: rgba(96, 165, 250, 0.15); color: white; }
.nav-item.active {
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.3), rgba(59, 130, 246, 0.2));
  color: #60A5FA;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(96, 165, 250, 0.15);
}
.nav-item i { width: 20px; text-align: center; font-size: 1rem; }

.sidebar-footer { padding: 12px 8px; border-top: 1px solid rgba(255,255,255,0.08); }
.back-home { color: rgba(255,255,255,0.4); }
.back-home:hover { color: white; background: rgba(255,255,255,0.06); }

/* 主区域 */
.admin-main {
  flex: 1;
  margin-left: 240px;
  transition: margin-left 0.3s ease;
  display: flex;
  flex-direction: column;
  width: calc(100% - 240px);
}
.admin-main.expanded { margin-left: 64px; width: calc(100% - 64px); }

.admin-topbar {
  height: 64px; background: white;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 32px; box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  position: sticky; top: 0; z-index: 50;
  border-bottom: 1px solid #E8EDF2;
}
.topbar-left h2 { font-size: 1.15rem; color: #1A3A5C; font-weight: 700; margin: 0; line-height: 1.2; }
.breadcrumb { font-size: 0.75rem; color: #94A3B8; }
.topbar-right { display: flex; align-items: center; gap: 16px; }
.topbar-actions { display: flex; align-items: center; gap: 16px; }
.current-time { font-size: 0.8rem; color: #94A3B8; font-family: monospace; }
.admin-user { font-size: 0.85rem; color: #475569; display: flex; align-items: center; gap: 6px; background: #F1F5F9; padding: 6px 12px; border-radius: 6px; }
.admin-user i { color: #3B82F6; }

.admin-content { padding: 24px 32px; flex: 1; width: 100%; }

@media (max-width: 768px) {
  .admin-sidebar { width: 64px; }
  .admin-sidebar .sidebar-header .admin-logo { display: none; }
  .admin-sidebar .nav-item span { display: none; }
  .admin-main { margin-left: 64px; width: calc(100% - 64px); }
}
</style>
