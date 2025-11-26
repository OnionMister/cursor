<template>
  <div class="counter">
    <div class="counter-display">
      <h3>Count: {{ count }}</h3>
    </div>
    <div class="counter-controls">
      <button @click="decrement" class="btn btn-minus">-</button>
      <button @click="reset" class="btn btn-reset">Reset</button>
      <button @click="increment" class="btn btn-plus">+</button>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'Counter',
  props: {
    initialCount: {
      type: Number,
      default: 0,
    },
  },
  setup(props) {
    const count = ref(props.initialCount);

    const increment = () => {
      count.value++;
    };

    const decrement = () => {
      count.value--;
    };

    const reset = () => {
      count.value = props.initialCount;
    };

    return {
      count,
      increment,
      decrement,
      reset,
    };
  },
};
</script>

<style scoped>
.counter {
  display: inline-block;
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.counter-display {
  text-align: center;
  margin-bottom: 20px;
}

.counter-display h3 {
  font-size: 32px;
  color: #2c3e50;
  margin: 0;
}

.counter-controls {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 10px 20px;
  font-size: 18px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: bold;
  min-width: 60px;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn:active {
  transform: translateY(0);
}

.btn-plus {
  background-color: #67c23a;
  color: white;
}

.btn-minus {
  background-color: #f56c6c;
  color: white;
}

.btn-reset {
  background-color: #909399;
  color: white;
}
</style>
