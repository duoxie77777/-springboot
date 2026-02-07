<template>
  <div class="dashboard">
    <!-- 欢迎横幅 -->
    <div class="welcome-banner">
      <div class="welcome-text">
        <h2>欢迎回来，{{ adminName }}</h2>
        <p>{{ greeting }}，以下是系统运营概况</p>
      </div>
      <div class="welcome-stats">
        <div class="mini-stat">
          <span class="mini-num">{{ totalBookings }}</span>
          <span class="mini-label">总预约</span>
        </div>
        <div class="mini-stat">
          <span class="mini-num">{{ todayVisits }}</span>
          <span class="mini-label">今日访客</span>
        </div>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card" v-for="stat in stats" :key="stat.label">
        <div class="stat-icon" :style="{ background: stat.bg }">
          <i :class="stat.icon" :style="{ color: stat.color }"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
        <div class="stat-trend" :class="stat.trend > 0 ? 'up' : 'down'">
          <i :class="stat.trend > 0 ? 'fa-solid fa-arrow-up' : 'fa-solid fa-arrow-down'"></i>
          {{ Math.abs(stat.trend) }}%
        </div>
      </div>
    </div>

    <!-- 图表区 -->
    <div class="chart-row">
      <div class="chart-card wide">
        <div class="chart-header">
          <h3><i class="fa-solid fa-chart-line"></i> 近7日访问趋势</h3>
        </div>
        <div class="chart-body bar-chart">
          <div class="bar-item" v-for="(item, i) in visitData" :key="i">
            <div class="bar-value">{{ item.value }}</div>
            <div class="bar-wrapper">
              <div class="bar" :style="{ height: item.value / maxVisit * 100 + '%' }"></div>
            </div>
            <span class="bar-label">{{ item.day }}</span>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <div class="chart-header">
          <h3><i class="fa-solid fa-chart-pie"></i> 内容分布</h3>
        </div>
        <div class="chart-body donut-chart">
          <div class="donut-visual">
            <div class="donut-ring">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#E8EDF2" stroke-width="12"/>
                <circle v-for="(seg, i) in donutSegments" :key="i"
                  cx="50" cy="50" r="40" fill="none"
                  :stroke="seg.color" stroke-width="12"
                  :stroke-dasharray="seg.dash"
                  :stroke-dashoffset="seg.offset"
                  stroke-linecap="round"
                />
              </svg>
              <div class="donut-center">
                <div class="donut-total">{{ totalContent }}</div>
                <div class="donut-text">总内容</div>
              </div>
            </div>
          </div>
          <div class="donut-legend">
            <div class="legend-item" v-for="item in contentDistribution" :key="item.label">
              <span class="legend-dot" :style="{ background: item.color }"></span>
              <span class="legend-text">{{ item.label }}</span>
              <span class="legend-value">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 预约管理 + 最近评论 -->
    <div class="data-row">
      <div class="chart-card wide">
        <div class="chart-header">
          <h3><i class="fa-solid fa-calendar-check"></i> 最新预约记录</h3>
          <router-link to="/admin/bookings" class="view-all">查看全部 <i class="fa-solid fa-arrow-right"></i></router-link>
        </div>
        <div class="booking-table-wrap">
          <el-table :data="recentBookings" stripe size="small" empty-text="暂无预约" style="width:100%">
            <el-table-column prop="type" label="类型" width="90">
              <template #default="{ row }">
                <el-tag size="small" :type="bookingTagType(row.type)">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="title" label="项目名称" min-width="160" />
            <el-table-column prop="userName" label="预约人" width="100" />
            <el-table-column prop="date" label="预约日期" width="120" />
            <el-table-column prop="status" label="状态" width="90">
              <template #default="{ row }">
                <el-tag size="small" :type="row.status === '已确认' ? 'success' : row.status === '待确认' ? 'warning' : 'info'">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="time" label="提交时间" width="160" />
          </el-table>
        </div>
      </div>

      <div class="chart-card">
        <div class="chart-header">
          <h3><i class="fa-solid fa-comments"></i> 最新用户评论</h3>
        </div>
        <div class="comment-list">
          <div class="comment-item" v-for="(c, i) in recentComments" :key="i">
            <div class="comment-avatar">{{ c.author.charAt(0) }}</div>
            <div class="comment-body">
              <div class="comment-meta">
                <span class="comment-author">{{ c.author }}</span>
                <span class="comment-time">{{ c.time }}</span>
              </div>
              <div class="comment-text">{{ c.content }}</div>
              <div class="comment-target">
                <el-tag size="small" type="info">{{ c.target }}</el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作记录 + 热门排行 -->
    <div class="recent-section">
      <div class="chart-card">
        <div class="chart-header">
          <h3><i class="fa-solid fa-clock-rotate-left"></i> 最近操作记录</h3>
        </div>
        <div class="activity-list">
          <div class="activity-item" v-for="(act, i) in recentActivities" :key="i">
            <div class="activity-icon" :style="{ background: act.bg, color: act.color }">
              <i :class="act.icon"></i>
            </div>
            <div class="activity-info">
              <div class="activity-text">{{ act.text }}</div>
              <div class="activity-time">{{ act.time }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <div class="chart-header">
          <h3><i class="fa-solid fa-fire-flame-curved"></i> 热门内容 TOP5</h3>
        </div>
        <div class="rank-list">
          <div class="rank-item" v-for="(item, i) in hotContent" :key="i">
            <span class="rank-num" :class="{ top: i < 3 }">{{ i + 1 }}</span>
            <div class="rank-info">
              <span class="rank-title">{{ item.title }}</span>
              <span class="rank-cat">{{ item.category }}</span>
            </div>
            <span class="rank-heat">{{ item.heat }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 快捷操作 -->
    <div class="quick-actions">
      <div class="chart-header" style="margin-bottom: 16px;">
        <h3><i class="fa-solid fa-bolt"></i> 快捷操作</h3>
      </div>
      <div class="actions-grid">
        <router-link to="/admin/spots" class="action-card">
          <i class="fa-solid fa-mountain-sun"></i>
          <span>管理景点</span>
        </router-link>
        <router-link to="/admin/food" class="action-card">
          <i class="fa-solid fa-utensils"></i>
          <span>管理美食</span>
        </router-link>
        <router-link to="/admin/hotel" class="action-card">
          <i class="fa-solid fa-bed"></i>
          <span>管理住宿</span>
        </router-link>
        <router-link to="/admin/culture" class="action-card">
          <i class="fa-solid fa-masks-theater"></i>
          <span>管理文化</span>
        </router-link>
        <router-link to="/admin/bookings" class="action-card">
          <i class="fa-solid fa-calendar-check"></i>
          <span>预约管理</span>
        </router-link>
        <router-link to="/admin/users" class="action-card">
          <i class="fa-solid fa-users"></i>
          <span>用户管理</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElTable, ElTableColumn, ElTag } from 'element-plus'

const adminName = computed(() => {
  try {
    const user = JSON.parse(localStorage.getItem('yunCheng_currentUser') || '{}')
    return user.username || '管理员'
  } catch { return '管理员' }
})

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '夜深了，注意休息'
  if (h < 12) return '上午好'
  if (h < 18) return '下午好'
  return '晚上好'
})

const todayVisits = ref(Math.floor(Math.random() * 500 + 300))

const stats = ref([
  { label: '景点总数', value: 6, icon: 'fa-solid fa-mountain-sun', color: '#3B82F6', bg: '#EFF6FF', trend: 12 },
  { label: '美食总数', value: 4, icon: 'fa-solid fa-utensils', color: '#F59E0B', bg: '#FFFBEB', trend: 8 },
  { label: '住宿总数', value: 4, icon: 'fa-solid fa-bed', color: '#8B5CF6', bg: '#F5F3FF', trend: 15 },
  { label: '文化体验', value: 6, icon: 'fa-solid fa-masks-theater', color: '#EC4899', bg: '#FDF2F8', trend: 5 },
  { label: '总预约数', value: 0, icon: 'fa-solid fa-calendar-check', color: '#10B981', bg: '#ECFDF5', trend: 22 },
  { label: '注册用户', value: 0, icon: 'fa-solid fa-users', color: '#6366F1', bg: '#EEF2FF', trend: -3 },
])

const totalBookings = ref(0)

onMounted(() => {
  try {
    const users = JSON.parse(localStorage.getItem('yunCheng_users') || '[]')
    stats.value[5].value = users.length
  } catch {}
  try {
    const bookings = JSON.parse(localStorage.getItem('yunCheng_bookings') || '[]')
    stats.value[4].value = bookings.length
    totalBookings.value = bookings.length
  } catch {}
})

const visitData = ref([
  { day: '周一', value: 320 },
  { day: '周二', value: 450 },
  { day: '周三', value: 380 },
  { day: '周四', value: 520 },
  { day: '周五', value: 680 },
  { day: '周六', value: 890 },
  { day: '周日', value: 760 },
])

const maxVisit = computed(() => Math.max(...visitData.value.map(d => d.value)))

const contentDistribution = ref([
  { label: '景点', value: 6, color: '#3B82F6' },
  { label: '美食', value: 4, color: '#F59E0B' },
  { label: '住宿', value: 4, color: '#8B5CF6' },
  { label: '民俗文化', value: 6, color: '#EC4899' },
])

const totalContent = computed(() => contentDistribution.value.reduce((s, c) => s + c.value, 0))

const donutSegments = computed(() => {
  const total = totalContent.value
  const circumference = 2 * Math.PI * 40
  let offset = 0
  return contentDistribution.value.map(item => {
    const pct = item.value / total
    const dash = `${pct * circumference} ${(1 - pct) * circumference}`
    const seg = { color: item.color, dash, offset: -offset + circumference * 0.25 }
    offset += pct * circumference
    return seg
  })
})

const recentBookings = computed(() => {
  try {
    const bookings = JSON.parse(localStorage.getItem('yunCheng_bookings') || '[]')
    return bookings.slice(-8).reverse()
  } catch { return [] }
})

const bookingTagType = (type) => {
  const map = { '住宿预约': '', '文化体验': 'success', '景点预约': 'warning' }
  return map[type] || 'info'
}

const recentComments = ref([
  { author: '小李子', time: '2分钟前', content: '这家店的汤头真的绝，蒙自米线那种韧劲儿是外地学不来的。', target: '传统过桥米线' },
  { author: '大理猫', time: '15分钟前', content: '老板推荐加点薄荷，试了下，清爽去油腻，很有新意！', target: '传统过桥米线' },
  { author: '背包客Andy', time: '1小时前', content: '雨崩真的是世外桃源，值得一去再去！', target: '雨崩村' },
  { author: '文艺范', time: '3小时前', content: '扎染体验特别治愈，蓝白的纹路每次都不一样', target: '白族扎染' },
])

const recentActivities = ref([
  { text: '新增景点「泸沽湖：东方女儿国」', time: '2分钟前', icon: 'fa-solid fa-plus', color: '#3B82F6', bg: '#EFF6FF' },
  { text: '更新美食「传统过桥米线」信息', time: '15分钟前', icon: 'fa-solid fa-pen', color: '#F59E0B', bg: '#FFFBEB' },
  { text: '新用户「旅行者小王」注册', time: '1小时前', icon: 'fa-solid fa-user-plus', color: '#6366F1', bg: '#EEF2FF' },
  { text: '收到新住宿预约申请', time: '2小时前', icon: 'fa-solid fa-calendar-check', color: '#10B981', bg: '#ECFDF5' },
  { text: '新增文化体验「白族扎染」', time: '3小时前', icon: 'fa-solid fa-palette', color: '#EC4899', bg: '#FDF2F8' },
  { text: '用户「大理猫」发表评论', time: '4小时前', icon: 'fa-solid fa-comment', color: '#8B5CF6', bg: '#F5F3FF' },
])

const hotContent = ref([
  { title: '雨崩村：徒步者的天堂', heat: '5.0分', category: '景点' },
  { title: '传统过桥米线', heat: '99k+', category: '美食' },
  { title: '松赞香格里拉林卡', heat: '4.9分', category: '住宿' },
  { title: '泸沽湖：东方女儿国', heat: '4.9分', category: '景点' },
  { title: '版纳傣族泼水节', heat: '4.8分', category: '文化' },
])
</script>

<style scoped>
.dashboard { width: 100%; }

/* 欢迎横幅 */
.welcome-banner {
  background: linear-gradient(135deg, #1A3A5C 0%, #2563EB 100%);
  border-radius: 16px;
  padding: 32px 40px;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  box-shadow: 0 4px 20px rgba(37, 99, 235, 0.2);
}
.welcome-text h2 { margin: 0 0 6px; font-size: 1.5rem; font-weight: 700; }
.welcome-text p { margin: 0; opacity: 0.8; font-size: 0.9rem; }
.welcome-stats { display: flex; gap: 40px; }
.mini-stat { text-align: center; }
.mini-num { display: block; font-size: 2rem; font-weight: 800; }
.mini-label { font-size: 0.8rem; opacity: 0.7; }

/* 统计卡片 */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E8EDF2;
  transition: all 0.2s;
}
.stat-card:hover { box-shadow: 0 4px 15px rgba(0,0,0,0.08); transform: translateY(-2px); }

.stat-icon {
  width: 44px; height: 44px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; flex-shrink: 0;
}

.stat-info { flex: 1; min-width: 0; }
.stat-value { font-size: 1.5rem; font-weight: 700; color: #1E293B; line-height: 1.2; }
.stat-label { font-size: 0.75rem; color: #94A3B8; margin-top: 2px; white-space: nowrap; }

.stat-trend {
  font-size: 0.7rem; font-weight: 600; padding: 3px 6px;
  border-radius: 4px; white-space: nowrap;
}
.stat-trend.up { color: #10b981; background: #ecfdf5; }
.stat-trend.down { color: #ef4444; background: #fef2f2; }

/* 图表区 */
.chart-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.data-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.chart-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E8EDF2;
}

.chart-header {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.chart-header h3 { font-size: 0.95rem; color: #1E293B; font-weight: 600; margin: 0; display: flex; align-items: center; gap: 8px; }
.chart-header h3 i { color: #3B82F6; font-size: 0.9rem; }
.view-all { font-size: 0.8rem; color: #3B82F6; text-decoration: none; display: flex; align-items: center; gap: 4px; }
.view-all:hover { text-decoration: underline; }

/* 柱状图 */
.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  height: 220px;
  padding-top: 10px;
}

.bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bar-value { font-size: 0.7rem; color: #94A3B8; margin-bottom: 4px; font-weight: 600; }

.bar-wrapper {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar {
  width: 36px;
  background: linear-gradient(180deg, #3B82F6 0%, #60A5FA 100%);
  border-radius: 6px 6px 0 0;
  transition: height 0.5s ease;
  min-height: 8px;
}

.bar-label { font-size: 0.75rem; color: #94A3B8; margin-top: 8px; }

/* 圆环图 */
.donut-chart { display: flex; flex-direction: column; align-items: center; gap: 20px; }
.donut-visual { width: 140px; height: 140px; position: relative; }
.donut-ring { position: relative; width: 100%; height: 100%; }
.donut-ring svg { transform: rotate(-90deg); width: 100%; height: 100%; }
.donut-center {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  text-align: center;
}
.donut-total { font-size: 1.5rem; font-weight: 800; color: #1E293B; }
.donut-text { font-size: 0.7rem; color: #94A3B8; }

.donut-legend { display: flex; flex-direction: column; gap: 12px; width: 100%; }
.legend-item { display: flex; align-items: center; gap: 10px; }
.legend-dot { width: 10px; height: 10px; border-radius: 3px; flex-shrink: 0; }
.legend-text { flex: 1; font-size: 0.85rem; color: #64748B; }
.legend-value { font-weight: 700; color: #1E293B; font-size: 1rem; }

/* 预约表格 */
.booking-table-wrap { width: 100%; }

/* 评论列表 */
.comment-list { display: flex; flex-direction: column; gap: 16px; }
.comment-item { display: flex; gap: 12px; }
.comment-avatar {
  width: 36px; height: 36px; border-radius: 50%;
  background: linear-gradient(135deg, #3B82F6, #60A5FA);
  color: white; display: flex; align-items: center; justify-content: center;
  font-size: 0.8rem; font-weight: 700; flex-shrink: 0;
}
.comment-body { flex: 1; min-width: 0; }
.comment-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
.comment-author { font-size: 0.85rem; font-weight: 600; color: #1E293B; }
.comment-time { font-size: 0.7rem; color: #94A3B8; }
.comment-text { font-size: 0.8rem; color: #475569; line-height: 1.5; margin-bottom: 4px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.comment-target { margin-top: 2px; }

/* 最近动态 */
.recent-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.activity-list { display: flex; flex-direction: column; gap: 16px; }
.activity-item { display: flex; align-items: center; gap: 12px; }
.activity-icon {
  width: 36px; height: 36px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.8rem; flex-shrink: 0;
}
.activity-info { flex: 1; }
.activity-text { font-size: 0.85rem; color: #1E293B; }
.activity-time { font-size: 0.7rem; color: #94A3B8; margin-top: 2px; }

/* 排行榜 */
.rank-list { display: flex; flex-direction: column; gap: 14px; }
.rank-item { display: flex; align-items: center; gap: 12px; }
.rank-num {
  width: 26px; height: 26px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; font-weight: 700; color: #94A3B8;
  background: #F1F5F9; flex-shrink: 0;
}
.rank-num.top { background: linear-gradient(135deg, #3B82F6, #2563EB); color: white; }
.rank-info { flex: 1; }
.rank-title { font-size: 0.85rem; color: #1E293B; display: block; }
.rank-cat { font-size: 0.7rem; color: #94A3B8; }
.rank-heat { font-size: 0.8rem; color: #3B82F6; font-weight: 600; }

/* 快捷操作 */
.quick-actions { margin-bottom: 24px; }
.actions-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}
.action-card {
  background: white;
  border: 1px solid #E8EDF2;
  border-radius: 12px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: all 0.2s;
}
.action-card:hover { border-color: #3B82F6; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.12); transform: translateY(-2px); }
.action-card i { font-size: 1.5rem; color: #3B82F6; }
.action-card span { font-size: 0.85rem; color: #475569; font-weight: 500; }

@media (max-width: 1200px) {
  .stat-cards { grid-template-columns: repeat(3, 1fr); }
  .chart-row { grid-template-columns: 1fr; }
  .data-row { grid-template-columns: 1fr; }
  .recent-section { grid-template-columns: 1fr; }
  .actions-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .stat-cards { grid-template-columns: repeat(2, 1fr); }
  .actions-grid { grid-template-columns: repeat(2, 1fr); }
  .welcome-banner { flex-direction: column; gap: 20px; }
}

@media (max-width: 480px) {
  .stat-cards { grid-template-columns: 1fr; }
  .actions-grid { grid-template-columns: 1fr; }
}
</style>
