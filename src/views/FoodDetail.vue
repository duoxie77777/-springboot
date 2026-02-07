<template>
    <Teleport to="body">
        <Transition name="modal-fade">
            <div v-if="visible" class="modal-overlay" @click.self="close">
                <div class="notebook-container">
                    <div class="notebook-page">
                        <!-- 关闭按钮 -->
                        <button class="close-btn" @click="close">
                            <i class="fa-solid fa-xmark"></i>
                        </button>

                        <!-- 收藏印章按钮 -->
                        <div class="interaction-stamps">
                            <button class="stamp" :class="{ active: isFavorited }" @click="toggleFavorite">
                                <i class="fa-solid fa-heart"></i><br>私藏
                            </button>
                        </div>

                        <!-- 标题区域 -->
                        <div class="journal-header">
                            <div>
                                <span style="font-family: monospace; opacity: 0.5;">ENTRY NO. {{ String(food.id).padStart(3, '0') }}</span>
                                <h1>{{ food.title }}</h1>
                            </div>
                            <div style="font-size: 1.2rem; color: var(--stamp);"># 地道·寻味</div>
                        </div>

                        <!-- 拍立得图片 -->
                        <div class="polaroid-frame">
                            <img :src="food.image" :alt="food.title">
                            <div class="polaroid-caption">{{ food.badge }}</div>
                        </div>

                        <!-- 正文内容 -->
                        <article class="notes-text">
                            {{ food.description }}
                            <br><br>
                            <strong>{{ food.location }}</strong> · 热度 {{ food.heat }} · 评分 {{ food.rating }}
                        </article>

                        <!-- 评分区域 -->
                        <div style="margin: 30px 0; font-size: 1.2rem; border-left: 5px solid var(--tape); padding-left: 15px;">
                            <span>我的寻味评价：</span>
                            <span id="stars" style="color: #ddd; cursor: pointer;">
                                <i v-for="star in 5" :key="star" class="fa-solid fa-star"
                                    :style="{ color: star <= score ? '#EF7C52' : '#ddd' }" @click="setScore(star)"></i>
                            </span>
                            <b id="score" style="color: var(--accent); margin-left: 10px;">{{ score }}.0</b>
                        </div>

                        <!-- 评论区域 -->
                        <section class="comment-section">
                            <div class="comment-title">
                                <i class="fa-solid fa-pen-nib"></i> 留下的寻味碎纸条
                            </div>

                            <div class="comment-form">
                                <el-input v-model="commentText" type="textarea" :rows="3" placeholder="写下你的味觉记忆..."
                                    class="comment-textarea"></el-input>
                                <div class="form-footer">
                                    <span style="font-size: 0.8rem; color: #999;">请保持文明用语</span>
                                    <el-button type="primary" @click="submitComment" class="submit-btn">
                                        贴上笔记
                                    </el-button>
                                </div>
                            </div>

                            <ul class="comment-list">
                                <li class="comment-item" v-for="(item, index) in commentList" :key="index">
                                    <div class="comment-meta">
                                        <span>{{ item.author }}</span>
                                        <span>{{ item.date }}</span>
                                    </div>
                                    <div class="comment-content">{{ item.content }}</div>
                                </li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue';
import { ElInput, ElButton, ElMessage } from 'element-plus';

const props = defineProps({
    visible: { type: Boolean, default: false },
    food: { type: Object, default: () => ({}) }
});

const emit = defineEmits(['update:visible']);

const close = () => {
    emit('update:visible', false);
};

const isFavorited = ref(false);
const score = ref(0);
const commentText = ref('');
const commentList = ref([
    { author: '食客 @小李子', date: '2026-02-01', content: '这家店的汤头真的绝，蒙自米线那种韧劲儿是外地学不来的。' },
    { author: '食客 @大理猫', date: '2026-01-25', content: '老板推荐加点薄荷，试了下，清爽去油腻，很有新意！' }
]);

// 每次打开弹窗重置评分
watch(() => props.visible, (val) => {
    if (val) {
        score.value = 0;
        commentText.value = '';
        isFavorited.value = false;
    }
});

const toggleFavorite = () => { isFavorited.value = !isFavorited.value; };
const setScore = (value) => { score.value = value; };

const submitComment = () => {
    const text = commentText.value.trim();
    if (!text) { ElMessage.warning('请输入评论内容'); return; }
    const now = new Date().toISOString().split('T')[0];
    commentList.value.unshift({ author: '新访客', date: now, content: text });
    commentText.value = '';
    ElMessage.success('碎纸条已贴好！');
};
</script>

<style scoped>
/* 弹窗遮罩 */
.modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 2000;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    overflow-y: auto;
    padding: 40px 20px;
    backdrop-filter: blur(4px);
}

/* 过渡动画 */
.modal-fade-enter-active, .modal-fade-leave-active {
    transition: all 0.3s ease;
}
.modal-fade-enter-from, .modal-fade-leave-to {
    opacity: 0;
}
.modal-fade-enter-from .notebook-container,
.modal-fade-leave-to .notebook-container {
    transform: scale(0.9) translateY(30px);
    opacity: 0;
}

/* 关闭按钮 */
.close-btn {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    background: rgba(0,0,0,0.08);
    color: #666;
    font-size: 1.2rem;
    cursor: pointer;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
}
.close-btn:hover {
    background: rgba(0,0,0,0.15);
    color: #333;
}

.notebook-container {
    width: 100%;
    max-width: 950px;
    transition: all 0.3s ease;
}

.notebook-page {
    background: #FDFBF7;
    padding: 50px 70px;
    box-shadow: 5px 5px 25px rgba(0, 0, 0, 0.1);
    position: relative;
    border-left: 50px solid #f0e6d6;
    border-radius: 8px;
}

.notebook-page::before {
    content: '';
    position: absolute;
    left: -35px;
    top: 0; bottom: 0;
    width: 20px;
    background-image: radial-gradient(circle, #888 5px, transparent 6px);
    background-size: 20px 40px;
}

.journal-header {
    border-bottom: 2px solid #1B4332;
    margin-bottom: 30px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding-bottom: 10px;
}
.journal-header h1 { font-size: 2.8rem; margin: 0; color: #1B4332; }

.polaroid-frame {
    background: white;
    padding: 15px 15px 40px 15px;
    box-shadow: 3px 3px 12px rgba(0, 0, 0, 0.15);
    transform: rotate(-1.5deg);
    width: 340px;
    float: right;
    margin: 0 0 30px 30px;
}
.polaroid-frame img { width: 100%; height: 280px; object-fit: cover; }
.polaroid-caption { text-align: center; margin-top: 15px; font-weight: bold; color: #666; }

.notes-text { font-size: 1.25rem; line-height: 2.2; margin-top: 20px; color: #1B4332; }
.notes-text strong { color: #D62828; }

.comment-section { margin-top: 60px; border-top: 2px solid #1B4332; padding-top: 30px; }
.comment-title { font-size: 1.5rem; margin-bottom: 25px; color: #1B4332; display: flex; align-items: center; gap: 10px; }

.comment-form {
    background: #fff9c4;
    padding: 20px;
    border-radius: 5px;
    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.05);
    margin-bottom: 40px;
    border-top: 8px solid rgba(212, 163, 115, 0.4);
}
.comment-textarea { width: 100%; }
.form-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
.submit-btn {
    background: #1B4332 !important; color: white !important; border: none !important;
    padding: 6px 20px !important; border-radius: 3px !important;
}

.comment-list { list-style: none; padding: 0; }
.comment-item { padding: 15px 0; border-bottom: 1px solid #e0e0e0; }
.comment-meta { font-size: 0.9rem; color: #666; display: flex; justify-content: space-between; margin-bottom: 8px; }
.comment-content { font-size: 1.1rem; color: #333; }

.interaction-stamps { position: absolute; top: 50px; right: 70px; display: flex; gap: 15px; }
.stamp {
    width: 70px; height: 70px;
    border: 2px solid #D62828; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: #D62828; font-weight: bold; cursor: pointer;
    transform: rotate(10deg); background: none; font-family: inherit;
}
.stamp.active { background: #D62828; color: white; }

@media (max-width: 800px) {
    .notebook-page { padding: 30px; border-left: none; }
    .polaroid-frame { float: none; width: 100%; margin: 20px 0; }
    .interaction-stamps { right: 30px; top: 30px; }
}
</style>
