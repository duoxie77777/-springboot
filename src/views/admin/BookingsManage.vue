<template>
  <div class="manage-page">
    <div class="page-toolbar">
      <div class="toolbar-left">
        <el-input v-model="searchText" placeholder="搜索预约项目或预约人..." class="search-input" clearable>
          <template #prefix><i class="fa-solid fa-magnifying-glass"></i></template>
        </el-input>
        <el-select v-model="filterType" placeholder="全部类型" clearable style="width: 140px;">
          <el-option label="住宿预约" value="住宿预约" />
          <el-option label="文化体验" value="文化体验" />
        </el-select>
        <el-select v-model="filterStatus" placeholder="全部状态" clearable style="width: 140px;">
          <el-option label="待确认" value="待确认" />
          <el-option label="已确认" value="已确认" />
          <el-option label="已取消" value="已取消" />
        </el-select>
      </div>
      <div class="toolbar-right">
        <el-button @click="refreshData"><i class="fa-solid fa-rotate"></i> 刷新</el-button>
        <el-button type="danger" plain @click="clearAll" :disabled="bookings.length === 0">清空全部</el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="booking-stats">
      <div class="b-stat-card">
        <div class="b-stat-icon" style="background: #EFF6FF; color: #3B82F6;"><i class="fa-solid fa-calendar-check"></i></div>
        <div class="b-stat-info">
          <div class="b-stat-num">{{ bookings.length }}</div>
          <div class="b-stat-label">总预约数</div>
        </div>
      </div>
      <div class="b-stat-card">
        <div class="b-stat-icon" style="background: #FFFBEB; color: #F59E0B;"><i class="fa-solid fa-clock"></i></div>
        <div class="b-stat-info">
          <div class="b-stat-num">{{ pendingCount }}</div>
          <div class="b-stat-label">待确认</div>
        </div>
      </div>
      <div class="b-stat-card">
        <div class="b-stat-icon" style="background: #ECFDF5; color: #10B981;"><i class="fa-solid fa-check-circle"></i></div>
        <div class="b-stat-info">
          <div class="b-stat-num">{{ confirmedCount }}</div>
          <div class="b-stat-label">已确认</div>
        </div>
      </div>
      <div class="b-stat-card">
        <div class="b-stat-icon" style="background: #F5F3FF; color: #8B5CF6;"><i class="fa-solid fa-bed"></i></div>
        <div class="b-stat-info">
          <div class="b-stat-num">{{ hotelCount }}</div>
          <div class="b-stat-label">住宿预约</div>
        </div>
      </div>
      <div class="b-stat-card">
        <div class="b-stat-icon" style="background: #FDF2F8; color: #EC4899;"><i class="fa-solid fa-masks-theater"></i></div>
        <div class="b-stat-info">
          <div class="b-stat-num">{{ cultureCount }}</div>
          <div class="b-stat-label">文化体验</div>
        </div>
      </div>
    </div>

    <div class="data-table">
      <el-table :data="filteredList" stripe style="width: 100%" empty-text="暂无预约记录">
        <el-table-column label="#" width="50" type="index" />
        <el-table-column prop="type" label="预约类型" width="110">
          <template #default="{ row }">
            <el-tag size="small" :type="row.type === '住宿预约' ? '' : 'success'">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="项目名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="userName" label="预约人" width="110" />
        <el-table-column prop="date" label="预约日期" width="120" />
        <el-table-column prop="detail" label="详细信息" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag size="small" :type="statusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="time" label="提交时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row, $index }">
            <el-button v-if="row.status === '待确认'" size="small" type="success" @click="confirmBooking($index)">确认</el-button>
            <el-button v-if="row.status === '待确认'" size="small" type="warning" @click="cancelBooking($index)">取消</el-button>
            <el-button size="small" type="danger" @click="deleteBooking($index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const BOOKINGS_KEY = 'yunCheng_bookings'
const searchText = ref('')
const filterType = ref('')
const filterStatus = ref('')
const bookings = ref([])

const loadData = () => {
  try {
    bookings.value = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]')
  } catch { bookings.value = [] }
}

const saveData = () => {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings.value))
}

onMounted(() => { loadData() })

const refreshData = () => {
  loadData()
  ElMessage.success('数据已刷新')
}

const pendingCount = computed(() => bookings.value.filter(b => b.status === '待确认').length)
const confirmedCount = computed(() => bookings.value.filter(b => b.status === '已确认').length)
const hotelCount = computed(() => bookings.value.filter(b => b.type === '住宿预约').length)
const cultureCount = computed(() => bookings.value.filter(b => b.type === '文化体验').length)

const filteredList = computed(() => {
  let list = bookings.value
  if (searchText.value) {
    const q = searchText.value.toLowerCase()
    list = list.filter(b => (b.title || '').toLowerCase().includes(q) || (b.userName || '').toLowerCase().includes(q))
  }
  if (filterType.value) {
    list = list.filter(b => b.type === filterType.value)
  }
  if (filterStatus.value) {
    list = list.filter(b => b.status === filterStatus.value)
  }
  return [...list].reverse()
})

const statusType = (status) => {
  const map = { '待确认': 'warning', '已确认': 'success', '已取消': 'info' }
  return map[status] || ''
}

const confirmBooking = (index) => {
  const realIndex = bookings.value.length - 1 - index
  bookings.value[realIndex].status = '已确认'
  saveData()
  ElMessage.success('已确认预约')
}

const cancelBooking = (index) => {
  const realIndex = bookings.value.length - 1 - index
  bookings.value[realIndex].status = '已取消'
  saveData()
  ElMessage.info('已取消预约')
}

const deleteBooking = (index) => {
  ElMessageBox.confirm('确定删除该预约记录？', '提示', { type: 'warning' }).then(() => {
    const realIndex = bookings.value.length - 1 - index
    bookings.value.splice(realIndex, 1)
    saveData()
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const clearAll = () => {
  ElMessageBox.confirm('确定清空所有预约记录？此操作不可恢复。', '警告', { type: 'warning' }).then(() => {
    bookings.value = []
    saveData()
    ElMessage.success('已清空')
  }).catch(() => {})
}
</script>

<style scoped>
.manage-page { width: 100%; }
.page-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; gap: 16px; flex-wrap: wrap; }
.toolbar-left { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
.toolbar-right { display: flex; gap: 12px; }
.search-input { width: 280px; }

.booking-stats {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.b-stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E8EDF2;
}
.b-stat-icon {
  width: 44px; height: 44px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; flex-shrink: 0;
}
.b-stat-info { flex: 1; }
.b-stat-num { font-size: 1.5rem; font-weight: 700; color: #1E293B; }
.b-stat-label { font-size: 0.75rem; color: #94A3B8; }

.data-table { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); border: 1px solid #E8EDF2; }

@media (max-width: 1024px) {
  .booking-stats { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 640px) {
  .booking-stats { grid-template-columns: repeat(2, 1fr); }
}
</style>
