<template>
  <div id="app">
    <h1>Vue 2 Host Application</h1>
    <p>This application consumes Vue 3 components via Module Federation</p>

    <div class="demo-section">
      <h2>Local Vue 2 Component</h2>
      <local-component />
    </div>

    <div class="demo-section">
      <h2>Remote Vue 3 Button Component</h2>
      <remote-button 
        v-if="loaded"
        @click="handleButtonClick" 
        type="primary"
      >
        Vue 3 Button in Vue 2!
      </remote-button>
      <remote-button 
        v-if="loaded"
        @click="handleButtonClick" 
        type="success"
      >
        Success
      </remote-button>
      <remote-button 
        v-if="loaded"
        @click="handleButtonClick" 
        type="danger"
      >
        Danger
      </remote-button>
      <p v-if="!loaded">Loading remote component...</p>
    </div>

    <div class="demo-section">
      <h2>Remote Vue 3 Card Component</h2>
      <remote-card 
        v-if="loaded"
        title="Remote Card"
        description="This card component is loaded from Vue 3 remote app"
      >
        <template #footer>
          <remote-button type="primary">Action Button</remote-button>
        </template>
      </remote-card>
      <p v-if="!loaded">Loading remote component...</p>
    </div>

    <div class="demo-section">
      <h2>Remote Vue 3 Counter Component</h2>
      <remote-counter v-if="loaded" :initial-count="5" />
      <p v-if="!loaded">Loading remote component...</p>
    </div>
  </div>
</template>

<script>
import LocalComponent from './components/LocalComponent.vue';
import { loadRemoteComponent } from './utils/remoteComponentLoader';

export default {
  name: 'App',
  components: {
    LocalComponent,
  },
  data() {
    return {
      loaded: false,
    };
  },
  async mounted() {
    try {
      // Load remote components
      const RemoteButton = await loadRemoteComponent('vue3Remote', './Button');
      const RemoteCard = await loadRemoteComponent('vue3Remote', './Card');
      const RemoteCounter = await loadRemoteComponent('vue3Remote', './Counter');

      // Register components
      this.$options.components.RemoteButton = RemoteButton;
      this.$options.components.RemoteCard = RemoteCard;
      this.$options.components.RemoteCounter = RemoteCounter;

      this.loaded = true;
    } catch (error) {
      console.error('Failed to load remote components:', error);
    }
  },
  methods: {
    handleButtonClick() {
      alert('Remote Vue 3 button clicked from Vue 2!');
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
  background-color: #f0f2f5;
}

#app {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #35495e;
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
  margin-bottom: 10px;
}

.demo-section p {
  color: #666;
  font-style: italic;
}
</style>
