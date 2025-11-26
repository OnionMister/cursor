<template>
  <button :class="['custom-button', `button-${type}`]" @click="handleClick">
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: 'Button',
  props: {
    type: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'success', 'danger', 'warning'].includes(value),
    },
  },
  emits: ['click'],
  methods: {
    handleClick(event) {
      this.$emit('click', event);
    },
  },
};
</script>

<style scoped>
.custom-button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.custom-button:hover {
  opacity: 0.8;
  transform: translateY(-1px);
}

.custom-button:active {
  transform: translateY(0);
}

.button-primary {
  background-color: #409eff;
  color: white;
}

.button-success {
  background-color: #67c23a;
  color: white;
}

.button-danger {
  background-color: #f56c6c;
  color: white;
}

.button-warning {
  background-color: #e6a23c;
  color: white;
}
</style>
