<template>
  <div id="app">
    <h1>Vue 3 Remote Application</h1>
    <p>This application exposes components via Module Federation</p>
    
    <div class="demo-section">
      <h2>Button Component</h2>
      <Button @click="handleClick" type="primary">Click Me</Button>
      <Button @click="handleClick" type="success">Success</Button>
      <Button @click="handleClick" type="danger">Danger</Button>
    </div>

    <div class="demo-section">
      <h2>Card Component</h2>
      <Card title="Sample Card" description="This is a demo card component">
        <template #footer>
          <Button type="primary">Action</Button>
        </template>
      </Card>
    </div>

    <div class="demo-section">
      <h2>Counter Component</h2>
      <Counter :initial-count="10" />
    </div>
  </div>
</template>

<script>
import Button from './components/Button.vue';
import Card from './components/Card.vue';
import Counter from './components/Counter.vue';

export default {
  name: 'App',
  components: {
    Button,
    Card,
    Counter,
  },
  methods: {
    handleClick() {
      alert('Button clicked!');
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

#app {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #42b983;
  margin-bottom: 10px;
}

h2 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 20px;
}

.demo-section {
  background: white;
  padding: 20px;
  margin: 20px 0;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.demo-section button {
  margin-right: 10px;
}
</style>
