<script setup>
// 云南旅游攻略系统主应用
</script>

<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #F8F9FA;
}

#app {
  min-height: 100vh;
}

/* Element Plus 全局样式调整 */
.el-button--primary {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%);
  border: none;
  border-radius: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 15px rgba(27, 67, 50, 0.25);
  transition: all 0.2s ease;
}

.el-button--primary:hover,
.el-button--primary:focus {
  background: linear-gradient(135deg, #EF7C52 0%, #E85A4F 100%);
  box-shadow: 0 6px 20px rgba(239, 124, 82, 0.3);
  transform: none;
}

.el-button--primary:active {
  background: linear-gradient(135deg, #D4663A 0%, #C7463A 100%);
  box-shadow: 0 2px 8px rgba(27, 67, 50, 0.4);
  transform: scale(0.98);
}

.el-button {
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.3px;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  min-height: 44px;
}

.el-button:hover,
.el-button:focus {
  transform: none;
}

.el-button--small {
  padding: 12px 24px;
  font-size: 0.95rem;
  border-radius: 10px;
  min-height: 40px;
}

.el-button.is-plain {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(15px);
  border: 2px solid #1B4332;
  color: #1B4332;
  font-weight: 600;
}

.el-button.is-plain:hover,
.el-button.is-plain:focus {
  background: #1B4332;
  color: white;
  border-color: #1B4332;
  box-shadow: 0 4px 15px rgba(27, 67, 50, 0.25);
}

.el-button.is-plain:active {
  background: #0F2A1A;
  transform: scale(0.98);
}

.el-tag {
  border-radius: 8px;
  font-weight: 500;
  letter-spacing: 0.3px;
  transition: all 0.2s ease;
  cursor: pointer;
  border: 2px solid transparent;
  padding: 6px 14px;
}

.el-tag:hover,
.el-tag:focus {
  transform: none;
  box-shadow: 0 3px 12px rgba(0,0,0,0.15);
}

.el-tag--primary {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%);
  border-color: #1B4332;
  color: white;
}

.el-tag.is-dark {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%);
  border-color: #1B4332;
  color: white;
  box-shadow: 0 3px 10px rgba(27, 67, 50, 0.2);
}

.el-tag--info {
  background: rgba(248, 249, 250, 0.9);
  border: 2px solid #E5E7EB;
  color: #6B7280;
}

.el-tag--info:hover {
  background: #F3F4F6;
  border-color: #D1D5DB;
  color: #374151;
}

.el-rate__icon {
  color: #EF7C52;
}

.el-input__wrapper {
  border-radius: 8px;
  transition: all 0.3s ease;
}

.el-input__wrapper:hover {
  box-shadow: 0 0 0 1px #D4A373;
}

.el-input__wrapper.is-focus {
  box-shadow: 0 0 0 2px rgba(27, 67, 50, 0.2);
}

/* 特殊按钮样式类 */
.btn-gradient-primary {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%) !important;
  border: none !important;
  color: white !important;
  font-weight: 600 !important;
  letter-spacing: 0.5px !important;
  box-shadow: 0 4px 15px rgba(27, 67, 50, 0.25) !important;
  position: relative;
  overflow: hidden;
}

.btn-gradient-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.btn-gradient-primary:hover::before {
  left: 100%;
}

.btn-gradient-primary:hover {
  background: linear-gradient(135deg, #EF7C52 0%, #E85A4F 100%) !important;
  box-shadow: 0 6px 20px rgba(239, 124, 82, 0.3) !important;
}

.btn-gradient-primary:active {
  background: linear-gradient(135deg, #D4663A 0%, #C7463A 100%) !important;
  transform: scale(0.98) !important;
}

.btn-modern {
  border-radius: 12px !important;
  font-weight: 600 !important;
  letter-spacing: 0.3px !important;
  transition: all 0.2s ease !important;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
}

.btn-modern:hover {
  box-shadow: 0 4px 15px rgba(0,0,0,0.15) !important;
  transform: none !important;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #D4A373;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #1B4332;
}

/* 响应式断点 */
@media (max-width: 768px) {
  body {
    font-size: 14px;
  }
}
</style>
