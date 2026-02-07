<template>
  <div class="manage-page">
    <div class="page-toolbar">
      <el-input v-model="searchText" placeholder="搜索用户名或邮箱..." class="search-input" clearable>
        <template #prefix><i class="fa-solid fa-magnifying-glass"></i></template>
      </el-input>
      <el-button type="primary" @click="refreshUsers">
        <i class="fa-solid fa-rotate"></i> 刷新数据
      </el-button>
    </div>

    <div class="data-table">
      <el-table :data="filteredUsers" stripe style="width: 100%" empty-text="暂无注册用户">
        <el-table-column label="#" width="60" type="index" />
        <el-table-column label="头像" width="80">
          <template #default="{ row }">
            <img :src="row.avatar" class="user-avatar" />
          </template>
        </el-table-column>
        <el-table-column prop="username" label="用户名" min-width="140" />
        <el-table-column prop="email" label="邮箱" min-width="200" />
        <el-table-column prop="level" label="等级" width="120">
          <template #default="{ row }">
            <el-tag size="small" :type="row.level === '管理员' ? 'danger' : 'info'">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="注册时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.registerTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row, $index }">
            <el-button size="small" @click="toggleLevel(row, $index)">
              {{ row.level === '管理员' ? '降为普通' : '设为管理员' }}
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete($index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 用户统计 -->
    <div class="user-stats">
      <div class="stat-item">
        <div class="stat-num">{{ users.length }}</div>
        <div class="stat-desc">总注册用户</div>
      </div>
      <div class="stat-item">
        <div class="stat-num">{{ users.filter(u => u.level === '管理员').length }}</div>
        <div class="stat-desc">管理员数量</div>
      </div>
      <div class="stat-item">
        <div class="stat-num">{{ todayCount }}</div>
        <div class="stat-desc">今日新增</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const USERS_KEY = 'yunCheng_users'
const searchText = ref('')
const users = ref([])

const loadUsers = () => {
  try {
    users.value = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch { users.value = [] }
}

const saveUsers = () => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users.value))
}

onMounted(() => { loadUsers() })

const refreshUsers = () => {
  loadUsers()
  ElMessage.success('数据已刷新')
}

const filteredUsers = computed(() => {
  if (!searchText.value) return users.value
  const q = searchText.value.toLowerCase()
  return users.value.filter(u =>
    u.username.toLowerCase().includes(q) || (u.email && u.email.toLowerCase().includes(q))
  )
})

const todayCount = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return users.value.filter(u => u.registerTime && u.registerTime.startsWith(today)).length
})

const formatDate = (str) => {
  if (!str) return '-'
  try {
    const d = new Date(str)
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`
  } catch { return str }
}

const toggleLevel = (row, index) => {
  users.value[index].level = row.level === '管理员' ? '普通会员' : '管理员'
  saveUsers()
  ElMessage.success(`已${users.value[index].level === '管理员' ? '提升为管理员' : '降为普通会员'}`)
}

const handleDelete = (index) => {
  ElMessageBox.confirm('确定删除该用户？此操作不可恢复。', '警告', { type: 'warning' }).then(() => {
    users.value.splice(index, 1)
    saveUsers()
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.manage-page { width: 100%; }
.page-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; gap: 16px; }
.search-input { max-width: 320px; }
.data-table { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); border: 1px solid #E8EDF2; margin-bottom: 24px; }
.user-avatar { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid #E8EDF2; }
.page-toolbar :deep(.el-button--primary) { background: #3B82F6 !important; border-color: #3B82F6 !important; }
.page-toolbar :deep(.el-button--primary:hover) { background: #2563EB !important; border-color: #2563EB !important; }

.user-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
}
.stat-item {
  background: white; border-radius: 12px; padding: 24px; text-align: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04); border: 1px solid #E8EDF2;
}
.stat-num { font-size: 2rem; font-weight: 700; color: #3B82F6; }
.stat-desc { font-size: 0.85rem; color: #94A3B8; margin-top: 4px; }
</style>
