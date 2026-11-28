// CVX-VUE-001
import { ref, watch, onMounted, onBeforeUnmount, type Ref } from 'vue';

export function useLocalStorage<T>(key: string, initial: T): Ref<T> {
  const state = ref(initial) as Ref<T>;
  const read = () => { try { const r = localStorage.getItem(key); if (r !== null) state.value = JSON.parse(r) as T; } catch { /* ignore */ } };
  const onStorage = (e: StorageEvent) => { if (e.key === key) read(); };
  onMounted(() => { read(); window.addEventListener('storage', onStorage); });   // after mount => SSR/Nuxt safe
  onBeforeUnmount(() => window.removeEventListener('storage', onStorage));
  watch(state, (v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* quota */ } }, { deep: true });
  return state;
}
