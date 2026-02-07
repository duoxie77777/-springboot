<template>
  <div class="hotel-page">
    <AppHeader />
    <header class="page-header">
      <h1>极美·栖居</h1>
      <p>SLEEP IN THE CLOUDS, WAKE IN THE MOUNTAINS</p>
    </header>

    <section class="filter-section">
      <div class="filter-group">
        <div class="filter-label">住宿类型</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in typeTags"
            :key="tag.value"
            :type="activeType === tag.value ? '' : 'info'"
            :effect="activeType === tag.value ? 'dark' : 'plain'"
            @click="setActiveType(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">窗外景观</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in viewTags"
            :key="tag.value"
            :type="activeView === tag.value ? '' : 'info'"
            :effect="activeView === tag.value ? 'dark' : 'plain'"
            @click="setActiveView(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">价格区间</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in priceTags"
            :key="tag.value"
            :type="activePrice === tag.value ? '' : 'info'"
            :effect="activePrice === tag.value ? 'dark' : 'plain'"
            @click="setActivePrice(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
    </section>

    <main class="hotel-grid">
      <div class="hotel-card" v-for="hotel in filteredHotels" :key="hotel.id">
        <div class="hotel-img-wrap">
          <img :src="hotel.image" :alt="hotel.title">
          <span class="hotel-badge">{{ hotel.badge }}</span>
        </div>
        <div class="hotel-info">
          <div class="hotel-meta">
            <span class="hotel-location">
              <i class="fa-solid fa-location-dot"></i> {{ hotel.location }}
            </span>
            <span class="hotel-score">{{ hotel.score }} 分</span>
          </div>
          <h3 class="hotel-title">{{ hotel.title }}</h3>
          <div class="amenities">
            <el-tag 
              v-for="amenity in hotel.amenities" 
              :key="amenity"
              size="small"
              type="info"
              effect="plain"
              class="amenity-tag"
            >
              {{ amenity }}
            </el-tag>
          </div>
          <div class="hotel-footer">
            <div class="price">{{ hotel.price }} <span>/ 晚起</span></div>
            <el-button 
              type="primary" 
              size="small"
              @click="bookHotel(hotel.id)"
            >
              立即预订
            </el-button>
          </div>
        </div>
      </div>
    </main>

    <div style="text-align: center; padding-bottom: 80px;">
      <el-button type="primary" plain @click="loadMoreHotels">
        探索更多云南美宿
      </el-button>
    </div>

    <!-- 住宿详情弹窗 -->
    <HotelDetail v-model:visible="showHotelDetail" :hotel="selectedHotel" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElTag, ElButton, ElMessage } from 'element-plus'
import AppHeader from '../components/AppHeader.vue'
import HotelDetail from './HotelDetail.vue'

const showHotelDetail = ref(false)
const selectedHotel = ref({})

const activeType = ref('all')
const activeView = ref('all')
const activePrice = ref('all')

const typeTags = ref([
  { label: '全部', value: 'all' },
  { label: '野奢营地', value: 'camp' },
  { label: '精品民宿', value: 'bnb' },
  { label: '古镇客栈', value: 'inn' },
  { label: '星级酒店', value: 'hotel' }
])

const viewTags = ref([
  { label: '苍山洱海', value: 'lake' },
  { label: '雪山视图', value: 'mountain' },
  { label: '森林氧吧', value: 'forest' },
  { label: '古城夜景', value: 'city' }
])

const priceTags = ref([
  { label: '¥300-600', value: 'low' },
  { label: '¥600-1200', value: 'mid' },
  { label: '¥1200-2500', value: 'high' },
  { label: '¥2500+', value: 'luxury' }
])

const hotels = ref([
  {
    id: 1,
    title: '松赞香格里拉林卡',
    location: '香格里拉 · 松赞林寺旁',
    score: 4.9,
    price: '¥1,880',
    badge: '极致藏奢',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    amenities: ['藏式建筑', '雪山远眺', '管家服务'],
    type: 'hotel',
    view: 'mountain',
    priceRange: 'high'
  },
  {
    id: 2,
    title: '大理夕语海精品美宿',
    location: '大理 · 双廊古镇',
    score: 4.8,
    price: '¥899',
    badge: '一线海景',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    amenities: ['亲水露台', '网红浴缸', '含双早'],
    type: 'bnb',
    view: 'lake',
    priceRange: 'mid'
  },
  {
    id: 3,
    title: '柏联酒店：地热界的顶流',
    location: '腾冲 · 和顺古镇',
    score: 4.9,
    price: '¥3,500',
    badge: '私汤疗愈',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    amenities: ['独栋别墅', '天然温泉', '私密性极佳'],
    type: 'hotel',
    view: 'forest',
    priceRange: 'luxury'
  },
  {
    id: 4,
    title: '雨崩野语：开门见雪山',
    location: '德钦 · 雨崩上村',
    score: 4.7,
    price: '¥680',
    badge: '雨崩秘境',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    amenities: ['全景天窗', '徒步枢纽', '暖气充足'],
    type: 'camp',
    view: 'mountain',
    priceRange: 'mid'
  }
])

const filteredHotels = computed(() => {
  let filtered = hotels.value

  if (activeType.value !== 'all') {
    filtered = filtered.filter(hotel => hotel.type === activeType.value)
  }

  if (activeView.value !== 'all') {
    filtered = filtered.filter(hotel => hotel.view === activeView.value)
  }

  if (activePrice.value !== 'all') {
    filtered = filtered.filter(hotel => hotel.priceRange === activePrice.value)
  }

  return filtered
})

const setActiveType = (value) => {
  activeType.value = value
}

const setActiveView = (value) => {
  activeView.value = value
}

const setActivePrice = (value) => {
  activePrice.value = value
}

const bookHotel = (hotelId) => {
  const hotel = hotels.value.find(h => h.id === hotelId)
  if (hotel) {
    selectedHotel.value = hotel
    showHotelDetail.value = true
  }
}

const loadMoreHotels = () => {
  ElMessage.success('正在加载更多住宿...')
}
</script>

<style scoped>
:root {
  --primary: #1B4332;
  --accent: #EF7C52;
  --soft-gold: #D4A373;
  --text-dark: #2C3E50;
  --bg-light: #F4F7F6;
  --card-shadow: 0 15px 35px rgba(0,0,0,0.1);
}

* { 
  margin: 0; 
  padding: 0; 
  box-sizing: border-box; 
}

.hotel-page { 
  font-family: 'PingFang SC', sans-serif; 
  background-color: var(--bg-light); 
  color: var(--text-dark); 
}

/* --- 顶部 Banner --- */
.page-header {
  height: 40vh;
  margin-top: 70px;
  background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), 
              url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1600');
  background-size: cover; 
  background-position: center;
  display: flex; 
  flex-direction: column; 
  justify-content: center; 
  align-items: center;
  color: white;
}

.page-header h1 { 
  font-size: 3rem; 
  letter-spacing: 10px; 
  margin-bottom: 10px; 
}

.page-header p { 
  font-size: 1.1rem; 
  opacity: 0.9; 
  letter-spacing: 2px; 
}

/* --- 智能筛选区 --- */
.filter-section {
  background: white;
  margin: -50px 6% 40px;
  padding: 30px;
  border-radius: 15px;
  box-shadow: var(--card-shadow);
  position: relative; 
  z-index: 10;
}

.filter-group {
  display: flex; 
  align-items: center; 
  gap: 20px; 
  padding: 15px 0;
  border-bottom: 1px solid #f0f0f0;
}

.filter-group:last-child { 
  border-bottom: none; 
}

.filter-label { 
  font-weight: bold; 
  color: var(--primary); 
  width: 80px; 
  flex-shrink: 0; 
}

.filter-options { 
  display: flex; 
  flex-wrap: wrap; 
  gap: 15px; 
}

.filter-tag {
  cursor: pointer;
  transition: 0.3s;
}

.filter-tag:hover {
  transform: none;
  box-shadow: 0 3px 12px rgba(0,0,0,0.15);
}

/* --- 住宿网格 --- */
.hotel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  padding: 0 6% 80px;
}

.hotel-card {
  background: white; 
  border-radius: 20px; 
  overflow: hidden;
  transition: 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.hotel-card:hover { 
  transform: none; 
  box-shadow: 0 8px 30px rgba(0,0,0,0.12); 
}

.hotel-img-wrap { 
  height: 280px; 
  position: relative; 
  overflow: hidden; 
}

.hotel-img-wrap img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  transition: 0.6s; 
}

.hotel-card:hover .hotel-img-wrap img { 
  transform: scale(1.08); 
}

.hotel-badge {
  position: absolute; 
  top: 20px; 
  left: 20px;
  background: var(--soft-gold); 
  color: white;
  padding: 5px 15px; 
  border-radius: 50px; 
  font-size: 0.75rem; 
  font-weight: bold;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

.hotel-info { 
  padding: 25px; 
}

.hotel-meta { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  margin-bottom: 12px; 
}

.hotel-location { 
  color: #888; 
  font-size: 0.85rem; 
}

.hotel-score { 
  color: var(--accent); 
  font-weight: bold; 
  font-size: 0.9rem; 
}

.hotel-title { 
  font-size: 1.35rem; 
  margin-bottom: 10px; 
  color: var(--text-dark); 
}

/* 房型亮点标签 */
.amenities { 
  display: flex; 
  gap: 8px; 
  margin-bottom: 20px; 
  flex-wrap: wrap; 
}

.amenity-tag { 
  font-size: 0.7rem; 
  color: var(--primary); 
  background: rgba(27, 67, 50, 0.08); 
  padding: 3px 10px; 
  border-radius: 4px; 
}

.hotel-footer {
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  border-top: 1px solid #f0f0f0; 
  padding-top: 18px;
}

.price { 
  font-size: 1.4rem; 
  color: var(--text-dark); 
  font-weight: 800; 
}

.price span { 
  font-size: 0.8rem; 
  color: #999; 
  font-weight: 400; 
}

/* --- 响应式 --- */
@media (max-width: 768px) {
  .page-header h1 { 
    font-size: 2.2rem; 
  }
  .filter-section { 
    margin-top: -30px; 
    padding: 20px; 
  }
  .hotel-grid { 
    grid-template-columns: 1fr; 
  }
}
</style>