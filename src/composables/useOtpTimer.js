// src/composables/useOtpTimer.js
import { ref, computed } from "vue";

export function useOtpTimer(totalSeconds = 125) {
  const total = ref(totalSeconds);
  const remaining = ref(totalSeconds);
  const running = ref(false);
  let h;

  const start = () => {
    if (running.value) return;
    running.value = true;
    h = window.setInterval(() => {
      if (remaining.value > 0) remaining.value -= 1;
      else stop();
    }, 1000);
  };

  const stop = () => {
    running.value = false;
    if (h) window.clearInterval(h);
    h = undefined;
  };

  const reset = (seconds = total.value) => {
    stop();
    total.value = seconds;
    remaining.value = seconds;
  };

  const formatted = computed(() => {
    const m = String(Math.floor(remaining.value / 60)).padStart(2, "0");
    const s = String(remaining.value % 60).padStart(2, "0");
    return `${m}:${s}`;
  });

  const percentElapsed = computed(() => {
    const used = total.value - remaining.value;
    return Math.min(100, Math.round((used / total.value) * 100));
  });

  return {
    total,
    remaining,
    running,
    start,
    stop,
    reset,
    formatted,
    percentElapsed,
  };
}
