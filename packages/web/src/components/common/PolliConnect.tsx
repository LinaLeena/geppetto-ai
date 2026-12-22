import { createElement, useEffect, useRef } from 'react';
import { configManager } from '../../lib/config/manager';

const POLLI_BASE_URL = 'https://gen.pollinations.ai/v1';
const POLLI_DEFAULT_MODEL = 'openai/gpt-6.2-astra';
const APP_KEY = 'pk_44jK09eOgyBwJhtD';

/**
 * Pollinations Pay connect button.
 * The <polli-connect> web component (script loaded in index.html) runs the
 * OAuth flow and exposes the user's scoped key as .apiKey. We feed it into
 * the app's built-in "custom" OpenAI-compatible provider pointed at
 * gen.pollinations.ai, so generation is paid from the user's own balance
 * (with developer earnings to the Geppetto AI app key).
 */
export function PolliConnect() {
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = containerRef.current?.querySelector('polli-connect') as any;
    if (!el) return;
    const onChange = () => {
      const key: string | null = el.apiKey ?? null;
      if (key) {
        configManager.updateConfig({
          engine: 'custom',
          engine_mode: 'auto',
          base_url: POLLI_BASE_URL,
          model: POLLI_DEFAULT_MODEL,
        });
        configManager.setApiKey('custom', key);
      } else {
        configManager.clearApiKey('custom');
      }
    };
    el.addEventListener('change', onChange);
    return () => el.removeEventListener('change', onChange);
  }, []);

  return createElement(
    'span',
    { ref: containerRef, style: { display: 'inline-flex' } },
    createElement('polli-connect', {
      'app-key': APP_KEY,
      budget: '10',
      expiry: '7',
      label: 'Connect Pollinations',
    })
  );
}
