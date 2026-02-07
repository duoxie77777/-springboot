<template>
  <div class="spot-detail">
    <AppHeader />
    
    <!-- 英雄区域 -->
    <section class="hero-section">
      <div class="hero-background">
        <img 
          :src="spotData.heroImage" 
          :alt="spotData.title"
          class="hero-image"
        >
        <div class="hero-overlay"></div>
      </div>
      
      <!-- 顶部操作栏 -->
      <nav class="top-nav">
        <router-link to="/spots" class="back-btn">
          <i class="fa-solid fa-chevron-left"></i>
          <span>返回甄选</span>
        </router-link>
        <div class="action-buttons">
          <button 
            class="action-btn"
            :class="{ active: isCollected }"
            @click="toggleCollect"
            title="加入收藏"
          >
            <i class="fa-regular fa-heart"></i>
          </button>
          <el-dropdown @command="handleShare" trigger="click">
            <button class="action-btn">
              <i class="fa-solid fa-share-nodes"></i>
            </button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="wechat">
                  <i class="fa-brands fa-weixin"></i> 微信分享
                </el-dropdown-item>
                <el-dropdown-item command="weibo">
                  <i class="fa-brands fa-weibo"></i> 微博分享
                </el-dropdown-item>
                <el-dropdown-item command="copy">
                  <i class="fa-solid fa-link"></i> 复制链接
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </nav>

      <!-- 英雄内容 -->
      <div class="hero-content">
        <div class="hero-tags">
          <span v-for="tag in spotData.tags" :key="tag" class="tag">
            # {{ tag }}
          </span>
        </div>
        <h1 class="hero-title">{{ spotData.title }}</h1>
        <div class="hero-location">
          <i class="fa-solid fa-location-dot"></i>
          <span>{{ spotData.fullLocation }}</span>
        </div>
        <div class="hero-rating">
          <el-rate
            v-model="spotData.rating"
            :max="5"
            :allow-half="true"
            disabled
            show-score
            text-color="#ff9900"
            score-template="{value} 分"
          />
        </div>
      </div>
    </section>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <div class="container">
        <div class="content-layout">
          <!-- 左侧内容 -->
          <div class="content-main">
            <!-- 快速信息卡片 -->
            <div class="quick-info-card">
              <div class="info-grid">
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fa-solid fa-star"></i>
                  </div>
                  <div class="info-content">
                    <div class="info-value">{{ spotData.rating }}</div>
                    <div class="info-label">综合评分</div>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fa-solid fa-shirt"></i>
                  </div>
                  <div class="info-content">
                    <div class="info-value">{{ spotData.dressCode }}</div>
                    <div class="info-label">建议穿搭</div>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fa-solid fa-clock"></i>
                  </div>
                  <div class="info-content">
                    <div class="info-value">{{ spotData.duration }}</div>
                    <div class="info-label">建议游玩</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 景点介绍 -->
            <div class="content-card">
              <h2 class="section-title">
                <i class="fa-solid fa-mountain-sun"></i>
                秘境概览
              </h2>
              <div class="content-text">
                <p>{{ spotData.overview }}</p>
              </div>
              
              <!-- 图片画廊 -->
              <div class="image-gallery">
                <div 
                  v-for="(image, index) in spotData.gallery" 
                  :key="index"
                  class="gallery-item"
                  @click="previewImage(image)"
                >
                  <img :src="image" :alt="`景点图片${index + 1}`">
                  <div class="gallery-overlay">
                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                  </div>
                </div>
              </div>
              
              <div class="content-text">
                <p>{{ spotData.detailDescription }}</p>
              </div>
            </div>

            <!-- 必访亮点 -->
            <div class="content-card">
              <h2 class="section-title">
                <i class="fa-solid fa-sparkles"></i>
                必访亮点
              </h2>
              <div class="highlights-grid">
                <div 
                  v-for="highlight in spotData.highlights" 
                  :key="highlight.name"
                  class="highlight-item"
                >
                  <div class="highlight-icon">
                    <i :class="highlight.icon"></i>
                  </div>
                  <div class="highlight-content">
                    <h3>{{ highlight.name }}</h3>
                    <p>{{ highlight.description }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧预订卡片 -->
          <aside class="content-sidebar">
            <div class="booking-card">
              <div class="booking-header">
                <div class="price-section">
                  <span class="price">{{ spotData.price }}</span>
                  <span class="price-unit">/ 人起</span>
                </div>
                <div class="price-note">门票价格</div>
              </div>

              <div class="features-section">
                <h3>服务保障</h3>
                <ul class="features-list">
                  <li v-for="feature in spotData.features" :key="feature">
                    <i class="fa-solid fa-circle-check"></i>
                    <span>{{ feature }}</span>
                  </li>
                </ul>
              </div>

              <div class="booking-actions">
                <el-button 
                  type="primary" 
                  size="large" 
                  class="booking-btn"
                  @click="handleBooking"
                >
                  <i class="fa-solid fa-ticket"></i>
                  立即预订
                </el-button>
                
                <div class="security-note">
                  <i class="fa-solid fa-shield-halved"></i>
                  <span>云程旅游安全保障计划</span>
                </div>
              </div>
            </div>

            <!-- 用户评分卡片 -->
            <div class="rating-card">
              <h3>为这个景点评分</h3>
              <div class="rating-section">
                <el-rate
                  v-model="userRating"
                  :max="5"
                  :allow-half="true"
                  @change="handleRatingChange"
                  show-text
                  :texts="['极差', '失望', '一般', '满意', '惊喜']"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="page-footer">
      <div class="container">
        <p>© 2026 云程智慧旅游 - 带你遇见未见的云南</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElButton, ElRate, ElDropdown, ElDropdownMenu, ElDropdownItem, ElMessage } from 'element-plus'
import AppHeader from '../components/AppHeader.vue'

const route = useRoute()
const isCollected = ref(false)
const userRating = ref(4.9)

// 模拟景点数据
const spotData = ref({
  title: '泸沽湖：东方女儿国',
  fullLocation: '丽江市宁蒗彝族自治县与四川盐源县交界处',
  tags: ['摩梭文化', '高原明珠'],
  rating: 4.9,
  dressCode: 'AABB',
  duration: '2-3天',
  price: '¥70',
  heroImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1600',
  overview: '泸沽湖，位于云南省与四川省交界处，被誉为"高原明珠"。这里不仅有令人心醉的湛蓝湖水，更保存着世界上罕见的、仍存在的母系氏族社会——摩梭人聚居区。',
  detailDescription: '在这里，你可以乘坐摩梭人特有的猪槽船划向湖心，看水草在清澈见底的湖水中摇曳（传说中的"水性杨花"）。清晨，格姆女神山笼罩在晨雾中，宛如仙境。夜晚的篝火晚会更是让人沉醉在摩梭文化的魅力中，感受这片土地独特的人文风情。',
  gallery: [
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600'
  ],
  highlights: [
    { name: '走婚桥', description: '见证摩梭风俗的神秘之地', icon: 'fa-solid fa-bridge' },
    { name: '观景台', description: '俯瞰全景的最佳位置', icon: 'fa-solid fa-mountain' },
    { name: '里务比岛', description: '祈福转经的神圣岛屿', icon: 'fa-solid fa-island-tropical' },
    { name: '篝火晚会', description: '跳起甲搓舞感受民族风情', icon: 'fa-solid fa-fire' }
  ],
  features: [
    '随时退 · 极速出票',
    '赠送景区电子语音讲解',
    '官方授权甄选渠道',
    '7x24小时客服支持'
  ]
})

const previewImage = (imageUrl) => {
  // 图片预览功能
  ElMessage.info('图片预览功能开发中')
}

const toggleCollect = () => {
  isCollected.value = !isCollected.value
  const message = isCollected.value ? '已添加到收藏夹' : '已取消收藏'
  ElMessage.success(message)
}

const handleRatingChange = (value) => {
  ElMessage.success(`感谢评分！您打了 ${value} 分`)
}

const handleShare = (command) => {
  const messages = {
    wechat: '微信分享功能开发中',
    weibo: '微博分享功能开发中',
    copy: '链接已复制到剪贴板'
  }
  ElMessage.success(messages[command])
}

const handleBooking = () => {
  ElMessage.success('正在跳转到预订页面...')
}

onMounted(() => {
  // 根据路由参数加载对应的景点数据
  const spotId = route.params.id
  console.log('景点ID:', spotId)
  // 这里可以根据ID加载不同的景点数据
})
</script>

<style scoped>
:root {
  --primary: #1B4332;
  --primary-light: #2D5A3D;
  --accent: #EF7C52;
  --accent-light: #F4A460;
  --soft-gold: #D4A373;
  --text-dark: #2C3E50;
  --text-light: #6B7280;
  --bg-light: #F8FAFC;
  --white: #ffffff;
  --border-light: #E5E7EB;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.spot-detail {
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background-color: var(--bg-light);
  color: var(--text-dark);
  line-height: 1.6;
  min-height: 100vh;
}

/* 容器 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 英雄区域 */
.hero-section {
  position: relative;
  height: 70vh;
  min-height: 500px;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.3) 0%,
    rgba(0, 0, 0, 0.1) 50%,
    rgba(0, 0, 0, 0.6) 100%
  );
}

/* 顶部导航 */
.top-nav {
  position: absolute;
  top: 80px;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  text-decoration: none;
  background: rgba(0, 0, 0, 0.3);
  padding: 12px 20px;
  border-radius: 25px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  font-weight: 500;
}

.back-btn:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: translateY(-1px);
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.action-btn {
  width: 44px;
  height: 44px;
  border: none;
  background: rgba(0, 0, 0, 0.3);
  color: white;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  font-size: 16px;
}

.action-btn:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: translateY(-1px);
}

.action-btn.active {
  background: var(--accent);
  color: white;
}

/* 英雄内容 */
.hero-content {
  position: absolute;
  bottom: 60px;
  left: 20px;
  right: 20px;
  z-index: 50;
  color: white;
}

.hero-tags {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.tag {
  background: var(--accent);
  color: white;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 16px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  line-height: 1.1;
}

.hero-location {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  margin-bottom: 20px;
  opacity: 0.9;
}

.hero-rating {
  display: flex;
  align-items: center;
}

/* 主要内容 */
.main-content {
  padding: 60px 0;
}

.content-layout {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 40px;
  align-items: start;
}

/* 快速信息卡片 */
.quick-info-card {
  background: var(--white);
  border-radius: 16px;
  padding: 30px;
  box-shadow: var(--shadow-lg);
  margin-bottom: 30px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 16px;
  text-align: left;
}

.info-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
}

.info-content {
  flex: 1;
}

.info-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-dark);
  line-height: 1.2;
}

.info-label {
  font-size: 0.9rem;
  color: var(--text-light);
  margin-top: 2px;
}

/* 内容卡片 */
.content-card {
  background: var(--white);
  border-radius: 16px;
  padding: 40px;
  box-shadow: var(--shadow-lg);
  margin-bottom: 30px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 24px;
}

.section-title i {
  color: var(--accent);
  font-size: 1.5rem;
}

.content-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-dark);
  margin-bottom: 30px;
}

.content-text p {
  margin-bottom: 16px;
}

/* 图片画廊 */
.image-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin: 30px 0;
}

.gallery-item {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.gallery-item:hover {
  transform: translateY(-4px);
}

.gallery-item img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.gallery-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  color: white;
  font-size: 24px;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

/* 亮点网格 */
.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
}

.highlight-item {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: var(--bg-light);
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.highlight-item:hover {
  transform: translateY(-2px);
}

.highlight-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  flex-shrink: 0;
}

.highlight-content h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 4px;
}

.highlight-content p {
  font-size: 0.9rem;
  color: var(--text-light);
  line-height: 1.5;
}

/* 侧边栏 */
.content-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 预订卡片 */
.booking-card {
  background: var(--white);
  border-radius: 16px;
  padding: 30px;
  box-shadow: var(--shadow-lg);
  top: 100px;
}

.booking-header {
  text-align: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-light);
}

.price-section {
  margin-bottom: 8px;
}

.price {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--accent);
}

.price-unit {
  font-size: 1rem;
  color: var(--text-light);
  margin-left: 4px;
}

.price-note {
  font-size: 0.9rem;
  color: var(--text-light);
}

.features-section {
  margin-bottom: 24px;
}

.features-section h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 16px;
}

.features-list {
  list-style: none;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  font-size: 0.95rem;
  color: var(--text-dark);
}

.features-list i {
  color: var(--primary);
  font-size: 16px;
}

.booking-actions {
  text-align: center;
}

.booking-btn {
  width: 100%;
  height: 48px;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.security-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-light);
}

.security-note i {
  color: var(--primary);
}

/* 评分卡片 */
.rating-card {
  background: var(--white);
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--shadow-lg);
  text-align: center;
}

.rating-card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 16px;
}

.rating-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

/* 页脚 */
.page-footer {
  background: var(--text-dark);
  color: #9CA3AF;
  padding: 40px 0;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .content-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .booking-card {
    position: static;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .highlights-grid {
    grid-template-columns: 1fr;
  }
  
  .image-gallery {
    grid-template-columns: 1fr;
  }
  
  .container {
    padding: 0 16px;
  }
  
  .content-card,
  .quick-info-card,
  .booking-card,
  .rating-card {
    padding: 24px;
  }
  
  .top-nav {
    padding: 0 16px;
  }
  
  .hero-content {
    left: 16px;
    right: 16px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .action-buttons {
    gap: 8px;
  }
  
  .action-btn {
    width: 40px;
    height: 40px;
    font-size: 14px;
  }
  
  .back-btn {
    padding: 10px 16px;
    font-size: 0.9rem;
  }
}
</style>