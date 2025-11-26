import Vue from 'vue';
import * as vueRuntime from 'vue';

/**
 * Adapter to make Vue 3 components work in Vue 2
 */
function adaptVue3ToVue2(Vue3Component) {
  // Return a Vue 2 compatible component wrapper
  return {
    name: Vue3Component.name || 'RemoteComponent',
    
    // Props from Vue 3 component
    props: Vue3Component.props || {},
    
    data() {
      return {
        vue3Instance: null,
        vue3Container: null,
      };
    },
    
    mounted() {
      this.mountVue3Component();
    },
    
    beforeDestroy() {
      if (this.vue3Instance) {
        this.vue3Instance.unmount();
        this.vue3Instance = null;
      }
    },
    
    watch: {
      // Watch all props and update Vue 3 component
      $props: {
        handler() {
          if (this.vue3Instance) {
            // Update Vue 3 component props
            Object.keys(this.$props).forEach(key => {
              if (this.vue3Instance.$el && this.vue3Instance.$el.__vueParentComponent) {
                const comp = this.vue3Instance.$el.__vueParentComponent;
                if (comp.props && key in comp.props) {
                  comp.props[key] = this.$props[key];
                }
              }
            });
          }
        },
        deep: true,
      },
    },
    
    methods: {
      async mountVue3Component() {
        try {
          // Dynamically import Vue 3
          const { createApp, h } = await import('vue');
          
          // Create container
          const container = document.createElement('div');
          this.$el.appendChild(container);
          this.vue3Container = container;
          
          // Get slots content from Vue 2
          const slots = {};
          if (this.$slots.default) {
            slots.default = () => {
              // Create a placeholder for Vue 2 slot content
              const slotContainer = document.createElement('div');
              slotContainer.className = 'vue2-slot-content';
              return slotContainer;
            };
          }
          
          // Handle named slots
          Object.keys(this.$slots).forEach(slotName => {
            if (slotName !== 'default') {
              slots[slotName] = () => {
                const slotContainer = document.createElement('div');
                slotContainer.className = `vue2-slot-content slot-${slotName}`;
                return slotContainer;
              };
            }
          });
          
          // Create Vue 3 app with the component
          const app = createApp({
            render: () => {
              return h(Vue3Component, {
                ...this.$props,
                // Forward events to Vue 2 parent
                onClick: (e) => this.$emit('click', e),
                onUpdate: (value) => this.$emit('update', value),
                onChange: (value) => this.$emit('change', value),
              }, slots);
            },
          });
          
          // Mount Vue 3 app
          this.vue3Instance = app.mount(container);
          
          // Render Vue 2 slots into Vue 3 placeholders
          this.$nextTick(() => {
            if (this.$slots.default) {
              const slotPlaceholder = container.querySelector('.vue2-slot-content');
              if (slotPlaceholder && this.$slots.default[0]) {
                const slotContent = this.$slots.default[0].elm || this.$slots.default[0];
                if (slotContent) {
                  slotPlaceholder.appendChild(slotContent.cloneNode ? slotContent.cloneNode(true) : slotContent);
                }
              }
            }
            
            // Handle named slots
            Object.keys(this.$slots).forEach(slotName => {
              if (slotName !== 'default') {
                const slotPlaceholder = container.querySelector(`.slot-${slotName}`);
                if (slotPlaceholder && this.$slots[slotName][0]) {
                  const slotContent = this.$slots[slotName][0].elm || this.$slots[slotName][0];
                  if (slotContent) {
                    slotPlaceholder.appendChild(slotContent.cloneNode ? slotContent.cloneNode(true) : slotContent);
                  }
                }
              }
            });
          });
        } catch (error) {
          console.error('Failed to mount Vue 3 component:', error);
        }
      },
    },
    
    render(h) {
      // Return a container element
      return h('div', { class: 'vue3-component-wrapper' });
    },
  };
}

/**
 * Load remote component from Module Federation
 */
export async function loadRemoteComponent(remoteName, componentPath) {
  try {
    // Load the remote container
    const container = window[remoteName];
    
    if (!container) {
      throw new Error(`Remote container "${remoteName}" not found. Make sure the remote app is running.`);
    }
    
    // Initialize the container
    await container.init(__webpack_share_scopes__.default);
    
    // Get the factory for the component
    const factory = await container.get(componentPath);
    const Module = factory();
    
    // Get the default export (Vue 3 component)
    const Vue3Component = Module.default || Module;
    
    // Return adapted component for Vue 2
    return adaptVue3ToVue2(Vue3Component);
  } catch (error) {
    console.error(`Failed to load remote component ${remoteName}${componentPath}:`, error);
    
    // Return a fallback component
    return {
      name: 'RemoteComponentError',
      render(h) {
        return h('div', {
          style: {
            padding: '20px',
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '4px',
            color: '#c00',
          },
        }, [
          h('strong', 'Failed to load remote component'),
          h('p', error.message),
          h('p', { style: { fontSize: '12px', marginTop: '10px' } }, 
            'Make sure the remote application is running on the correct port.'
          ),
        ]);
      },
    };
  }
}
