<template>
  <div class="card">
    <div class="card-header" v-if="title">
      <h3>{{ title }}</h3>
    </div>
    <div class="card-body">
      <p v-if="description">{{ description }}</p>
      <slot></slot>
    </div>
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Card',
  props: {
    title: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
  },
};
</script>

<style scoped>
.card {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fff;
  overflow: hidden;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  max-width: 500px;
}

.card-header {
  padding: 18px 20px;
  border-bottom: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}

.card-body {
  padding: 20px;
}

.card-body p {
  margin-bottom: 10px;
  color: #606266;
  line-height: 1.6;
}

.card-footer {
  padding: 18px 20px;
  border-top: 1px solid #e4e7ed;
  background-color: #fafafa;
}
</style>
