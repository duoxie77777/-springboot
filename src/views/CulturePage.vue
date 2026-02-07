<template>
  <div class="culture-page">
    <AppHeader />
    <header class="page-header">
      <h1>民俗·传承</h1>
      <p>EMBRACE THE ETHNIC CULTURES OF YUNNAN</p>
    </header>

    <section class="filter-section">
      <div class="filter-group">
        <div class="filter-label">民族分类</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in ethnicTags"
            :key="tag.value"
            :type="activeEthnic === tag.value ? '' : 'info'"
            :effect="activeEthnic === tag.value ? 'dark' : 'plain'"
            @click="setActiveEthnic(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
      <div class="filter-group">
        <div class="filter-label">体验类型</div>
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
        <div class="filter-label">体验时长</div>
        <div class="filter-options">
          <el-tag
            v-for="tag in durationTags"
            :key="tag.value"
            :type="activeDuration === tag.value ? '' : 'info'"
            :effect="activeDuration === tag.value ? 'dark' : 'plain'"
            @click="setActiveDuration(tag.value)"
            class="filter-tag"
          >
            {{ tag.label }}
          </el-tag>
        </div>
      </div>
    </section>

    <main class="culture-grid">
      <div class="culture-card" v-for="culture in filteredCultures" :key="culture.id">
        <div class="culture-img-wrap">
          <img :src="culture.image" :alt="culture.title">
          <span class="culture-badge">{{ culture.badge }}</span>
        </div>
        <div class="culture-info">
          <div class="culture-meta">
            <span class="culture-ethnic">
              <i :class="culture.ethnicIcon"></i> {{ culture.ethnic }}
            </span>
            <span class="culture-difficulty">
              <el-rate
                :model-value="culture.difficulty"
                :max="3"
                disabled
                show-text
                :texts="['简单', '中等', '较难']"
                size="small"
              />
            </span>
          </div>
          <h3 class="culture-title">{{ culture.title }}</h3>
          <p class="culture-desc">{{ culture.description }}</p>
          <div class="culture-footer">
            <div class="experience-time">
              <i class="fa-solid fa-clock"></i> 体验时长：{{ culture.duration }}
            </div>
            <el-button 
              type="primary" 
              plain 
              size="small"
              @click="bookExperience(culture.id)"
            >
              预约体验
            </el-button>
          </div>
        </div>
      </div>
    </main>

    <!-- 民俗文化详情弹窗 -->
    <CultureDetail v-model:visible="showCultureDetail" :culture="selectedCulture" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElTag, ElButton, ElRate } from 'element-plus'
import AppHeader from '../components/AppHeader.vue'
import CultureDetail from './CultureDetail.vue'

const showCultureDetail = ref(false)
const selectedCulture = ref({})

const activeEthnic = ref('all')
const activeType = ref('all')
const activeDuration = ref('all')

const ethnicTags = ref([
  { label: '全部', value: 'all' },
  { label: '彝族', value: 'yi' },
  { label: '白族', value: 'bai' },
  { label: '傣族', value: 'dai' },
  { label: '纳西族', value: 'naxi' },
  { label: '哈尼族', value: 'hani' },
  { label: '藏族', value: 'tibetan' }
])

const typeTags = ref([
  { label: '手工技艺', value: 'craft' },
  { label: '节庆盛典', value: 'festival' },
  { label: '歌舞表演', value: 'performance' },
  { label: '美食制作', value: 'cooking' },
  { label: '民俗仪式', value: 'ritual' }
])

const durationTags = ref([
  { label: '1小时内', value: 'short' },
  { label: '半天体验', value: 'half' },
  { label: '全天沉浸', value: 'full' },
  { label: '多日深度', value: 'multi' }
])

const cultures = ref([
  {
    id: 1,
    title: '大理白族扎染',
    ethnic: '白族',
    difficulty: 1,
    duration: '2小时',
    badge: '非遗体验',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '用板蓝根为原料，在棉麻布料上创造蓝白相间的纹样，体验千年手工技艺。',
    ethnicIcon: 'fa-solid fa-palette',
    ethnicValue: 'bai',
    type: 'craft',
    durationValue: 'short'
  },
  {
    id: 2,
    title: '版纳傣族泼水节',
    ethnic: '傣族',
    difficulty: 1,
    duration: '全天',
    badge: '节庆体验',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '参与东方狂欢节，用圣洁的水花传递祝福，感受傣家的热情与浪漫。',
    ethnicIcon: 'fa-solid fa-water',
    ethnicValue: 'dai',
    type: 'festival',
    durationValue: 'full'
  },
  {
    id: 3,
    title: '丽江东巴文书写',
    ethnic: '纳西族',
    difficulty: 2,
    duration: '1.5小时',
    badge: '文化溯源',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '跟随东巴祭司学习活着的象形文字，书写专属自己的东巴祈福语。',
    ethnicIcon: 'fa-solid fa-book-open',
    ethnicValue: 'naxi',
    type: 'craft',
    durationValue: 'short'
  },
  {
    id: 4,
    title: '楚雄彝族火把节',
    ethnic: '彝族',
    difficulty: 1,
    duration: '半天',
    badge: '节庆体验',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '点燃火把围着篝火起舞，品尝坨坨肉，感受彝族人的火塘文化。',
    ethnicIcon: 'fa-solid fa-fire-flame-curved',
    ethnicValue: 'yi',
    type: 'festival',
    durationValue: 'half'
  },
  {
    id: 5,
    title: '元阳哈尼梯田农耕',
    ethnic: '哈尼族',
    difficulty: 3,
    duration: '全天',
    badge: '农耕文化',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '跟随哈尼族人学习梯田插秧、捕鱼，体验千年农耕智慧的传承。',
    ethnicIcon: 'fa-solid fa-seedling',
    ethnicValue: 'hani',
    type: 'ritual',
    durationValue: 'full'
  },
  {
    id: 6,
    title: '香格里拉锅庄舞',
    ethnic: '藏族',
    difficulty: 1,
    duration: '1小时',
    badge: '歌舞体验',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    description: '在松赞林寺旁，伴着弦子琴的节奏，学习藏民的传统锅庄舞步。',
    ethnicIcon: 'fa-solid fa-music',
    ethnicValue: 'tibetan',
    type: 'performance',
    durationValue: 'short'
  }
])

const filteredCultures = computed(() => {
  let filtered = cultures.value

  if (activeEthnic.value !== 'all') {
    filtered = filtered.filter(culture => culture.ethnicValue === activeEthnic.value)
  }

  if (activeType.value !== 'all') {
    filtered = filtered.filter(culture => culture.type === activeType.value)
  }

  if (activeDuration.value !== 'all') {
    filtered = filtered.filter(culture => culture.durationValue === activeDuration.value)
  }

  return filtered
})

const setActiveEthnic = (value) => {
  activeEthnic.value = value
}

const setActiveType = (value) => {
  activeType.value = value
}

const setActiveDuration = (value) => {
  activeDuration.value = value
}

const bookExperience = (cultureId) => {
  const culture = cultures.value.find(c => c.id === cultureId)
  if (culture) {
    selectedCulture.value = culture
    showCultureDetail.value = true
  }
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

.culture-page { 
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

/* --- 民俗文化网格 --- */
.culture-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  padding: 0 6% 80px;
}

.culture-card {
  background: white; 
  border-radius: 20px; 
  overflow: hidden;
  transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  position: relative;
}

.culture-card:hover { 
  transform: none; 
  box-shadow: 0 8px 30px rgba(0,0,0,0.12); 
}

.culture-img-wrap { 
  height: 250px; 
  position: relative; 
  overflow: hidden; 
}

.culture-img-wrap img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  transition: 0.5s; 
}

.culture-card:hover .culture-img-wrap img { 
  transform: scale(1.1); 
}

.culture-badge {
  position: absolute; 
  top: 20px; 
  right: 20px;
  background: var(--accent); 
  color: white;
  padding: 5px 12px; 
  border-radius: 5px; 
  font-size: 0.8rem; 
  font-weight: bold;
  backdrop-filter: blur(5px);
}

.culture-info { 
  padding: 25px; 
}

.culture-meta { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  margin-bottom: 10px; 
}

.culture-ethnic { 
  color: var(--soft-gold); 
  font-size: 0.85rem; 
  font-weight: bold; 
  text-transform: uppercase; 
}

.culture-difficulty { 
  font-size: 0.85rem; 
  color: #777; 
}

.culture-title { 
  font-size: 1.4rem; 
  margin-bottom: 12px; 
  color: var(--text-dark); 
}

.culture-desc { 
  font-size: 0.9rem; 
  color: #777; 
  line-height: 1.6; 
  margin-bottom: 20px; 
  height: 45px; 
  overflow: hidden; 
}

.culture-footer {
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  border-top: 1px solid #f0f0f0; 
  padding-top: 15px;
}

.experience-time { 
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
  .culture-grid { 
    grid-template-columns: 1fr; 
  }
}
</style>