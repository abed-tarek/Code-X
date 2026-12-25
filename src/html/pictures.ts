const draw = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">${shapes}</svg>`)}`;

/** The pictures in the pretend project folder of the HTML lessons. */
export const pictures: Record<string, string> = {
  'images/nile.jpg': draw(
    '<path fill="#ffd9a0" d="M0 0h320v200H0z"/><circle cx="236" cy="66" r="28" fill="#ff7d5c"/><path fill="#e0a75c" d="m18 118 56-62 56 62zm84 0 38-42 38 42z"/><path fill="#c98d45" d="m74 56 56 62H92zm66 20 38 42h-26z"/><path fill="#1f8a9c" d="M0 118h320v82H0z"/><path fill="#fff" d="m214 154 4-86 46 86z"/><path fill="#07313d" d="M196 158h84l-14 16h-58z"/><path stroke="#7fd3dc" stroke-width="4" stroke-linecap="round" d="M30 146h50m-20 30h70m140 12h34"/>',
  ),
  'images/cat.jpg': draw(
    '<path fill="#bfe9e2" d="M0 0h320v200H0z"/><path fill="#8fd0c6" d="M0 160h320v40H0z"/><path fill="#ff9d4d" d="M104 178q-4-60 40-66l-2-54 26 20h24l26-20-2 54q44 6 40 66z"/><path fill="#ffe3c2" d="M150 178q0-34 30-34t30 34z"/><g fill="#07313d"><circle cx="164" cy="100" r="6"/><circle cx="196" cy="100" r="6"/><path d="m174 112h12l-6 7z"/></g><path stroke="#07313d" stroke-width="3" stroke-linecap="round" d="m150 114-22-4m22 12-22 4m82-12 22-4m-22 12 22 4"/>',
  ),
  'images/koshari.jpg': draw(
    '<path fill="#ffe7b8" d="M0 0h320v200H0z"/><ellipse cx="160" cy="96" rx="96" ry="34" fill="#8a5a2b"/><path fill="#c4382c" d="M88 92q72-54 144 0-72 32-144 0z"/><g fill="#6b3a14"><circle cx="130" cy="84" r="6"/><circle cx="160" cy="74" r="6"/><circle cx="192" cy="86" r="6"/><circle cx="150" cy="96" r="6"/></g><g fill="#ffd04d"><circle cx="112" cy="90" r="7"/><circle cx="176" cy="98" r="7"/><circle cx="212" cy="90" r="7"/></g><path fill="#1f8a9c" d="M60 96h200q-8 76-70 82h-60q-62-6-70-82z"/>',
  ),
  'images/bag.jpg': draw(
    '<path fill="#ffd9cc" d="M0 0h320v200H0z"/><path fill="none" stroke="#8a3a22" stroke-width="9" d="M126 84q0-52 34-52t34 52"/><path fill="#ff7d5c" d="M92 78h136l14 96H78z"/><path fill="#8a3a22" d="M92 78h136l3 22H89z"/><circle cx="160" cy="112" r="9" fill="#ffd04d"/>',
  ),
  'images/lamp.jpg': draw(
    '<path fill="#d5ece9" d="M0 0h320v200H0z"/><path fill="#ffd04d" d="M126 34h68l28 66H98z"/><path fill="#17505e" d="M155 100h10v62h-10zm-29 62h68v12h-68z"/><path fill="#fff3c4" opacity=".7" d="M98 100h124l34 74H64z"/>',
  ),
  'images/cup.jpg': draw(
    '<path fill="#ffe7b8" d="M0 0h320v200H0z"/><path fill="none" stroke="#178073" stroke-width="12" d="M206 84h16q22 0 22 24t-30 26h-14"/><path fill="#4cd9c5" d="M104 68h106v66q0 34-34 34h-38q-34 0-34-34z"/><path fill="#6b3a14" d="M104 68h106v14H104z"/><path fill="none" stroke="#c98d45" stroke-width="5" stroke-linecap="round" d="M136 52q-10-12 0-24m24 24q-10-12 0-24m24 24q-10-12 0-24"/>',
  ),
  'images/me.jpg': draw(
    '<path fill="#4cd9c5" d="M0 0h320v200H0z"/><path fill="#ff7d5c" d="M86 200q4-62 74-62t74 62z"/><path fill="#d99a6c" d="M144 118h32v32q-16 14-32 0z"/><circle cx="160" cy="88" r="42" fill="#e8ae80"/><path fill="#2b1c10" d="M116 92q-6-56 44-56t44 56q-12-30-44-30t-44 30z"/><g fill="#07313d"><circle cx="146" cy="92" r="4"/><circle cx="174" cy="92" r="4"/></g><path fill="none" stroke="#07313d" stroke-width="4" stroke-linecap="round" d="M146 108q14 12 28 0"/>',
  ),
};
