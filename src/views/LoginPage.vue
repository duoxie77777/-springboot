<template>
  <div class="login-page">
    <!-- 左侧视觉区 -->
    <div class="login-visual">
      <div class="visual-overlay"></div>
      <div class="visual-content">
        <div class="brand-logo" @click="goHome">云<span>·</span>CHENG</div>
        <h1>遇见·另一种生活</h1>
        <p>整合全滇资源，为您量身打造每一公里</p>
        <div class="visual-features">
          <div class="feature-item">
            <i class="fa-solid fa-mountain-sun"></i>
            <span>甄选景点</span>
          </div>
          <div class="feature-item">
            <i class="fa-solid fa-utensils"></i>
            <span>地道美食</span>
          </div>
          <div class="feature-item">
            <i class="fa-solid fa-bed"></i>
            <span>极美住宿</span>
          </div>
          <div class="feature-item">
            <i class="fa-solid fa-masks-theater"></i>
            <span>民俗文化</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧表单区 -->
    <div class="login-form-area">
      <div class="form-wrapper">
        <!-- 返回首页 -->
        <div class="back-home" @click="goHome">
          <i class="fa-solid fa-arrow-left"></i> 返回首页
        </div>

        <div class="form-header">
          <h2>{{ isLogin ? '欢迎回来' : '加入云程' }}</h2>
          <p>{{ isLogin ? '登录您的账户，开启专属旅行' : '注册账户，享受个性化服务' }}</p>
        </div>

        <el-form
          ref="formRef"
          :model="form"
          :rules="currentRules"
          label-width="0"
          size="large"
          @keyup.enter="handleSubmit"
        >
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              :placeholder="isLogin ? '用户名 / 手机号 / 邮箱' : '请设置用户名（3-20个字符）'"
              prefix-icon="User"
              class="form-input"
              clearable
            />
          </el-form-item>

          <el-form-item v-if="!isLogin" prop="email">
            <el-input
              v-model="form.email"
              placeholder="请输入邮箱地址"
              prefix-icon="Message"
              class="form-input"
              clearable
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              :placeholder="isLogin ? '请输入密码' : '请设置密码（6-20个字符）'"
              prefix-icon="Lock"
              show-password
              class="form-input"
            />
          </el-form-item>

          <el-form-item v-if="!isLogin" prop="confirmPassword">
            <el-input
              v-model="form.confirmPassword"
              type="password"
              placeholder="请再次输入密码"
              prefix-icon="Lock"
              show-password
              class="form-input"
            />
          </el-form-item>

          <div v-if="isLogin" class="remember-row">
            <el-checkbox v-model="rememberMe">记住我</el-checkbox>
            <a href="javascript:;" class="forgot-link">忘记密码？</a>
          </div>

          <el-form-item>
            <el-button
              type="primary"
              size="large"
              @click="handleSubmit"
              :loading="loading"
              class="submit-btn"
            >
              {{ loading ? '处理中...' : (isLogin ? '登 录' : '注 册') }}
            </el-button>
          </el-form-item>
        </el-form>

        <div class="form-footer">
          <p>
            {{ isLogin ? '还没有账户？' : '已有账户？' }}
            <span @click="toggleMode" class="toggle-link">
              {{ isLogin ? '立即注册' : '立即登录' }}
            </span>
          </p>
        </div>

        <div class="form-tip" v-if="!isLogin">
          <p>注册即表示同意 <a href="javascript:;">《用户协议》</a> 和 <a href="javascript:;">《隐私政策》</a></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const USERS_STORAGE_KEY = 'yunCheng_users'
const CURRENT_USER_KEY = 'yunCheng_currentUser'

const router = useRouter()
const isLogin = ref(true)
const loading = ref(false)
const formRef = ref()
const rememberMe = ref(true)

const form = reactive({
  username: '123123',
  password: '123123',
  confirmPassword: '',
  email: ''
})

function getRegisteredUsers() {
  try {
    const data = localStorage.getItem(USERS_STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

function saveCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
}

const confirmPasswordValidator = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请确认密码'))
  } else if (value !== form.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const usernameExistValidator = (rule, value, callback) => {
  if (isLogin.value) {
    callback()
    return
  }
  const users = getRegisteredUsers()
  const exists = users.some(u => u.username === value)
  if (exists) {
    callback(new Error('该用户名已被注册'))
  } else {
    callback()
  }
}

const loginRules = {
  username: [
    { required: true, message: '请输入用户名或手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const registerRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' },
    { validator: usernameExistValidator, trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: confirmPasswordValidator, trigger: 'blur' }
  ]
}

const currentRules = computed(() => isLogin.value ? loginRules : registerRules)

const toggleMode = () => {
  isLogin.value = !isLogin.value
  resetForm()
}

const resetForm = () => {
  form.username = ''
  form.password = ''
  form.confirmPassword = ''
  form.email = ''
  formRef.value?.clearValidate()
}

const doLogin = () => {
  const users = getRegisteredUsers()
  const user = users.find(u => u.username === form.username || u.email === form.username)

  if (!user) {
    ElMessage.error('账户不存在，请先注册')
    return false
  }

  if (user.password !== form.password) {
    ElMessage.error('密码错误，请重新输入')
    return false
  }

  const userInfo = {
    username: user.username,
    email: user.email,
    avatar: user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.username)}&backgroundColor=1B4332&textColor=ffffff`,
    level: user.level || '普通会员',
    registerTime: user.registerTime
  }

  saveCurrentUser(userInfo)
  ElMessage.success(`欢迎回来，${user.username}！`)
  return true
}

const doRegister = () => {
  const users = getRegisteredUsers()
  
  const newUser = {
    username: form.username,
    password: form.password,
    email: form.email,
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(form.username)}&backgroundColor=1B4332&textColor=ffffff`,
    level: '普通会员',
    registerTime: new Date().toISOString()
  }

  users.push(newUser)
  saveUsers(users)

  ElMessage.success('注册成功！请使用新账户登录')
  isLogin.value = true
  resetForm()
  form.username = newUser.username
  return true
}

const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    loading.value = true

    await new Promise(resolve => setTimeout(resolve, 400))

    if (isLogin.value) {
      const success = doLogin()
      if (success) {
        // 登录成功，跳转回上一页或首页
        const redirect = router.currentRoute.value.query.redirect || '/'
        router.push(redirect)
      }
    } else {
      doRegister()
    }
  } catch (error) {
    // 表单验证失败
  } finally {
    loading.value = false
  }
}

const handleSocialLogin = (type) => {
  ElMessage.info(`${type}登录功能暂未开放`)
}

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
  background: #f8f9fa;
}

/* 左侧视觉区 */
.login-visual {
  flex: 1;
  position: relative;
  background: url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.visual-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(27, 67, 50, 0.85) 0%, rgba(27, 67, 50, 0.6) 50%, rgba(239, 124, 82, 0.4) 100%);
}

.visual-content {
  position: relative;
  z-index: 2;
  color: white;
  text-align: center;
  padding: 60px 40px;
  max-width: 500px;
}

.brand-logo {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 3px;
  margin-bottom: 40px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.brand-logo:hover {
  opacity: 0.8;
}

.brand-logo span {
  color: #EF7C52;
}

.visual-content h1 {
  font-size: 2.8rem;
  font-weight: 700;
  letter-spacing: 6px;
  margin-bottom: 16px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.visual-content > p {
  font-size: 1.1rem;
  opacity: 0.85;
  letter-spacing: 2px;
  margin-bottom: 50px;
}

.visual-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.12);
  padding: 14px 20px;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: background 0.3s;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.2);
}

.feature-item i {
  font-size: 1.3rem;
  color: #EF7C52;
}

.feature-item span {
  font-size: 0.95rem;
  font-weight: 500;
}

/* 右侧表单区 */
.login-form-area {
  flex: 0 0 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: white;
}

.form-wrapper {
  width: 100%;
  max-width: 400px;
}

.back-home {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #6B7280;
  font-size: 0.9rem;
  cursor: pointer;
  margin-bottom: 32px;
  transition: color 0.2s;
}

.back-home:hover {
  color: #1B4332;
}

.form-header {
  margin-bottom: 32px;
}

.form-header h2 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1B4332;
  margin-bottom: 8px;
}

.form-header p {
  color: #6B7280;
  font-size: 0.9rem;
}

:deep(.form-input .el-input__wrapper) {
  border-radius: 10px;
  padding: 12px 16px;
  border: 1.5px solid #E5E7EB;
  box-shadow: none;
  transition: all 0.2s ease;
  background: #FAFAFA;
}

:deep(.form-input .el-input__wrapper:hover) {
  border-color: #c5cad0;
  background: #fff;
}

:deep(.form-input .el-input__wrapper.is-focus) {
  border-color: #1B4332;
  box-shadow: 0 0 0 3px rgba(27, 67, 50, 0.08);
  background: #fff;
}

.remember-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  margin-top: -4px;
}

:deep(.remember-row .el-checkbox__label) {
  font-size: 0.85rem;
  color: #6B7280;
}

.forgot-link {
  font-size: 0.85rem;
  color: #1B4332;
  text-decoration: none;
  font-weight: 500;
}

.forgot-link:hover {
  color: #EF7C52;
  text-decoration: underline;
}

.submit-btn {
  width: 100%;
  height: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 3px;
  border-radius: 10px;
  margin-top: 4px;
  background: linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%);
  border: none;
  transition: all 0.25s ease;
}

.submit-btn:hover {
  background: linear-gradient(135deg, #2D6A4F 0%, #40916C 100%);
  box-shadow: 0 8px 25px rgba(27, 67, 50, 0.35);
  transform: translateY(-1px);
}

.form-footer {
  text-align: center;
  margin-top: 24px;
}

.form-footer p {
  color: #6B7280;
  font-size: 0.9rem;
}

.toggle-link {
  color: #1B4332;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s;
}

.toggle-link:hover {
  color: #EF7C52;
  text-decoration: underline;
}

.divider {
  position: relative;
  text-align: center;
  margin: 28px 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #E5E7EB;
}

.divider span {
  background: white;
  padding: 0 16px;
  color: #9CA3AF;
  font-size: 0.85rem;
  position: relative;
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.social-btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1.5px solid #E5E7EB;
  background: white;
  color: #6B7280;
  font-size: 1.3rem;
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.social-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.social-btn.wechat:hover {
  border-color: #07C160;
  color: #07C160;
  background: rgba(7, 193, 96, 0.06);
}

.social-btn.qq:hover {
  border-color: #12B7F5;
  color: #12B7F5;
  background: rgba(18, 183, 245, 0.06);
}

.social-btn.weibo:hover {
  border-color: #E6162D;
  color: #E6162D;
  background: rgba(230, 22, 45, 0.06);
}

.form-tip {
  text-align: center;
  margin-top: 20px;
}

.form-tip p {
  font-size: 0.78rem;
  color: #9CA3AF;
}

.form-tip a {
  color: #1B4332;
  text-decoration: none;
}

.form-tip a:hover {
  text-decoration: underline;
}

:deep(.el-form-item) {
  margin-bottom: 20px;
}

:deep(.el-form-item:last-child) {
  margin-bottom: 0;
}

:deep(.el-form-item__error) {
  font-size: 0.78rem;
  padding-top: 4px;
}

/* 响应式 */
@media (max-width: 1024px) {
  .login-visual {
    display: none;
  }

  .login-form-area {
    flex: 1;
  }
}

@media (max-width: 480px) {
  .login-form-area {
    padding: 24px;
  }

  .form-header h2 {
    font-size: 1.5rem;
  }

  .submit-btn {
    height: 46px;
    font-size: 1rem;
  }
}
</style>
