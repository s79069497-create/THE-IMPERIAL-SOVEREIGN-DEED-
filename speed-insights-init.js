// Vercel Speed Insights Integration
// Initialize Speed Insights for the Imperial Sovereign Deed application
import { injectSpeedInsights } from './speed-insights.mjs';

// Inject Speed Insights when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    injectSpeedInsights();
  });
} else {
  injectSpeedInsights();
}
