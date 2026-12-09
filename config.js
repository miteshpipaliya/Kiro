'use strict';
window.KIRO_NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
window.KIRO_API_BASE = window.KIRO_NATIVE ? 'https://mitdev-weld.vercel.app' : '';
