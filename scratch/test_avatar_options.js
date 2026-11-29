const { spawn } = require('child_process');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1200,800',
    'http://localhost:3000/#profile?tab=profile'
  ]);

  let versionData = null;
  for (let i = 0; i < 25; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      versionData = await res.json();
      break;
    } catch (e) {
      await sleep(250);
    }
  }

  const listRes = await fetch(`http://127.0.0.1:${PORT}/json/list`);
  const pages = await listRes.json();
  const page = pages.find(p => p.type === 'page');

  const ws = new globalThis.WebSocket(page.webSocketDebuggerUrl);
  let id = 1;
  const callbacks = new Map();

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && callbacks.has(msg.id)) {
      callbacks.get(msg.id)(msg.result);
      callbacks.delete(msg.id);
    }
  };

  await new Promise(r => ws.onopen = r);

  function send(method, params = {}) {
    return new Promise(resolve => {
      const curId = id++;
      callbacks.set(curId, resolve);
      ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return res && res.result ? res.result.value : null;
  }

  async function capture(filename) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    if (res && res.data) {
      fs.writeFileSync('C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/' + filename, Buffer.from(res.data, 'base64'));
      console.log('Saved screenshot:', filename);
    }
  }

  await sleep(1500);

  // Test Option A: Vertical Stack of two horizontal micro-pills
  await evaluate(`(() => {
    const overlay = document.querySelector('.avatar-hover-overlay');
    if (!overlay) return;
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    overlay.style.backgroundColor = 'rgba(15, 23, 42, 0.72)';
    overlay.style.padding = '6px';
    overlay.innerHTML = \`
      <div style="display:flex;flex-direction:column;gap:5px;width:100%;height:100%;justify-content:center;">
        <button type="button" id="test-view-btn" style="display:flex;align-items:center;justify-content:center;gap:5px;width:100%;height:25px;border-radius:4px;background:rgba(255,255,255,0.22);border:1px solid rgba(255,255,255,0.4);color:#fff;font-size:11px;font-weight:600;cursor:pointer;padding:0;">
          \${QrewUI.getIcon('eye', 13)}
          <span>View</span>
        </button>
        <button type="button" id="test-edit-btn" style="display:flex;align-items:center;justify-content:center;gap:5px;width:100%;height:25px;border-radius:4px;background:var(--panel-accent);border:1px solid var(--panel-accent);color:#fff;font-size:11px;font-weight:600;cursor:pointer;padding:0;">
          \${QrewUI.getIcon('edit', 13)}
          <span>Edit</span>
        </button>
      </div>
    \`;
  })()`);
  await sleep(400);
  await capture('avatar_option_A_vertical_pills.png');

  // Test Option B: Two circular icon buttons side-by-side with caption
  await evaluate(`(() => {
    const overlay = document.querySelector('.avatar-hover-overlay');
    if (!overlay) return;
    overlay.innerHTML = \`
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:100%;height:100%;">
        <div style="display:flex;gap:6px;align-items:center;justify-content:center;">
          <button type="button" style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.35);color:#fff;cursor:pointer;padding:0;">
            \${QrewUI.getIcon('eye', 14)}
          </button>
          <button type="button" style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--panel-accent);border:1px solid var(--panel-accent);color:#fff;cursor:pointer;padding:0;">
            \${QrewUI.getIcon('edit', 13)}
          </button>
        </div>
        <span style="font-size:9.5px;font-weight:600;color:rgba(255,255,255,0.9);letter-spacing:0.2px;">Edit / View</span>
      </div>
    \`;
  })()`);
  await sleep(400);
  await capture('avatar_option_B_circles_with_label.png');

  // Test Option C: Two clean circular icon buttons centered (Minimalist SaaS standard)
  await evaluate(`(() => {
    const overlay = document.querySelector('.avatar-hover-overlay');
    if (!overlay) return;
    overlay.innerHTML = \`
      <div style="display:flex;gap:8px;align-items:center;justify-content:center;width:100%;height:100%;">
        <button type="button" title="View Avatar" style="width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.4);color:#fff;cursor:pointer;padding:0;box-shadow:0 2px 5px rgba(0,0,0,0.2);">
          \${QrewUI.getIcon('eye', 15)}
        </button>
        <button type="button" title="Edit Avatar" style="width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--panel-accent);border:1px solid var(--panel-accent);color:#fff;cursor:pointer;padding:0;box-shadow:0 2px 5px rgba(0,0,0,0.2);">
          \${QrewUI.getIcon('edit', 14)}
        </button>
      </div>
    \`;
  })()`);
  await sleep(400);
  await capture('avatar_option_C_clean_circles.png');

  ws.close();
  chrome.kill();
  console.log('Test options captured successfully!');
}

run().catch(console.error);
