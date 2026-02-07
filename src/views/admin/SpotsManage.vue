<template>
  <div class="manage-page">
    <div class="page-toolbar">
      <el-input v-model="searchText" placeholder="搜索景点名称..." class="search-input" clearable>
        <template #prefix><i class="fa-solid fa-magnifying-glass"></i></template>
      </el-input>
      <el-button type="primary" @click="openDialog()">
        <i class="fa-solid fa-plus"></i> 新增景点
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
        <el-table-column prop="title" label="景点名称" min-width="180" />
        <el-table-column prop="location" label="位置" width="160" />
        <el-table-column prop="rating" label="评分" width="80" />
        <el-table-column prop="price" label="价格" width="100" />
        <el-table-column prop="badge" label="标签" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="success">{{ row.badge }}</el-tag>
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

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" :title="editIndex === -1 ? '新增景点' : '编辑景点'" width="600px" destroy-on-close>
      <el-form :model="formData" label-width="80px" label-position="left">
        <el-form-item label="名称">
          <el-input v-model="formData.title" placeholder="请输入景点名称" />
        </el-form-item>
        <el-form-item label="位置">
          <el-input v-model="formData.location" placeholder="如：丽江 · 宁蒗" />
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
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="景点描述..." />
        </el-form-item>
        <div style="display: flex; gap: 16px;">
          <el-form-item label="评分" style="flex:1">
            <el-input-number v-model="formData.rating" :min="0" :max="5" :step="0.1" :precision="1" style="width:100%" />
          </el-form-item>
          <el-form-item label="价格" style="flex:1">
            <el-input v-model="formData.price" placeholder="¥70" />
          </el-form-item>
        </div>
        <el-form-item label="标签">
          <el-input v-model="formData.badge" placeholder="如：最受好评" />
        </el-form-item>
        <el-form-item label="区域">
          <el-select v-model="formData.region" placeholder="选择区域" style="width:100%">
            <el-option label="滇西北" value="northwest" />
            <el-option label="滇南" value="south" />
            <el-option label="滇西" value="west" />
            <el-option label="滇中" value="central" />
          </el-select>
        </el-form-item>
        <el-form-item label="主题">
          <el-select v-model="formData.theme" placeholder="选择主题" style="width:100%">
            <el-option label="摄影朝圣" value="photography" />
            <el-option label="徒步探险" value="hiking" />
            <el-option label="亲子休闲" value="family" />
            <el-option label="民俗溯源" value="culture" />
            <el-option label="康养温泉" value="wellness" />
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
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const searchText = ref('')
const dialogVisible = ref(false)
const editIndex = ref(-1)

const defaultForm = () => ({
  id: 0, title: '', location: '', image: '', description: '',
  rating: 4.5, price: '', badge: '', region: '', theme: ''
})

const formData = ref(defaultForm())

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
  { id: 1, title: '泸沽湖：东方女儿国', location: '丽江 · 宁蒗', rating: 4.9, price: '¥70', badge: '最受好评', image: 'https://images.unsplash.com/photo-1623910390172-680c44040974?auto=format&fit=crop&q=80&w=800', description: '在摩梭人的猪槽船上，看格姆女神山的倒影', region: 'northwest', theme: 'culture' },
  { id: 2, title: '元阳哈尼梯田', location: '红河 · 元阳', rating: 4.8, price: '¥100', badge: '地理奇观', image: 'https://images.unsplash.com/photo-1543868102-53644026602e?auto=format&fit=crop&q=80&w=800', description: '大地的雕刻艺术', region: 'south', theme: 'photography' },
  { id: 3, title: '普达措：森林的呼吸', location: '迪庆 · 香格里拉', rating: 4.7, price: '¥138', badge: '国家公园', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800', description: '高原湖泊、原始森林与草甸', region: 'northwest', theme: 'hiking' },
  { id: 4, title: '曼听公园：傣王御花园', location: '西双版纳 · 景洪', rating: 4.9, price: '¥40', badge: '异域风情', image: 'https://images.unsplash.com/photo-1582260273523-93d396996f0f?auto=format&fit=crop&q=80&w=800', description: '体验民族服饰旅拍', region: 'south', theme: 'culture' },
  { id: 5, title: '喜洲古镇：白族建筑魂', location: '大理 · 喜洲', rating: 4.6, price: '免费', badge: '文化传承', image: 'https://images.unsplash.com/photo-1528164344705-47542687990d?auto=format&fit=crop&q=80&w=800', description: '走在圆楼和严家大院间', region: 'west', theme: 'culture' },
  { id: 6, title: '雨崩村：徒步者的天堂', location: '迪庆 · 德钦', rating: 5.0, price: '¥55', badge: '极限挑战', image: 'https://images.unsplash.com/photo-1590424753062-3251503d2999?auto=format&fit=crop&q=80&w=800', description: '梅里雪山脚下最震撼的心灵洗礼', region: 'northwest', theme: 'hiking' },
])

const filteredList = computed(() => {
  if (!searchText.value) return dataList.value
  return dataList.value.filter(item => item.title.includes(searchText.value) || item.location.includes(searchText.value))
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
  ElMessageBox.confirm('确定删除该景点？', '提示', { type: 'warning' }).then(() => {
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
