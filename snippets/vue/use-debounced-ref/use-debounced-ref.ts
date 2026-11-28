// CVX-VUE-002
import { ref, watch, onScopeDispose, type Ref } from 'vue';

export function useDebouncedRef<T>(initial: T, delay = 300): { value: Ref<T>; debounced: Ref<T> } {
  const value = ref(initial) as Ref<T>;
  const debounced = ref(initial) as Ref<T>;
  let t: ReturnType<typeof setTimeout> | undefined;
  watch(value, (v) => { clearTimeout(t); t = setTimeout(() => { debounced.value = v; }, delay); });
  onScopeDispose(() => clearTimeout(t));
  return { value, debounced };
}
