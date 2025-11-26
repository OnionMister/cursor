<template>
  <div class="local-component">
    <h3>This is a local Vue 2 component</h3>
    <p>Count: {{ count }}</p>
    <button @click="increment" class="local-btn">Increment</button>
  </div>
</template>

<script>
export default {
  name: 'LocalComponent',
  data() {
    return {
      count: 0,
    };
  },
  methods: {
    increment() {
      this.count++;
    },
  },
};
</script>

<style scoped>
.local-component {
  padding: 15px;
  background: #ecf5ff;
  border-radius: 4px;
  border: 1px solid #d9ecff;
}

.local-component h3 {
  color: #409eff;
  margin-bottom: 10px;
  font-size: 16px;
}

.local-component p {
  margin: 10px 0;
  color: #606266;
}

.local-btn {
  padding: 8px 16px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.local-btn:hover {
  background-color: #66b1ff;
}
</style>
