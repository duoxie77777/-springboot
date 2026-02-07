<template>
    <Teleport to="body">
        <Transition name="modal-fade">
            <div v-if="visible" class="modal-overlay" @click.self="close">
                <div class="culture-modal-wrapper">
                    <!-- 关闭按钮 -->
                    <button class="close-btn" @click="close">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                    <div class="culture-window">
                        <div class="window-gallery">
                            <span class="art-tag">CULTURAL HERITAGE / {{ String(culture.id).padStart(2, '0') }}</span>
                            <img :src="culture.image" :alt="culture.title">
                        </div>

                        <div class="info-panel">
                            <div class="category-path">{{ cultureInfo.categoryPath }}</div>
                            <h1>{{ culture.title }}</h1>

                            <div class="detail-card">
                                <p>
                                    <strong>体验时长：{{ culture.duration }}</strong><br>
                                    {{ culture.description }}
                                </p>
                            </div>

                            <div class="booking-input-wrap">
                                <div class="booking-row">
                                    <el-input v-model="bookingForm.name" placeholder="预约人姓名" class="booking-input" />
                                    <el-date-picker v-model="bookingForm.date" type="date" placeholder="选择日期"
                                        class="booking-input" format="YYYY-MM-DD" value-format="YYYY-MM-DD" />
                                </div>
                                <div class="booking-row">
                                    <el-select v-model="bookingForm.timeSlot" placeholder="选择体验时段"
                                        class="booking-input">
                                        <el-option v-for="slot in timeSlots" :key="slot.value" :label="slot.label"
                                            :value="slot.value" />
                                    </el-select>
                                </div>
                            </div>

                            <el-button type="primary" size="large" @click="submitBooking" class="apply-btn"
                                :loading="isSubmitting">
                                {{ isSubmitting ? '正在提交...' : '即刻开启体验' }}
                            </el-button>

                            <div class="floating-deco">ART</div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ElInput, ElDatePicker, ElSelect, ElOption, ElButton, ElMessage } from 'element-plus'

const props = defineProps({
    visible: { type: Boolean, default: false },
    culture: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:visible'])

const close = () => { emit('update:visible', false) }

const isSubmitting = ref(false)

const bookingForm = ref({ name: '', date: '', timeSlot: '' })

const timeSlots = ref([
    { label: '上午场 10:00', value: 'morning' },
    { label: '下午场 14:30', value: 'afternoon' }
])

const cultureInfo = ref({
    categoryPath: '民俗 · 非遗手工 · 沉浸体验'
})

watch(() => props.visible, (val) => {
    if (val) {
        bookingForm.value = { name: '', date: '', timeSlot: '' }
        if (props.culture.ethnic) {
            cultureInfo.value.categoryPath = `民俗 · ${props.culture.ethnic} · 沉浸体验`
        }
    }
})

const submitBooking = async () => {
    if (!bookingForm.value.name || !bookingForm.value.date || !bookingForm.value.timeSlot) {
        ElMessage.warning('请填写完整信息')
        return
    }

    isSubmitting.value = true
    try {
        await new Promise(resolve => setTimeout(resolve, 1500))

        // 保存预约记录到 localStorage
        const slotLabel = timeSlots.value.find(s => s.value === bookingForm.value.timeSlot)?.label || bookingForm.value.timeSlot
        const booking = {
            type: '文化体验',
            title: props.culture.title || '未知体验',
            userName: bookingForm.value.name,
            date: bookingForm.value.date,
            detail: `时段: ${slotLabel} | 民族: ${props.culture.ethnic || ''}`,
            status: '待确认',
            time: new Date().toLocaleString('zh-CN')
        }
        try {
            const bookings = JSON.parse(localStorage.getItem('yunCheng_bookings') || '[]')
            bookings.push(booking)
            localStorage.setItem('yunCheng_bookings', JSON.stringify(bookings))
        } catch {}

        ElMessage.success('预约申请已提交！我们将在15分钟内与您联系确认详情。')
        bookingForm.value = { name: '', date: '', timeSlot: '' }
    } catch (error) {
        ElMessage.error('提交失败，请稍后重试')
    } finally {
        isSubmitting.value = false
    }
}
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

.modal-fade-enter-active, .modal-fade-leave-active { transition: all 0.3s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
.modal-fade-enter-from .culture-modal-wrapper,
.modal-fade-leave-to .culture-modal-wrapper { transform: scale(0.9) translateY(30px); opacity: 0; }

.close-btn {
    position: absolute; top: -15px; right: -15px;
    width: 40px; height: 40px; border-radius: 50%; border: none;
    background: white; color: #666; font-size: 1.2rem;
    cursor: pointer; z-index: 10;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 2px 10px rgba(0,0,0,0.15);
    transition: all 0.3s;
}
.close-btn:hover { background: #f5f5f5; color: #333; }

.culture-modal-wrapper {
    position: relative;
    max-width: 1200px;
    width: 90%;
    transition: all 0.3s ease;
}

.culture-window {
    background: #fff;
    display: flex;
    box-shadow: 0 40px 100px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    min-height: 550px;
}

.window-gallery { flex: 1.5; position: relative; background: #233D4D; }
.window-gallery img { width: 100%; height: 100%; object-fit: cover; opacity: 0.85; filter: contrast(1.1); }
.art-tag {
    position: absolute; top: 40px; left: 40px; color: white;
    border: 1px solid white; padding: 5px 15px; font-size: 0.8rem; letter-spacing: 2px;
}

.info-panel {
    flex: 1; padding: 60px; display: flex; flex-direction: column;
    justify-content: center; background-color: #fff; position: relative;
}
.info-panel h1 { font-size: 2.5rem; margin: 0 0 10px; color: #233D4D; letter-spacing: -1px; }
.category-path { color: #D4A373; font-weight: bold; margin-bottom: 30px; text-transform: uppercase; font-size: 0.9rem; }

.detail-card { background: #F9F7F2; padding: 25px; border-radius: 4px; margin-bottom: 40px; border-left: 4px solid #233D4D; }
.detail-card p { margin: 0; color: #555; line-height: 1.8; font-size: 1rem; }

.booking-input-wrap { margin-bottom: 40px; }
.booking-row { display: flex; gap: 20px; margin-bottom: 20px; }
.booking-input { flex: 1; }

.booking-input :deep(.el-input__wrapper:focus-within) { border-bottom-color: #233D4D !important; }
.booking-input :deep(.el-input__inner) { font-size: 1rem !important; padding: 0 !important; border: none !important; background: transparent !important; color: #333 !important; }
.booking-input :deep(.el-date-editor) { width: 100% !important; }
.booking-input :deep(.el-select__trigger) { padding: 0 !important; }

.apply-btn {
    background: #233D4D !important; color: white !important; border: none !important;
    padding: 20px !important; width: 100% !important; font-size: 1.1rem !important;
    letter-spacing: 4px !important; border-radius: 0 !important;
    height: auto !important; line-height: 1.5 !important;
}
.apply-btn:hover { background: #233D4D !important; opacity: 1 !important; }

.floating-deco {
    position: absolute; bottom: -20px; right: -20px;
    font-size: 8rem; color: #f0f0f0; z-index: -1; font-weight: 900; line-height: 1;
}

@media (max-width: 900px) {
    .culture-window { flex-direction: column; min-height: auto; }
    .window-gallery { height: 300px; flex: none; }
    .info-panel { padding: 40px; flex: none; }
    .booking-row { flex-direction: column; gap: 20px; }
    .booking-input { width: 100%; }
}
</style>
