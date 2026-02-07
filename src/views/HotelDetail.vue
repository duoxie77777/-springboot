<template>
    <Teleport to="body">
        <Transition name="modal-fade">
            <div v-if="visible" class="modal-overlay" @click.self="close">
                <div class="postcard-wrapper">
                    <!-- 关闭按钮 -->
                    <button class="close-btn" @click="close">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                    <div class="postcard-container">
                        <div class="postage-stamp">
                            <div class="stamp-inner">
                                SHANGRI-LA<br>27.3° N
                            </div>
                        </div>

                        <div class="postcard-cover">
                            <img :src="hotel.image" :alt="hotel.title" loading="lazy">
                            <div class="view-badge">
                                <div class="badge-subtitle">CURRENT VIEW</div>
                                <div class="badge-title">{{ hotelData.currentView }}</div>
                                <div class="badge-meta">
                                    <i class="fa-solid fa-wind"></i> 实时风速 {{ hotelData.windSpeed }} |
                                    <i class="fa-solid fa-cloud-sun"></i> 见山概率 {{ hotelData.visibility }}
                                </div>
                            </div>
                        </div>

                        <div class="postcard-content">
                            <div class="hotel-header">
                                <h2>{{ hotel.title }}</h2>
                                <div class="location-tag">
                                    <i class="fa-solid fa-location-dot"></i> {{ hotel.location }}
                                </div>
                            </div>

                            <div class="env-data">
                                <div class="data-item">
                                    <label>海拔高度</label>
                                    <span>{{ hotelData.altitude }}</span>
                                </div>
                                <div class="data-item">
                                    <label>负氧离子</label>
                                    <span>{{ hotelData.oxygen }}</span>
                                </div>
                                <div class="data-item">
                                    <label>景观等级</label>
                                    <span>{{ hotelData.viewLevel }}</span>
                                </div>
                            </div>

                            <div class="booking-form">
                                <div class="input-group">
                                    <label>入住日期 / Check-in</label>
                                    <el-date-picker v-model="bookingForm.checkInDate" type="date" placeholder="选择入住日期"
                                        style="width: 100%" :disabled-date="disabledPastDate" />
                                </div>
                                <div class="input-group">
                                    <label>房型选择 / Room Type</label>
                                    <el-select v-model="bookingForm.roomType" placeholder="选择房型" style="width: 100%">
                                        <el-option v-for="room in roomTypes" :key="room.value" :label="room.label"
                                            :value="room.value" />
                                    </el-select>
                                </div>
                                <div class="input-group">
                                    <label>特殊嘱托 / Message to Butler</label>
                                    <el-input style="width: 100%;" v-model="bookingForm.specialRequest"
                                        placeholder="例：需要加湿器、对花粉过敏..." type="textarea" :rows="3" resize="none" />
                                </div>
                            </div>

                            <div class="booking-footer">
                                <div class="total-price">
                                    {{ hotel.price }} <span>/ 晚</span>
                                </div>
                                <el-button type="primary" size="large" @click="handleBooking" :loading="isBooking"
                                    class="confirm-btn" :disabled="isBooking">
                                    {{ isBooking ? '正在寄送...' : '寄出预约单' }}
                                </el-button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ElDatePicker, ElSelect, ElOption, ElInput, ElButton, ElMessage } from 'element-plus'

const props = defineProps({
    visible: { type: Boolean, default: false },
    hotel: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:visible'])

const close = () => { emit('update:visible', false) }

const isBooking = ref(false)

const bookingForm = ref({
    checkInDate: '',
    roomType: '',
    specialRequest: ''
})

const roomTypes = ref([
    { label: '林卡高级大床房 (含双早)', value: 'deluxe' },
    { label: '雪山远眺套房 (含下午茶)', value: 'suite' },
    { label: '藏式复式家庭房', value: 'family' }
])

const hotelData = ref({
    currentView: '梅里雪山 · 日照金山',
    windSpeed: '3m/s',
    visibility: '85%',
    altitude: '3,300m',
    oxygen: '12,000+',
    viewLevel: 'AAAAA'
})

const disabledPastDate = (time) => {
    return time.getTime() < Date.now() - 8.64e7
}

watch(() => props.visible, (val) => {
    if (val) {
        bookingForm.value = { checkInDate: '', roomType: '', specialRequest: '' }
    }
})

const handleBooking = async () => {
    if (!bookingForm.value.checkInDate) { ElMessage.warning('请选择入住日期'); return }
    if (!bookingForm.value.roomType) { ElMessage.warning('请选择房型'); return }

    isBooking.value = true
    try {
        await new Promise(resolve => setTimeout(resolve, 1500))

        // 保存预约记录到 localStorage
        const roomLabel = roomTypes.value.find(r => r.value === bookingForm.value.roomType)?.label || bookingForm.value.roomType
        const checkInStr = bookingForm.value.checkInDate instanceof Date ? bookingForm.value.checkInDate.toISOString().split('T')[0] : String(bookingForm.value.checkInDate).split('T')[0]
        const currentUser = (() => { try { return JSON.parse(localStorage.getItem('yunCheng_currentUser') || '{}').username || '游客' } catch { return '游客' } })()
        const booking = {
            type: '住宿预约',
            title: props.hotel.title || '未知住宿',
            userName: currentUser,
            date: checkInStr,
            detail: `房型: ${roomLabel}${bookingForm.value.specialRequest ? ' | 备注: ' + bookingForm.value.specialRequest : ''}`,
            status: '待确认',
            time: new Date().toLocaleString('zh-CN')
        }
        try {
            const bookings = JSON.parse(localStorage.getItem('yunCheng_bookings') || '[]')
            bookings.push(booking)
            localStorage.setItem('yunCheng_bookings', JSON.stringify(bookings))
        } catch {}

        ElMessage.success({ message: '预约申请已寄出！管家将在 15 分钟内与您电话确认入住细节。', duration: 5000 })
        bookingForm.value = { checkInDate: '', roomType: '', specialRequest: '' }
    } catch (error) {
        ElMessage.error('预订失败，请稍后重试')
    } finally {
        isBooking.value = false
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
.modal-fade-enter-from .postcard-wrapper,
.modal-fade-leave-to .postcard-wrapper { transform: scale(0.9) translateY(30px); opacity: 0; }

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

.postcard-wrapper {
    position: relative;
    max-width: 1100px;
    width: 100%;
    transition: all 0.3s ease;
}

.postcard-container {
    background: #fff;
    display: flex;
    box-shadow: 20px 20px 60px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    position: relative;
    min-height: 650px;
    overflow: hidden;
}

.postage-stamp {
    position: absolute; top: 40px; right: 40px;
    width: 80px; height: 100px;
    border: 2px dashed #D4A373; padding: 5px;
    transform: rotate(5deg); z-index: 10; background: #fff;
}
.stamp-inner {
    width: 100%; height: 100%; background: #f8f8f8;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.7rem; text-align: center; color: #D4A373;
    border: 1px solid #eee; font-weight: 600; letter-spacing: 0.5px;
}

.postcard-cover { flex: 1.2; position: relative; overflow: hidden; }
.postcard-cover img { width: 100%; height: 100%; object-fit: cover; opacity: 0.92; transition: opacity 0.5s ease; }
.postcard-cover:hover img { opacity: 1; }

.view-badge {
    position: absolute; bottom: 30px; left: 30px; color: white;
    background: rgba(0, 0, 0, 0.5); padding: 20px 25px;
    backdrop-filter: blur(10px); border-left: 4px solid #D4A373;
    border-radius: 4px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}
.badge-subtitle { font-size: 0.8rem; opacity: 0.8; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 5px; }
.badge-title { font-size: 1.5rem; font-weight: bold; margin-bottom: 10px; }
.badge-meta { font-size: 0.9rem; display: flex; align-items: center; gap: 5px; }

.postcard-content {
    flex: 1; padding: 50px; display: flex; flex-direction: column;
    border-left: 1px dashed #ddd; background: #fff;
}
.hotel-header h2 { font-size: 2rem; margin: 0 0 10px; color: #1B4332; font-weight: 700; }
.location-tag { color: #888; font-size: 0.9rem; margin-bottom: 30px; display: flex; align-items: center; gap: 8px; }
.location-tag i { color: #D4A373; }

.env-data {
    display: flex; gap: 20px; margin-bottom: 35px; background: #f8f8f8;
    padding: 20px 15px; border-radius: 8px; border: 1px solid #eee;
}
.data-item { text-align: center; flex: 1; }
.data-item label { display: block; font-size: 0.75rem; color: #999; margin-bottom: 8px; text-transform: uppercase; }
.data-item span { font-weight: 700; color: #1B4332; font-size: 1.1rem; display: block; }

.booking-form { margin-top: 20px; flex: 1; }
.input-group { margin-bottom: 28px; border-bottom: 1px solid #eee; padding-bottom: 12px; }
.input-group:focus-within { border-bottom-color: #D4A373; }
.input-group label { display: block; font-size: 0.8rem; color: #D4A373; font-weight: 600; text-transform: uppercase; margin-bottom: 10px; }

.input-group :deep(.el-input__wrapper) { border: none !important; box-shadow: none !important; background: transparent !important; padding: 10px 0 !important; }
.input-group :deep(.el-input__inner) { font-size: 1rem !important; color: #2C3E50 !important; padding: 0 !important; }
.input-group :deep(.el-select .el-input__wrapper) { border: none !important; box-shadow: none !important; background: transparent !important; }
.input-group :deep(.el-textarea__inner) { border: none !important; background: transparent !important; padding: 0 !important; }

.booking-footer { margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: 20px; gap: 20px; }
.total-price { font-size: 1.8rem; font-weight: 800; color: #1B4332; white-space: nowrap; }
.total-price span { font-size: 0.9rem; font-weight: normal; color: #999; margin-left: 5px; }

.confirm-btn {
    color: white !important; border: none !important; padding: 12px 35px !important;
    border-radius: 4px !important; font-weight: 600 !important; cursor: pointer !important;
    transition: all 0.3s ease !important; font-size: 1rem !important;
}
.confirm-btn:disabled { opacity: 0.7; cursor: not-allowed !important; background: #99b4aa !important; }

@media (max-width: 900px) {
    .postcard-container { flex-direction: column; min-height: auto; }
    .postcard-cover { height: 350px; }
    .postcard-content { padding: 35px 30px; border-left: none; border-top: 1px dashed #D4A373; }
    .postage-stamp { top: 20px; right: 20px; width: 60px; height: 75px; }
    .booking-footer { flex-direction: column; gap: 15px; align-items: stretch; }
    .total-price { text-align: center; }
    .confirm-btn { width: 100%; padding: 14px 0 !important; }
}
</style>
