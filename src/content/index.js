
import { detectModule } from './detector';

const module = detectModule();
if (!module) return;

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'EXTRACT_CURRENT') {
    import(`./extractors/${module}.js`).then(m => m.extract());
  }
});
