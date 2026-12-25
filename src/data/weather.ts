import type { Reply } from '../live/page';
import type { LiveExercise } from './types';

// The weather app is built in the JavaScript stage and moved to TypeScript in the next one.

/** Answers in the shape of the real service, open-meteo.com. */
const cities = [
  { names: ['cairo', 'القاهرة'], name: 'Cairo', country: 'Egypt', latitude: 30.06, longitude: 31.25, temperature: 31.4, wind: 14.2 },
  { names: ['alexandria', 'الإسكندرية'], name: 'Alexandria', country: 'Egypt', latitude: 31.2, longitude: 29.92, temperature: 26.8, wind: 21.5 },
  { names: ['london', 'لندن'], name: 'London', country: 'United Kingdom', latitude: 51.51, longitude: -0.13, temperature: 9.3, wind: 17.9 },
];

export const server: Reply[] = [
  ...cities.flatMap(({ names, name, country, latitude, longitude }) =>
    names.map((text): Reply => ({ url: 'https://geocoding-api.open-meteo.com/v1/search', has: `name=${text}`, body: { results: [{ id: 1, name, country, latitude, longitude }] } })),
  ),
  // The real service leaves "results" out when it finds nothing.
  { url: 'https://geocoding-api.open-meteo.com/v1/search', body: { generationtime_ms: 0.4 } },
  ...cities.map(({ latitude, longitude, temperature, wind }): Reply => ({
    url: 'https://api.open-meteo.com/v1/forecast',
    has: `latitude=${latitude}`,
    body: { latitude, longitude, current_units: { temperature_2m: '°C', wind_speed_10m: 'km/h' }, current: { time: '2026-06-01T12:00', temperature_2m: temperature, wind_speed_10m: wind } },
  })),
  { url: 'https://api.open-meteo.com/v1/forecast', status: 400, body: { error: true, reason: 'Parameter latitude and longitude must have the same number of elements' } },
];

export const html: LiveExercise['html'] = {
  en: '<form>\n  <label>City <input name="city" required></label>\n  <button>Show</button>\n</form>\n\n<p class="waiting" hidden>Looking at the sky…</p>\n<p class="unknown" hidden>We don’t know this city.</p>\n<p class="problem" hidden>The weather service doesn’t answer. Try again later.</p>\n\n<section class="weather" hidden>\n  <h1 class="city"></h1>\n  <p class="large"><span class="temperature"></span>°</p>\n  <p>Wind: <span class="wind"></span> km/h</p>\n</section>\n\n<footer>Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a></footer>',
  ar: '<form>\n  <label>المدينة <input name="city" required></label>\n  <button>اعرض</button>\n</form>\n\n<p class="waiting" hidden>ننظر إلى السماء…</p>\n<p class="unknown" hidden>لا نعرف هذه المدينة.</p>\n<p class="problem" hidden>خدمة الطقس لا تجيب. حاول لاحقًا.</p>\n\n<section class="weather" hidden>\n  <h1 class="city"></h1>\n  <p class="large"><span class="temperature"></span>°</p>\n  <p>الرياح: <span class="wind"></span> كم/س</p>\n</section>\n\n<footer>بيانات الطقس من <a href="https://open-meteo.com/">Open-Meteo.com</a></footer>',
};

export const css =
  'body{max-width:420px;margin:0 auto;padding:20px}.weather{margin-block:16px;padding:20px 24px;border-radius:20px;background:#0f6b7a;color:#fff}.weather h1,.weather p{margin:0}.large{font-size:3.5rem;font-weight:700;line-height:1.3}footer{margin-top:24px;font-size:.9rem}';

export const checks: LiveExercise['checks'] = [
  { label: { en: 'Cairo has 31 degrees and 14 km/h of wind', ar: 'في القاهرة 31 درجة ورياح 14 كم/س' }, test: async ({ type, send, one, text, until, reloaded }) => {
    type('form input', 'Cairo');
    send('form');
    return !reloaded() && until(() => !one('.weather')!.hidden && text('.city').includes('Cairo') && text('.temperature').startsWith('31') && text('.wind').startsWith('14'), 3000);
  } },
  { label: { en: 'London, searched after it, replaces everything', ar: 'لندن بعدها تستبدل كل شيء' }, test: async ({ type, send, one, text, until }) => {
    type('form input', 'Cairo');
    send('form');
    await until(() => text('.city').includes('Cairo'), 3000);
    type('form input', 'london');
    send('form');
    return until(() => !one('.weather')!.hidden && text('.city') === 'London' && text('.temperature').startsWith('9') && /^1[78]/.test(text('.wind')), 3000);
  } },
  { label: { en: '`.waiting` is visible while the page asks, and gone afterwards', ar: 'تظهر `.waiting` أثناء السؤال وتختفي بعده' }, test: async ({ type, send, one, wait, until }) => {
    type('form input', 'Cairo');
    send('form');
    await wait(150);
    const during = !one('.waiting')!.hidden;
    return during && until(() => one('.waiting')!.hidden && !one('.weather')!.hidden, 3000);
  } },
  { label: { en: 'An unknown city shows only `.unknown`, and the next search works', ar: 'المدينة المجهولة تُظهر `.unknown` وحدها، ويعمل البحث التالي' }, test: async ({ type, send, one, until }) => {
    type('form input', 'Atlantis');
    send('form');
    const seen = await until(() => !one('.unknown')!.hidden && one('.weather')!.hidden && one('.waiting')!.hidden && one('.problem')!.hidden, 2500);
    type('form input', 'Cairo');
    send('form');
    return seen && until(() => one('.unknown')!.hidden && !one('.weather')!.hidden, 3000);
  } },
  { label: { en: 'An error of the server shows only `.problem`', ar: 'خطأ الخادم يُظهر `.problem` وحدها' }, trouble: 'error', test: async ({ type, send, one, until }) => {
    type('form input', 'Cairo');
    send('form');
    return until(() => !one('.problem')!.hidden && one('.waiting')!.hidden && one('.unknown')!.hidden && one('.weather')!.hidden, 3000);
  } },
  { label: { en: 'So does a server that can’t be reached', ar: 'وكذلك الخادم الذي لا يمكن الوصول إليه' }, trouble: 'offline', test: async ({ type, send, one, until }) => {
    type('form input', 'Cairo');
    send('form');
    return until(() => !one('.problem')!.hidden && one('.waiting')!.hidden && one('.unknown')!.hidden && one('.weather')!.hidden, 3000);
  } },
  { label: { en: 'After a reload, the last city that was found is back', ar: 'بعد إعادة التحميل تعود آخر مدينة وُجدت' }, test: async ({ type, send, one, text, until, wait, stored }) => {
    type('form input', 'Alexandria');
    send('form');
    await until(() => text('.city') === 'Alexandria', 3000);
    type('form input', 'Atlantis');
    send('form');
    await until(() => !one('.unknown')!.hidden, 2500);
    await wait(50);
    return /alexandria/i.test(stored().city);
  }, again: async ({ one, text, until }) => until(() => !one('.weather')!.hidden && text('.city') === 'Alexandria', 3000) },
];
