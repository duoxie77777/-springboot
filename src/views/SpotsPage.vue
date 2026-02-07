<template>
  <div class="spots-page">
    <AppHeader />
    <header class="page-header">
      <h1>甄选·秘境</h1>
      <p>EXPLORE THE HIDDEN GEMS OF YUNNAN</p>
    </header>

    <section class="filter-section">
      <div class="filter-group">
        <div class="filter-label">目的地</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in destinationTags"
            :key="tag.value"
            :type="activeDestination === tag.value ? '' : 'info'"
            :effect="activeDestination === tag.value ? 'dark' : 'plain'"
            @click="setActiveDestination(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">玩法主题</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in themeTags"
            :key="tag.value"
            :type="activeTheme === tag.value ? '' : 'info'"
            :effect="activeTheme === tag.value ? 'dark' : 'plain'"
            @click="setActiveTheme(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">智能排序</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in sortTags"
            :key="tag.value"
            :type="activeSort === tag.value ? '' : 'info'"
            :effect="activeSort === tag.value ? 'dark' : 'plain'"
            @click="setActiveSort(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
    </section>

    <main class="spots-grid">
      <div class="spot-card" v-for="spot in filteredSpots" :key="spot.id">
        <div class="spot-img-wrap">
          <img :src="spot.image" :alt="spot.title">
          <span class="spot-badge">{{ spot.badge }}</span>
        </div>
        <div class="spot-info">
          <div class="spot-meta">
            <span class="spot-location">
              <i class="fa-solid fa-location-dot"></i> {{ spot.location }}
            </span>
            <span class="spot-rating">
              <i class="fa-solid fa-star"></i> {{ spot.rating }}
            </span>
          </div>
          <h3 class="spot-title">{{ spot.title }}</h3>
          <p class="spot-desc">{{ spot.description }}</p>
          <div class="spot-footer">
            <div class="price">{{ spot.price }} <span>/ 起</span></div>
            <el-button 
              type="primary" 
              plain 
              size="small"
              @click="viewSpotDetail(spot.id)"
            >
              查看攻略
            </el-button>
          </div>
        </div>
      </div>
    </main>

    <div style="text-align: center; padding-bottom: 80px;">
      <p style="color: #999; margin-bottom: 20px;">已加载全部 {{ spots.length }} 个甄选目的地</p>
      <el-button type="primary" plain @click="loadMore">加载更多景点</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElTag, ElButton } from 'element-plus'
import AppHeader from '../components/AppHeader.vue'

const router = useRouter()

const activeDestination = ref('all')
const activeTheme = ref('all')
const activeSort = ref('comprehensive')

const destinationTags = ref([
  { label: '全部', value: 'all' },
  { label: '滇西北 (丽江/香格里拉)', value: 'northwest' },
  { label: '滇南 (版纳/红河)', value: 'south' },
  { label: '滇西 (大理/腾冲)', value: 'west' },
  { label: '滇中 (昆明/楚雄)', value: 'central' }
])

const themeTags = ref([
  { label: '摄影朝圣', value: 'photography' },
  { label: '徒步探险', value: 'hiking' },
  { label: '亲子休闲', value: 'family' },
  { label: '民俗溯源', value: 'culture' },
  { label: '康养温泉', value: 'wellness' }
])

const sortTags = ref([
  { label: '综合推荐', value: 'comprehensive' },
  { label: '小众秘境', value: 'hidden' },
  { label: '高分必去', value: 'popular' }
])

const spots = ref([
  {
    id: 1,
    title: '泸沽湖：东方女儿国',
    location: '丽江 · 宁蒗',
    rating: 4.9,
    price: '¥70',
    badge: '最受好评',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '在摩梭人的猪槽船上，看格姆女神山的倒影，听一曲远古的渔歌。',
    region: 'northwest',
    theme: 'culture'
  },
  {
    id: 2,
    title: '元阳哈尼梯田',
    location: '红河 · 元阳',
    rating: 4.8,
    price: '¥100',
    badge: '地理奇观',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '大地的雕刻艺术。当日落余晖洒满水面，万亩梯田宛如破碎的银镜。',
    region: 'south',
    theme: 'photography'
  },
  {
    id: 3,
    title: '普达措：森林的呼吸',
    location: '迪庆 · 香格里拉',
    rating: 4.7,
    price: '¥138',
    badge: '国家公园',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '高原湖泊、原始森林与草甸。在离天最近的地方，感受纯净的自然律动。',
    region: 'northwest',
    theme: 'hiking'
  },
  {
    id: 4,
    title: '曼听公园：傣王御花园',
    location: '西双版纳 · 景洪',
    rating: 4.9,
    price: '¥40',
    badge: '异域风情',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '在这里换上傣装，体验民族服饰旅拍，感受东南亚皇室园林的精致。',
    region: 'south',
    theme: 'culture'
  },
  {
    id: 5,
    title: '喜洲古镇：白族建筑魂',
    location: '大理 · 喜洲',
    rating: 4.6,
    price: '免费',
    badge: '文化传承',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '走在圆楼和严家大院间，尝一口破酥粑粑，看田园里的风吹麦浪。',
    region: 'west',
    theme: 'culture'
  },
  {
    id: 6,
    title: '雨崩村：徒步者的天堂',
    location: '迪庆 · 德钦',
    rating: 5.0,
    price: '¥55',
    badge: '极限挑战',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '两进两出雨崩，看日照金山，感受梅里雪山脚下最震撼的心灵洗礼。',
    region: 'northwest',
    theme: 'hiking'
  }
])

const filteredSpots = computed(() => {
  let filtered = spots.value

  if (activeDestination.value !== 'all') {
    filtered = filtered.filter(spot => spot.region === activeDestination.value)
  }

  if (activeTheme.value !== 'all') {
    filtered = filtered.filter(spot => spot.theme === activeTheme.value)
  }

  // 根据排序方式排序
  if (activeSort.value === 'popular') {
    filtered = filtered.sort((a, b) => b.rating - a.rating)
  } else if (activeSort.value === 'hidden') {
    filtered = filtered.sort((a, b) => a.rating - b.rating)
  }

  return filtered
})

const setActiveDestination = (value) => {
  activeDestination.value = value
}

const setActiveTheme = (value) => {
  activeTheme.value = value
}

const setActiveSort = (value) => {
  activeSort.value = value
}

const viewSpotDetail = (spotId) => {
  router.push(`/spots/${spotId}`)
}

const loadMore = () => {
  console.log('加载更多景点')
  // 这里可以添加加载更多的逻辑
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

.spots-page { 
  font-family: 'PingFang SC', sans-serif; 
  background-color: var(--bg-light); 
  color: var(--text-dark); 
}

/* --- 子页面顶部 Banner --- */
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

/* --- 景点网格 --- */
.spots-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  padding: 0 6% 80px;
}

.spot-card {
  background: white; 
  border-radius: 20px; 
  overflow: hidden;
  transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  position: relative;
}

.spot-card:hover { 
  transform: none; 
  box-shadow: 0 8px 30px rgba(0,0,0,0.12); 
}

.spot-img-wrap { 
  height: 250px; 
  position: relative; 
  overflow: hidden; 
}

.spot-img-wrap img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  transition: 0.5s; 
}

.spot-card:hover .spot-img-wrap img { 
  transform: scale(1.1); 
}

.spot-badge {
  position: absolute; 
  top: 20px; 
  right: 20px;
  background: rgba(27, 67, 50, 0.8); 
  color: white;
  padding: 5px 12px; 
  border-radius: 5px; 
  font-size: 0.8rem; 
  backdrop-filter: blur(5px);
}

.spot-info { 
  padding: 25px; 
}

.spot-meta { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  margin-bottom: 10px; 
}

.spot-location { 
  color: var(--soft-gold); 
  font-size: 0.85rem; 
  font-weight: bold; 
}

.spot-rating { 
  font-size: 0.85rem; 
  color: #ffb400; 
}

.spot-title { 
  font-size: 1.4rem; 
  margin-bottom: 12px; 
  color: var(--text-dark); 
}

.spot-desc { 
  font-size: 0.9rem; 
  color: #777; 
  line-height: 1.6; 
  margin-bottom: 20px; 
  height: 45px; 
  overflow: hidden; 
}

.spot-footer {
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  border-top: 1px solid #f0f0f0; 
  padding-top: 15px;
}

.price { 
  font-size: 1.2rem; 
  color: var(--accent); 
  font-weight: bold; 
}

.price span { 
  font-size: 0.7rem; 
  color: #999; 
  font-weight: normal; 
}

/* --- 响应式 --- */
@media (max-width: 768px) {
  .page-header h1 { 
    font-size: 2rem; 
  }
  .filter-section { 
    margin-top: -30px; 
    padding: 20px; 
  }
  .spots-grid { 
    grid-template-columns: 1fr; 
  }
}
</style>