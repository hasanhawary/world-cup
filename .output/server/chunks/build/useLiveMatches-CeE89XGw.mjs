import { u as useWorldCupStore } from './worldCupService-5rZ6xJN7.mjs';
import { s as setInterval } from './interval-B-eoyYIk.mjs';
import { watch, computed } from 'vue';

function useLiveMatches() {
  const store = useWorldCupStore();
  let timer = null;
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function start() {
    stop();
    const interval = store.liveMatches.length || store.todayMatches.length ? 6e4 : 0;
    if (!interval) return;
    timer = setInterval();
  }
  watch(() => [store.liveMatches.length, store.todayMatches.length], start);
  return { liveMatches: computed(() => store.liveMatches), refreshLiveMatches: store.refreshLiveMatches };
}

export { useLiveMatches as u };
//# sourceMappingURL=useLiveMatches-CeE89XGw.mjs.map
