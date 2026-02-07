<template>
  <div class="manage-page">
    <div class="page-toolbar">
      <el-input v-model="searchText" placeholder="搜索住宿名称..." class="search-input" clearable>
        <template #prefix><i class="fa-solid fa-magnifying-glass"></i></template>
      </el-input>
      <el-button type="primary" @click="openDialog()">
        <i class="fa-solid fa-plus"></i> 新增住宿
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
        <el-table-column prop="title" label="住宿名称" min-width="180" />
        <el-table-column prop="location" label="位置" width="160" />
        <el-table-column prop="score" label="评分" width="80" />
        <el-table-column prop="price" label="价格" width="100" />
        <el-table-column prop="badge" label="标签" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="info">{{ row.badge }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="设施" min-width="200">
          <template #default="{ row }">
            <el-tag v-for="a in row.amenities" :key="a" size="small" style="margin-right:4px;">{{ a }}</el-tag>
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

    <el-dialog v-model="dialogVisible" :title="editIndex === -1 ? '新增住宿' : '编辑住宿'" width="600px" destroy-on-close>
      <el-form :model="formData" label-width="80px" label-position="left">
        <el-form-item label="名称">
          <el-input v-model="formData.title" placeholder="住宿名称" />
        </el-form-item>
        <el-form-item label="位置">
          <el-input v-model="formData.location" placeholder="如：香格里拉 · 松赞林寺旁" />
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
        <div style="display: flex; gap: 16px;">
          <el-form-item label="评分" style="flex:1">
            <el-input-number v-model="formData.score" :min="0" :max="5" :step="0.1" :precision="1" style="width:100%" />
          </el-form-item>
          <el-form-item label="价格" style="flex:1">
            <el-input v-model="formData.price" placeholder="¥1,880" />
          </el-form-item>
        </div>
        <el-form-item label="标签">
          <el-input v-model="formData.badge" placeholder="如：极致藏奢" />
        </el-form-item>
        <el-form-item label="设施">
          <el-input v-model="amenitiesText" placeholder="用逗号分隔，如：藏式建筑,雪山远眺,管家服务" />
        </el-form-item>
        <div style="display: flex; gap: 16px;">
          <el-form-item label="类型" style="flex:1">
            <el-select v-model="formData.type" placeholder="住宿类型" style="width:100%">
              <el-option label="野奢营地" value="camp" />
              <el-option label="精品民宿" value="bnb" />
              <el-option label="古镇客栈" value="inn" />
              <el-option label="星级酒店" value="hotel" />
            </el-select>
          </el-form-item>
          <el-form-item label="景观" style="flex:1">
            <el-select v-model="formData.view" placeholder="窗外景观" style="width:100%">
              <el-option label="苍山洱海" value="lake" />
              <el-option label="雪山视图" value="mountain" />
              <el-option label="森林氧吧" value="forest" />
              <el-option label="古城夜景" value="city" />
            </el-select>
          </el-form-item>
        </div>
        <el-form-item label="价格区间">
          <el-select v-model="formData.priceRange" placeholder="价格区间" style="width:100%">
            <el-option label="¥300-600" value="low" />
            <el-option label="¥600-1200" value="mid" />
            <el-option label="¥1200-2500" value="high" />
            <el-option label="¥2500+" value="luxury" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const searchText = ref('')
const dialogVisible = ref(false)
const editIndex = ref(-1)
const amenitiesText = ref('')

const defaultForm = () => ({
  id: 0, title: '', location: '', image: '', score: 4.5, price: '',
  badge: '', amenities: [], type: '', view: '', priceRange: ''
})

const formData = ref(defaultForm())

watch(() => formData.value.amenities, (val) => {
  if (Array.isArray(val)) amenitiesText.value = val.join(',')
}, { immediate: true })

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
  { id: 1, title: '松赞香格里拉林卡', location: '香格里拉 · 松赞林寺旁', score: 4.9, price: '¥1,880', badge: '极致藏奢', image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800', amenities: ['藏式建筑', '雪山远眺', '管家服务'], type: 'hotel', view: 'mountain', priceRange: 'high' },
  { id: 2, title: '大理夕语海精品美宿', location: '大理 · 双廊古镇', score: 4.8, price: '¥899', badge: '一线海景', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800', amenities: ['亲水露台', '网红浴缸', '含双早'], type: 'bnb', view: 'lake', priceRange: 'mid' },
  { id: 3, title: '柏联酒店：地热界的顶流', location: '腾冲 · 和顺古镇', score: 4.9, price: '¥3,500', badge: '私汤疗愈', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800', amenities: ['独栋别墅', '天然温泉', '私密性极佳'], type: 'hotel', view: 'forest', priceRange: 'luxury' },
  { id: 4, title: '雨崩野语：开门见雪山', location: '德钦 · 雨崩上村', score: 4.7, price: '¥680', badge: '雨崩秘境', image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800', amenities: ['全景天窗', '徒步枢纽', '暖气充足'], type: 'camp', view: 'mountain', priceRange: 'mid' },
])

const filteredList = computed(() => {
  if (!searchText.value) return dataList.value
  return dataList.value.filter(item => item.title.includes(searchText.value) || item.location.includes(searchText.value))
})

const openDialog = (row, index) => {
  if (row) {
    editIndex.value = index
    formData.value = { ...row, amenities: [...row.amenities] }
  } else {
    editIndex.value = -1
    formData.value = defaultForm()
    formData.value.id = dataList.value.length > 0 ? Math.max(...dataList.value.map(d => d.id)) + 1 : 1
  }
  dialogVisible.value = true
}

const handleSave = () => {
  if (!formData.value.title) { ElMessage.warning('请输入名称'); return }
  formData.value.amenities = amenitiesText.value.split(',').map(s => s.trim()).filter(Boolean)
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
  ElMessageBox.confirm('确定删除该住宿？', '提示', { type: 'warning' }).then(() => {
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
