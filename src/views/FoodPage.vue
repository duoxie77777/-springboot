<template>
  <div class="food-page">
    <AppHeader />
    <header class="page-header">
      <h1>地道·寻味</h1>
      <p>A JOURNEY THROUGH YUNNAN'S FLAVORS</p>
    </header>

    <section class="filter-section">
      <div class="filter-group">
        <div class="filter-label">口味偏好</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in tasteTags"
            :key="tag.value"
            :type="activeTaste === tag.value ? '' : 'info'"
            :effect="activeTaste === tag.value ? 'dark' : 'plain'"
            @click="setActiveTaste(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">场景推荐</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in sceneTags"
            :key="tag.value"
            :type="activeScene === tag.value ? '' : 'info'"
            :effect="activeScene === tag.value ? 'dark' : 'plain'"
            @click="setActiveScene(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
    </section>

    <main class="food-grid">
      <div class="food-card" v-for="food in filteredFoods" :key="food.id">
        <div class="food-img-wrap">
          <img :src="food.image" :alt="food.title">
          <span class="food-badge">{{ food.badge }}</span>
        </div>
        <div class="food-info">
          <div class="food-meta">
            <span class="food-type">
              <i :class="food.typeIcon"></i> {{ food.location }}
            </span>
            <span class="food-heat">
              <i class="fa-solid fa-fire"></i> 热度 {{ food.heat }}
            </span>
          </div>
          <h3 class="food-title">{{ food.title }}</h3>
          <p class="food-desc">{{ food.description }}</p>
          <div class="food-footer">
            <div class="recommend-index">
              <i class="fa-solid fa-star"></i> {{ food.rating }} ({{ food.comment }})
            </div>
            <el-button 
              type="primary" 
              size="small"
              @click="findRestaurant(food.id)"
            >
              找店去
            </el-button>
          </div>
        </div>
      </div>
    </main>

    <div style="text-align: center; padding-bottom: 80px;">
      <p style="color: #999; margin-bottom: 20px;">探索更多云南味道...</p>
      <el-button type="primary" plain @click="loadMoreFoods">
        查看全部 500+ 美食攻略
      </el-button>
    </div>

    <!-- 美食详情弹窗 -->
    <FoodDetail v-model:visible="showFoodDetail" :food="selectedFood" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElTag, ElButton, ElMessage } from 'element-plus'
import AppHeader from '../components/AppHeader.vue'
import FoodDetail from './FoodDetail.vue'

const showFoodDetail = ref(false)
const selectedFood = ref({})

const activeTaste = ref('all')
const activeScene = ref('all')

const tasteTags = ref([
  { label: '全部', value: 'all' },
  { label: '酸辣开胃', value: 'spicy' },
  { label: '咸鲜醇厚', value: 'savory' },
  { label: '清新原味', value: 'fresh' },
  { label: '奇趣虫宴', value: 'exotic' }
])

const sceneTags = ref([
  { label: '街头小吃', value: 'street' },
  { label: '民族大餐', value: 'ethnic' },
  { label: '非遗老字号', value: 'heritage' },
  { label: '深夜食堂', value: 'night' }
])

const foods = ref([
  {
    id: 1,
    title: '传统过桥米线',
    location: '滇中 · 蒙自',
    heat: '99k+',
    rating: '5.0',
    comment: '美食家力荐',
    badge: '进店必点',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '一人一锅，滚烫的鸡汤锁住鲜美，几十种配料依次入锅，仪式感十足的百年美味。',
    typeIcon: 'fa-solid fa-bowl-food',
    taste: 'savory',
    scene: 'heritage'
  },
  {
    id: 2,
    title: '傣味手抓饭',
    location: '滇南 · 版纳',
    heat: '85k+',
    rating: '4.8',
    comment: '拍照超美',
    badge: '民族风情',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '以芭蕉叶为底，汇聚酸笋、香茅草烤鱼、泡鲁达，这是一场味蕾的原始狂欢。',
    typeIcon: 'fa-solid fa-leaf',
    taste: 'spicy',
    scene: 'ethnic'
  },
  {
    id: 3,
    title: '现烤鲜花饼',
    location: '滇中 · 昆明',
    heat: '120k+',
    rating: '4.9',
    comment: '甜而不腻',
    badge: '最佳伴手礼',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '将清晨采摘的食用玫瑰包裹入酥皮，每一口都是高原阳光与花香的融合。',
    typeIcon: 'fa-solid fa-cookie',
    taste: 'fresh',
    scene: 'street'
  },
  {
    id: 4,
    title: '烤乳扇/乳饼',
    location: '滇西 · 大理',
    heat: '67k+',
    rating: '4.7',
    comment: '地道白族味',
    badge: '非遗小吃',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '"牛奶做成片片卖"。抹上玫瑰酱炭火慢烤，奶香浓郁，口感韧性十足。',
    typeIcon: 'fa-solid fa-cheese',
    taste: 'fresh',
    scene: 'heritage'
  }
])

const filteredFoods = computed(() => {
  let filtered = foods.value

  if (activeTaste.value !== 'all') {
    filtered = filtered.filter(food => food.taste === activeTaste.value)
  }

  if (activeScene.value !== 'all') {
    filtered = filtered.filter(food => food.scene === activeScene.value)
  }

  return filtered
})

const setActiveTaste = (value) => {
  activeTaste.value = value
}

const setActiveScene = (value) => {
  activeScene.value = value
}

const findRestaurant = (foodId) => {
  const food = foods.value.find(f => f.id === foodId)
  if (food) {
    selectedFood.value = food
    showFoodDetail.value = true
  }
}

const loadMoreFoods = () => {
  ElMessage.success('正在加载更多美食...')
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

.food-page { 
  font-family: 'PingFang SC', sans-serif; 
  background-color: var(--bg-light); 
  color: var(--text-dark); 
}

/* --- 顶部 Banner --- */
.page-header {
  height: 40vh;
  margin-top: 70px;
  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), 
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

/* --- 美食网格 --- */
.food-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  padding: 0 6% 80px;
}

.food-card {
  background: white; 
  border-radius: 20px; 
  overflow: hidden;
  transition: 0.4s;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.food-card:hover { 
  transform: none; 
  box-shadow: 0 8px 30px rgba(0,0,0,0.12); 
}

.food-img-wrap { 
  height: 250px; 
  position: relative; 
  overflow: hidden; 
}

.food-img-wrap img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  transition: 0.5s; 
}

.food-card:hover .food-img-wrap img { 
  transform: scale(1.1); 
}

.food-badge {
  position: absolute; 
  top: 20px; 
  right: 20px;
  background: var(--accent); 
  color: white;
  padding: 5px 12px; 
  border-radius: 5px; 
  font-size: 0.8rem; 
  font-weight: bold;
}

.food-info { 
  padding: 25px; 
}

.food-meta { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  margin-bottom: 10px; 
}

.food-type { 
  color: var(--soft-gold); 
  font-size: 0.85rem; 
  font-weight: bold; 
  text-transform: uppercase; 
}

.food-heat { 
  font-size: 0.85rem; 
  color: #777; 
}

.food-title { 
  font-size: 1.4rem; 
  margin-bottom: 12px; 
  color: var(--text-dark); 
  display: flex; 
  align-items: center; 
  gap: 10px; 
}

.food-desc { 
  font-size: 0.9rem; 
  color: #777; 
  line-height: 1.6; 
  margin-bottom: 20px; 
  height: 45px; 
  overflow: hidden; 
}

.food-footer {
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  border-top: 1px solid #f0f0f0; 
  padding-top: 15px;
}

.recommend-index { 
  color: #ffb400; 
  font-size: 0.9rem; 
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
  .food-grid { 
    grid-template-columns: 1fr; 
  }
}
</style>