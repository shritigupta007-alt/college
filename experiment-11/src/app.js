/**
 * Client-side performance telemetry & lazy-load observer
 */
(function initPerformanceDemo() {
  const metricsEl = document.getElementById("perf-metrics");
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  let loadedCount = 0;

  function updateSummary() {
    if (!metricsEl) return;
    metricsEl.textContent = `Lazy images on page: ${lazyImages.length} | Images loaded so far: ${loadedCount}`;
  }

  lazyImages.forEach((img) => {
    if (img.complete && img.naturalWidth > 0) {
      loadedCount += 1;
    } else {
      img.addEventListener("load", () => {
        loadedCount += 1;
        updateSummary();
      });
    }
  });

  updateSummary();
})();
