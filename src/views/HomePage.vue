<template>
  <div class="home-page">
    <AppHeader />
    <!-- Hero Section -->
    <header class="hero">
      <p>SMART TRAVEL GUIDE</p>
      <h1>遇见·另一种生活</h1>
      <p>整合全滇资源，为您量身打造每一公里</p>
      <div class="search-container">
        <el-input
          v-model="searchQuery"
          placeholder="搜索目的地、非遗体验、或者当地美食..."
          size="large"
          class="search-input"
        >
          <template #append>
            <el-button @click="handleSearch" type="primary">
              <i class="fa-solid fa-magnifying-glass"></i> 开启探索
            </el-button>
          </template>
        </el-input>
      </div>
      <div style="margin-top: 20px; font-size: 0.9rem;">
        热门：沙溪古镇 · 普洱咖啡 · 傣味孔雀宴 · 梅里徒步
      </div>
    </header>

    <!-- 核心分类入口 -->
    <section class="categories">
      <router-link to="/spots" class="cat-card">
        <i class="fa-solid fa-mountain-sun"></i>
        <h3>甄选景点</h3>
        <p>从玉龙雪山到热带雨林</p>
      </router-link>
      <router-link to="/food" class="cat-card">
        <i class="fa-solid fa-utensils"></i>
        <h3>地道美食</h3>
        <p>寻觅舌尖上的酸辣辛香</p>
      </router-link>
      <router-link to="/hotel" class="cat-card">
        <i class="fa-solid fa-bed"></i>
        <h3>极美住宿</h3>
        <p>枕山而眠，伴云而醒</p>
      </router-link>
      <router-link to="/culture" class="cat-card">
        <i class="fa-solid fa-masks-theater"></i>
        <h3>民俗文化</h3>
        <p>26个民族的千年传唱</p>
      </router-link>
    </section>

    <!-- 精准攻略推荐区 -->
    <section class="section-title" id="spots">
      <h2>精准<span>·</span>攻略推荐</h2>
      <p>基于您的喜好，实时计算出最适合您的旅行灵感</p>
    </section>

    <div class="recommend-grid">
      <div class="rec-item" v-for="item in recommendations" :key="item.id">
        <img :src="item.image" :alt="item.title">
        <div class="rec-content">
          <span class="tag">{{ item.tag }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
      </div>
    </div>

    <!-- 页脚 -->
    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-logo">云程 YUN CHENG</div>
          <p>致力于通过AI大数据技术，解决云南旅游信息不对称问题。为您提供一站式、高精准、沉浸式的智慧游攻略服务。</p>
        </div>
        <div>
          <h4>快速链接</h4>
          <ul>
            <li>关于我们</li>
            <li>定制流程</li>
            <li>开发者入口</li>
            <li>旅游免责声明</li>
          </ul>
        </div>
        <div>
          <h4>攻略分类</h4>
          <ul>
            <li>户外徒步</li>
            <li>亲子游学</li>
            <li>摄影采风</li>
            <li>非遗溯源</li>
          </ul>
        </div>
        <div>
          <h4>联系我们</h4>
          <p>电话：400-888-9999</p>
          <p>邮箱：service@yuncheng.com</p>
          <div style="margin-top: 15px; font-size: 1.2rem;">
            <i class="fa-brands fa-weixin"></i>
            <i class="fa-brands fa-weibo" style="margin-left: 15px;"></i>
          </div>
        </div>
      </div>
      <div style="text-align: center; border-top: 1px solid #333; padding-top: 30px; font-size: 0.8rem;">
        &copy; 2026 云程旅游攻略系统. All Rights Reserved.
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElButton, ElInput } from 'element-plus'
import AppHeader from '../components/AppHeader.vue'

const router = useRouter()

const searchQuery = ref('')

const recommendations = ref([
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    tag: '深度人文',
    title: '大理：不只是苍山洱海',
    description: '走进喜洲古镇，体验一次正宗的白族扎染。'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    tag: '美食地图',
    title: '版纳夜市：味觉大冒险',
    description: '星光夜市必吃指南：从香草烧鱼到泡鲁达。'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    tag: '疗愈之约',
    title: '腾冲：地热与时光的慰藉',
    description: '在和顺古镇的晨光中，感受极边第一城的魅力。'
  }
])

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    console.log('搜索:', searchQuery.value)
    // 根据搜索内容智能跳转
    const query = searchQuery.value.toLowerCase()
    if (query.includes('景点') || query.includes('山') || query.includes('湖') || query.includes('古镇')) {
      router.push('/spots')
    } else if (query.includes('美食') || query.includes('小吃') || query.includes('餐厅')) {
      router.push('/food')
    } else if (query.includes('住宿') || query.includes('酒店') || query.includes('民宿')) {
      router.push('/hotel')
    } else if (query.includes('文化') || query.includes('民俗') || query.includes('非遗')) {
      router.push('/culture')
    } else {
      // 默认跳转到景点页面
      router.push('/spots')
    }
  }
}
</script>

<style scoped>
:root {
  --primary-gold: #D4A373;
  --deep-green: #1B4332;
  --accent-orange: #EF7C52;
  --bg-light: #F8F9FA;
  --glass: rgba(255, 255, 255, 0.85);
  --font-main: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

* { 
  margin: 0; 
  padding: 0; 
  box-sizing: border-box; 
}

.home-page { 
  font-family: var(--font-main); 
  background-color: var(--bg-light); 
  color: #333; 
  overflow-x: hidden; 
}

/* --- Hero Section --- */
.hero {
  height: 90vh; 
  background: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.4)), 
              url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1600');
  background-size: cover; 
  background-position: center;
  display: flex; 
  flex-direction: column; 
  justify-content: center; 
  align-items: center;
  color: white; 
  text-align: center; 
  padding: 0 20px;
}

.hero h1 { 
  font-size: 4rem; 
  margin-bottom: 20px; 
  letter-spacing: 8px; 
  text-shadow: 0 4px 15px rgba(0,0,0,0.3); 
}

.hero p { 
  font-size: 1.2rem; 
  opacity: 0.9; 
  margin-bottom: 40px; 
  letter-spacing: 2px; 
}

/* --- 搜索与精准化推荐入口 --- */
.search-container {
  width: 100%; 
  max-width: 700px; 
  margin-bottom: 20px;
}

.search-input :deep(.el-input-group__append) {
  border: none;
  border-radius: 0 50px 50px 0;
}

.search-input :deep(.el-input-group__append .el-button) {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%);
  border: none;
  color: white;
  font-weight: 600;
  letter-spacing: 0.5px;
  padding: 0 20px;
}

.search-input :deep(.el-input-group__append .el-button:hover) {
  background: linear-gradient(135deg, #EF7C52 0%, #E85A4F 100%);
}

.search-input :deep(.el-input-group__append .el-button:active) {
  background: linear-gradient(135deg, #D4663A 0%, #C7463A 100%);
  transform: scale(0.98);
}

.search-input :deep(.el-input__wrapper) {
  border-radius: 50px 0 0 50px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
}



/* --- 核心分类入口 --- */
.categories {
  display: grid; 
  grid-template-columns: repeat(4, 1fr);
  gap: 25px; 
  padding: 0 6%; 
  margin-top: -60px;
}

.cat-card {
  background: white; 
  padding: 40px 20px; 
  border-radius: 20px;
  text-align: center; 
  transition: 0.4s; 
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  text-decoration: none; 
  color: inherit;
}

.cat-card:hover { 
  transform: none; 
  box-shadow: 0 12px 35px rgba(0,0,0,0.15); 
}

.cat-card i { 
  font-size: 2.5rem; 
  color: var(--primary-gold); 
  margin-bottom: 20px; 
}

.cat-card h3 { 
  font-size: 1.2rem; 
  margin-bottom: 10px; 
}

.cat-card p { 
  font-size: 0.85rem; 
  color: #888; 
}

/* --- 精准攻略推荐区 --- */
.section-title { 
  padding: 80px 6% 40px; 
  text-align: center; 
}

.section-title h2 { 
  font-size: 2.2rem; 
  color: var(--deep-green); 
  margin-bottom: 10px; 
}

.section-title span { 
  color: var(--accent-orange); 
}

.recommend-grid {
  display: grid; 
  grid-template-columns: repeat(3, 1fr);
  gap: 30px; 
  padding: 0 6% 100px;
}

.rec-item {
  position: relative; 
  border-radius: 15px; 
  overflow: hidden; 
  height: 400px; 
  cursor: pointer;
}

.rec-item img { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  transition: 0.5s; 
}

.rec-item:hover img { 
  transform: scale(1.05); 
}

.rec-content {
  position: absolute; 
  bottom: 0; 
  left: 0; 
  right: 0; 
  padding: 30px;
  background: linear-gradient(transparent, rgba(0,0,0,0.8)); 
  color: white;
}

.tag {
  background: var(--accent-orange); 
  font-size: 0.7rem; 
  padding: 4px 10px;
  border-radius: 4px; 
  margin-bottom: 10px; 
  display: inline-block;
}

/* --- 页脚 --- */
footer { 
  background: #1a1a1a; 
  color: #999; 
  padding: 60px 6% 30px; 
}

.footer-grid {
  display: grid; 
  grid-template-columns: 1.5fr 1fr 1fr 1fr; 
  gap: 40px; 
  margin-bottom: 40px;
}

.footer-logo { 
  color: white; 
  font-size: 1.5rem; 
  font-weight: bold; 
  margin-bottom: 20px; 
}

footer h4 { 
  color: white; 
  margin-bottom: 20px; 
}

footer ul { 
  list-style: none; 
}

footer li { 
  margin-bottom: 10px; 
  font-size: 0.9rem; 
  cursor: pointer; 
  transition: 0.3s; 
}

footer li:hover { 
  color: var(--accent-orange); 
  transform: none;
}

@media (max-width: 968px) {
  .hero h1 { 
    font-size: 2.5rem; 
  }
  .categories { 
    grid-template-columns: repeat(2, 1fr); 
    margin-top: 40px; 
  }
  .recommend-grid { 
    grid-template-columns: 1fr; 
  }
  .footer-grid { 
    grid-template-columns: 1fr 1fr; 
  }
}
</style>