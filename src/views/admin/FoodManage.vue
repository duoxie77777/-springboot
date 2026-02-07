<template>
  <div class="manage-page">
    <div class="page-toolbar">
      <el-input v-model="searchText" placeholder="搜索美食名称..." class="search-input" clearable>
        <template #prefix><i class="fa-solid fa-magnifying-glass"></i></template>
      </el-input>
      <el-button type="primary" @click="openDialog()">
        <i class="fa-solid fa-plus"></i> 新增美食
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
        <el-table-column prop="title" label="美食名称" min-width="160" />
        <el-table-column prop="location" label="地区" width="140" />
        <el-table-column prop="rating" label="评分" width="80" />
        <el-table-column prop="heat" label="热度" width="80" />
        <el-table-column prop="badge" label="标签" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="warning">{{ row.badge }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="taste" label="口味" width="100" />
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

    <el-dialog v-model="dialogVisible" :title="editIndex === -1 ? '新增美食' : '编辑美食'" width="600px" destroy-on-close>
      <el-form :model="formData" label-width="80px" label-position="left">
        <el-form-item label="名称">
          <el-input v-model="formData.title" placeholder="美食名称" />
        </el-form-item>
        <el-form-item label="地区">
          <el-input v-model="formData.location" placeholder="如：滇中 · 蒙自" />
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
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="美食描述..." />
        </el-form-item>
        <div style="display: flex; gap: 16px;">
          <el-form-item label="评分" style="flex:1">
            <el-input v-model="formData.rating" placeholder="5.0" />
          </el-form-item>
          <el-form-item label="热度" style="flex:1">
            <el-input v-model="formData.heat" placeholder="99k+" />
          </el-form-item>
        </div>
        <el-form-item label="标签">
          <el-input v-model="formData.badge" placeholder="如：进店必点" />
        </el-form-item>
        <div style="display: flex; gap: 16px;">
          <el-form-item label="口味" style="flex:1">
            <el-select v-model="formData.taste" placeholder="选择口味" style="width:100%">
              <el-option label="酸辣开胃" value="spicy" />
              <el-option label="咸鲜醇厚" value="savory" />
              <el-option label="清新原味" value="fresh" />
              <el-option label="奇趣虫宴" value="exotic" />
            </el-select>
          </el-form-item>
          <el-form-item label="场景" style="flex:1">
            <el-select v-model="formData.scene" placeholder="选择场景" style="width:100%">
              <el-option label="街头小吃" value="street" />
              <el-option label="民族大餐" value="ethnic" />
              <el-option label="非遗老字号" value="heritage" />
              <el-option label="深夜食堂" value="night" />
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
  id: 0, title: '', location: '', image: '', description: '',
  rating: '', heat: '', badge: '', taste: '', scene: '', comment: '', typeIcon: 'fa-solid fa-bowl-food'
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
  { id: 1, title: '传统过桥米线', location: '滇中 · 蒙自', rating: '5.0', heat: '99k+', badge: '进店必点', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800', description: '一人一锅，滚烫的鸡汤锁住鲜美', taste: 'savory', scene: 'heritage', comment: '美食家力荐', typeIcon: 'fa-solid fa-bowl-food' },
  { id: 2, title: '傣味手抓饭', location: '滇南 · 版纳', rating: '4.8', heat: '85k+', badge: '民族风情', image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=800', description: '以芭蕉叶为底，汇聚酸笋、香茅草烤鱼', taste: 'spicy', scene: 'ethnic', comment: '拍照超美', typeIcon: 'fa-solid fa-leaf' },
  { id: 3, title: '现烤鲜花饼', location: '滇中 · 昆明', rating: '4.9', heat: '120k+', badge: '最佳伴手礼', image: 'https://images.unsplash.com/photo-1541696490-8744a5db0228?auto=format&fit=crop&q=80&w=800', description: '将清晨采摘的食用玫瑰包裹入酥皮', taste: 'fresh', scene: 'street', comment: '甜而不腻', typeIcon: 'fa-solid fa-cookie' },
  { id: 4, title: '烤乳扇/乳饼', location: '滇西 · 大理', rating: '4.7', heat: '67k+', badge: '非遗小吃', image: 'https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format&fit=crop&q=80&w=800', description: '牛奶做成片片卖，抹上玫瑰酱炭火慢烤', taste: 'fresh', scene: 'heritage', comment: '地道白族味', typeIcon: 'fa-solid fa-cheese' },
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
  ElMessageBox.confirm('确定删除该美食？', '提示', { type: 'warning' }).then(() => {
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
