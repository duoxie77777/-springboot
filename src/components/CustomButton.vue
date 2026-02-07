<template>
  <button 
    :class="[
      'custom-btn',
      `custom-btn--${type}`,
      `custom-btn--${size}`,
      { 'custom-btn--plain': plain }
    ]"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: 'default'
  },
  plain: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<style scoped>
.custom-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
  text-decoration: none;
  outline: none;
}

.custom-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.custom-btn:hover::before {
  left: 100%;
}

/* Primary Button */
.custom-btn--primary {
  background: linear-gradient(135deg, #1B4332 0%, #2D5A3D 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(27, 67, 50, 0.25);
}

.custom-btn--primary:hover {
  background: linear-gradient(135deg, #EF7C52 0%, #E85A4F 100%);
  box-shadow: 0 6px 20px rgba(239, 124, 82, 0.3);
}

.custom-btn--primary:active {
  background: linear-gradient(135deg, #D4663A 0%, #C7463A 100%);
  transform: scale(0.98);
}

/* Plain Button */
.custom-btn--plain {
  background: rgba(255, 255, 255, 0.95) !important;
  color: #1B4332 !important;
  border: 2px solid #1B4332;
  backdrop-filter: blur(15px);
}

.custom-btn--plain:hover {
  background: #1B4332 !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(27, 67, 50, 0.25);
}

/* Size Variants */
.custom-btn--small {
  padding: 8px 16px;
  font-size: 0.85rem;
  border-radius: 8px;
}

.custom-btn--large {
  padding: 16px 32px;
  font-size: 1.1rem;
  border-radius: 16px;
}

/* Secondary Button */
.custom-btn--secondary {
  background: linear-gradient(135deg, #D4A373 0%, #E9C46A 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(212, 163, 115, 0.25);
}

.custom-btn--secondary:hover {
  background: linear-gradient(135deg, #C19A5B 0%, #D4A853 100%);
  box-shadow: 0 6px 20px rgba(212, 163, 115, 0.35);
}

/* Success Button */
.custom-btn--success {
  background: linear-gradient(135deg, #52B788 0%, #40916C 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(82, 183, 136, 0.25);
}

.custom-btn--success:hover {
  background: linear-gradient(135deg, #2D6A4F 0%, #1B4332 100%);
  box-shadow: 0 6px 20px rgba(82, 183, 136, 0.35);
}

/* Disabled State */
.custom-btn:disabled {
  background: #E5E7EB !important;
  color: #9CA3AF !important;
  cursor: not-allowed;
  box-shadow: none;
  border-color: #E5E7EB;
}

.custom-btn:disabled::before {
  display: none;
}
</style>