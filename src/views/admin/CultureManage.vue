<template>
  <div class="manage-page">
    <div class="page-toolbar">
      <el-input v-model="searchText" placeholder="搜索民俗文化名称..." class="search-input" clearable>
        <template #prefix><i class="fa-solid fa-magnifying-glass"></i></template>
      </el-input>
      <el-button type="primary" @click="openDialog()">
        <i class="fa-solid fa-plus"></i> 新增文化体验
      </el-button>
    </div>

    <div class="data-table">
      <el-table :data="filteredList" stripe style="width: 100%" empty-text="暂无数据">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="图片" width="100">
          <template #default="{ row }">
            <img :src="row.image" class="table-img" />
          </template>
        </el-table-column>
        <el-table-column prop="title" label="名称" min-width="160" />
        <el-table-column prop="ethnic" label="民族" width="80" />
        <el-table-column prop="duration" label="时长" width="80" />
        <el-table-column prop="difficulty" label="难度" width="80">
          <template #default="{ row }">
            <el-rate :model-value="row.difficulty" :max="3" disabled size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="badge" label="标签" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="danger">{{ row.badge }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row, $index }">
            <div class="action-row">
              <el-button size="small" @click="openDialog(row, $index)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete($index)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="editIndex === -1 ? '新增文化体验' : '编辑文化体验'" width="600px" destroy-on-close>
      <el-form :model="formData" label-width="80px" label-position="left">
        <el-form-item label="名称">
          <el-input v-model="formData.title" placeholder="体验项目名称" />
        </el-form-item>
        <el-form-item label="民族">
          <el-select v-model="formData.ethnic" placeholder="选择民族" style="width:100%">
            <el-option label="彝族" value="彝族" />
            <el-option label="白族" value="白族" />
            <el-option label="傣族" value="傣族" />
            <el-option label="纳西族" value="纳西族" />
            <el-option label="哈尼族" value="哈尼族" />
            <el-option label="藏族" value="藏族" />
          </el-select>
        </el-form-item>
        <el-form-item label="图片">
          <div class="upload-area">
            <el-upload
              :show-file-list="false"
              :before-upload="handleBeforeUpload"
              accept="image/*"
              class="img-uploader"
            >
              <div v-if="formData.image" class="upload-preview">
                <img :src="formData.image" />
                <div class="upload-mask">
                  <i class="fa-solid fa-camera"></i> 更换图片
                </div>
              </div>
              <div v-else class="upload-placeholder">
                <i class="fa-solid fa-cloud-arrow-up"></i>
                <span>点击上传图片</span>
              </div>
            </el-upload>
          </div>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="体验描述..." />
        </el-form-item>
        <div style="display: flex; gap: 16px;">
          <el-form-item label="时长" style="flex:1">
            <el-input v-model="formData.duration" placeholder="如：2小时" />
          </el-form-item>
          <el-form-item label="难度" style="flex:1">
            <el-rate v-model="formData.difficulty" :max="3" :texts="['简单', '中等', '较难']" show-text />
          </el-form-item>
        </div>
        <el-form-item label="标签">
          <el-input v-model="formData.badge" placeholder="如：非遗体验" />
        </el-form-item>
        <div style="display: flex; gap: 16px;">
          <el-form-item label="类型" style="flex:1">
            <el-select v-model="formData.type" placeholder="体验类型" style="width:100%">
              <el-option label="手工技艺" value="craft" />
              <el-option label="节庆盛典" value="festival" />
              <el-option label="歌舞表演" value="performance" />
              <el-option label="美食制作" value="cooking" />
              <el-option label="民俗仪式" value="ritual" />
            </el-select>
          </el-form-item>
          <el-form-item label="时长类型" style="flex:1">
            <el-select v-model="formData.durationValue" placeholder="时长分类" style="width:100%">
              <el-option label="1小时内" value="short" />
              <el-option label="半天体验" value="half" />
              <el-option label="全天沉浸" value="full" />
              <el-option label="多日深度" value="multi" />
            </el-select>
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const searchText = ref('')
const dialogVisible = ref(false)
const editIndex = ref(-1)

const defaultForm = () => ({
  id: 0, title: '', ethnic: '', image: '', description: '',
  duration: '', difficulty: 1, badge: '', type: '', durationValue: '',
  ethnicValue: '', ethnicIcon: 'fa-solid fa-palette'
})

const formData = ref(defaultForm())

const ethnicMap = { '彝族': 'yi', '白族': 'bai', '傣族': 'dai', '纳西族': 'naxi', '哈尼族': 'hani', '藏族': 'tibetan' }

const handleBeforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  if (!isImage) { ElMessage.warning('只能上传图片文件'); return false }
  if (file.size > 5 * 1024 * 1024) { ElMessage.warning('图片大小不能超过5MB'); return false }
  const reader = new FileReader()
  reader.onload = (e) => { formData.value.image = e.target.result }
  reader.readAsDataURL(file)
  return false
}

const dataList = ref([
  { id: 1, title: '大理白族扎染', ethnic: '白族', difficulty: 1, duration: '2小时', badge: '非遗体验', image: 'https://images.unsplash.com/photo-1590301157293-205891733175?auto=format&fit=crop&q=80&w=800', description: '用板蓝根为原料，在棉麻布料上创造蓝白相间的纹样', ethnicIcon: 'fa-solid fa-palette', ethnicValue: 'bai', type: 'craft', durationValue: 'short' },
  { id: 2, title: '版纳傣族泼水节', ethnic: '傣族', difficulty: 1, duration: '全天', badge: '节庆体验', image: 'https://images.unsplash.com/photo-1605634317631-9b0f7e93a28d?auto=format&fit=crop&q=80&w=800', description: '参与东方狂欢节，用圣洁的水花传递祝福', ethnicIcon: 'fa-solid fa-water', ethnicValue: 'dai', type: 'festival', durationValue: 'full' },
  { id: 3, title: '丽江东巴文书写', ethnic: '纳西族', difficulty: 2, duration: '1.5小时', badge: '文化溯源', image: 'https://images.unsplash.com/photo-1544928147-2f50c15e5095?auto=format&fit=crop&q=80&w=800', description: '跟随东巴祭司学习活着的象形文字', ethnicIcon: 'fa-solid fa-book-open', ethnicValue: 'naxi', type: 'craft', durationValue: 'short' },
  { id: 4, title: '楚雄彝族火把节', ethnic: '彝族', difficulty: 1, duration: '半天', badge: '节庆体验', image: 'https://images.unsplash.com/photo-1578307987500-515d50656394?auto=format&fit=crop&q=80&w=800', description: '点燃火把围着篝火起舞，品尝坨坨肉', ethnicIcon: 'fa-solid fa-fire-flame-curved', ethnicValue: 'yi', type: 'festival', durationValue: 'half' },
  { id: 5, title: '元阳哈尼梯田农耕', ethnic: '哈尼族', difficulty: 3, duration: '全天', badge: '农耕文化', image: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=800', description: '跟随哈尼族人学习梯田插秧、捕鱼', ethnicIcon: 'fa-solid fa-seedling', ethnicValue: 'hani', type: 'ritual', durationValue: 'full' },
  { id: 6, title: '香格里拉锅庄舞', ethnic: '藏族', difficulty: 1, duration: '1小时', badge: '歌舞体验', image: 'https://images.unsplash.com/photo-1546534490-149011116688?auto=format&fit=crop&q=80&w=800', description: '在松赞林寺旁，伴着弦子琴的节奏学习锅庄舞步', ethnicIcon: 'fa-solid fa-music', ethnicValue: 'tibetan', type: 'performance', durationValue: 'short' },
])

const filteredList = computed(() => {
  if (!searchText.value) return dataList.value
  return dataList.value.filter(item => item.title.includes(searchText.value) || item.ethnic.includes(searchText.value))
})

const openDialog = (row, index) => {
  if (row) {
    editIndex.value = index
    formData.value = { ...row }
  } else {
    editIndex.value = -1
    formData.value = defaultForm()
    formData.value.id = dataList.value.length > 0 ? Math.max(...dataList.value.map(d => d.id)) + 1 : 1
  }
  dialogVisible.value = true
}

const handleSave = () => {
  if (!formData.value.title) { ElMessage.warning('请输入名称'); return }
  formData.value.ethnicValue = ethnicMap[formData.value.ethnic] || ''
  if (editIndex.value === -1) {
    dataList.value.push({ ...formData.value })
    ElMessage.success('新增成功')
  } else {
    dataList.value[editIndex.value] = { ...formData.value }
    ElMessage.success('更新成功')
  }
  dialogVisible.value = false
}

const handleDelete = (index) => {
  ElMessageBox.confirm('确定删除该文化体验？', '提示', { type: 'warning' }).then(() => {
    dataList.value.splice(index, 1)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.manage-page { width: 100%; }
.page-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; gap: 16px; }
.search-input { max-width: 320px; }
.data-table { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); border: 1px solid #E8EDF2; }
.table-img { width: 60px; height: 40px; border-radius: 6px; object-fit: cover; }
.action-row { display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.page-toolbar :deep(.el-button--primary) { background: #3B82F6 !important; border-color: #3B82F6 !important; }
.page-toolbar :deep(.el-button--primary:hover) { background: #2563EB !important; border-color: #2563EB !important; }

.upload-area { width: 100%; }
.img-uploader { width: 100%; }
.img-uploader :deep(.el-upload) { width: 100%; }
.upload-preview { position: relative; width: 200px; height: 130px; border-radius: 8px; overflow: hidden; cursor: pointer; }
.upload-preview img { width: 100%; height: 100%; object-fit: cover; }
.upload-mask {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5); color: white; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 4px; font-size: 0.8rem;
  opacity: 0; transition: opacity 0.2s;
}
.upload-preview:hover .upload-mask { opacity: 1; }
.upload-placeholder {
  width: 200px; height: 130px; border: 2px dashed #D1D5DB; border-radius: 8px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 8px; color: #94A3B8; cursor: pointer; transition: all 0.2s;
}
.upload-placeholder:hover { border-color: #3B82F6; color: #3B82F6; }
.upload-placeholder i { font-size: 1.5rem; }
.upload-placeholder span { font-size: 0.8rem; }
</style>
