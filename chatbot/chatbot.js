(() => {
  const chatIcon = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/></svg>`;
  const states = new Map();
  let root = null;
  let activeConfig = null;
  let timers = new Map();
  let dragged = false;

  const escapeHtml = (value) => window.QrewUI ? QrewUI.escapeHtml(String(value)) : String(value);

  function getState(configId) {
    if (!states.has(configId)) {
      states.set(configId, { open: false, messages: [] });
    }
    return states.get(configId);
  }

  function render() {
    if (!root || !activeConfig) return;
    const state = getState(activeConfig.id);
    root.className = `qrew-chatbot${state.open ? ' is-open' : ''}`;

    const messages = state.messages.length
      ? state.messages.map(message => `<div class="qrew-chatbot-message ${message.role}">${escapeHtml(message.text)}</div>`).join('')
      : `<div class="qrew-chatbot-welcome"><div class="qrew-chatbot-message assistant">${escapeHtml(activeConfig.welcome)}</div></div>`;

    const prompts = activeConfig.prompts.map(prompt =>
      `<button type="button" class="qrew-chatbot-prompt" data-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>`
    ).join('');

    root.innerHTML = `
      <button type="button" class="qrew-chatbot-button" aria-label="Open ${escapeHtml(activeConfig.name)}" aria-expanded="${state.open}">${chatIcon}</button>
      <section class="qrew-chatbot-window" role="dialog" aria-label="${escapeHtml(activeConfig.name)}" aria-modal="false">
        <header class="qrew-chatbot-header">
          <div class="qrew-chatbot-avatar">${chatIcon}</div>
          <div class="qrew-chatbot-heading">
            <span class="qrew-chatbot-name">${escapeHtml(activeConfig.name)}</span>
            <span class="qrew-chatbot-status"><span class="qrew-chatbot-status-dot"></span>Online</span>
          </div>
          <div class="qrew-chatbot-header-actions">
            <button type="button" class="qrew-chatbot-icon-btn" data-chat-action="close" aria-label="Close chat" title="Close">${QrewUI.getIcon('close')}</button>
          </div>
        </header>
        <div class="qrew-chatbot-messages" aria-live="polite">
          ${messages}
          ${state.messages.length === 0 ? `<div class="qrew-chatbot-prompts">${prompts}</div>` : ''}
          <div class="qrew-chatbot-typing-slot">${state.typing ? '<div class="qrew-chatbot-typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>' : ''}</div>
        </div>
        <footer class="qrew-chatbot-footer">
          <button type="button" class="qrew-chatbot-clear" data-chat-action="clear">Clear conversation</button>
          <form class="qrew-chatbot-form">
            <input class="qrew-chatbot-input" type="text" maxlength="500" autocomplete="off" aria-label="Message ${escapeHtml(activeConfig.name)}" placeholder="Ask a question">
            <button type="submit" class="qrew-chatbot-send" aria-label="Send message">${QrewUI.getIcon('arrowRight')}</button>
          </form>
        </footer>
      </section>
    `;

    const button = root.querySelector('.qrew-chatbot-button');
    button.addEventListener('click', () => {
      if (dragged) {
        dragged = false;
        return;
      }
      const launcherRect = button.getBoundingClientRect();
      state.open = true;
      render();
      positionWindow(launcherRect);
      root.querySelector('.qrew-chatbot-input')?.focus();
    });
    button.title = 'Drag to move or click to open';
    button.addEventListener('pointerdown', startDragging);
    button.addEventListener('keydown', event => {
      if (!event.altKey || !event.key.startsWith('Arrow')) return;
      event.preventDefault();
      const rect = button.getBoundingClientRect();
      const step = event.shiftKey ? 40 : 16;
      const left = rect.left + (event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0);
      const top = rect.top + (event.key === 'ArrowDown' ? step : event.key === 'ArrowUp' ? -step : 0);
      moveLauncher(left, top);
    });

    root.querySelectorAll('[data-prompt]').forEach(element => {
      element.addEventListener('click', () => sendMessage(element.dataset.prompt));
    });

    root.querySelector('[data-chat-action="close"]')?.addEventListener('click', () => {
      state.open = false;
      render();
    });
    root.querySelector('[data-chat-action="clear"]')?.addEventListener('click', () => {
      if (timers.has(activeConfig.id)) {
        clearTimeout(timers.get(activeConfig.id));
        timers.delete(activeConfig.id);
      }
      state.messages = [];
      state.typing = false;
      render();
    });

    root.querySelector('.qrew-chatbot-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const input = root.querySelector('.qrew-chatbot-input');
      if (!input) return;
      const text = input.value.trim();
      if (text) sendMessage(text);
    });

    const messagesEl = root.querySelector('.qrew-chatbot-messages');
    if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function moveLauncher(left, top) {
    const button = root && root.querySelector('.qrew-chatbot-button');
    const margin = 12;
    const width = button && button.offsetWidth || 56;
    const height = button && button.offsetHeight || 56;
    const maxLeft = Math.max(margin, window.innerWidth - width - margin);
    const maxTop = Math.max(margin, window.innerHeight - height - margin);
    root.style.left = `${Math.max(margin, Math.min(left, maxLeft))}px`;
    root.style.top = `${Math.max(margin, Math.min(top, maxTop))}px`;
    root.style.right = 'auto';
    root.style.bottom = 'auto';
  }

  function getLauncherRect() {
    const button = root && root.querySelector('.qrew-chatbot-button');
    const rect = button && button.getBoundingClientRect();
    if (rect && rect.width) return rect;
    const mobile = window.matchMedia('(max-width: 640px)').matches;
    const margin = mobile ? 12 : 24;
    const width = 56;
    const height = 56;
    const left = root && root.style.left
      ? parseFloat(root.style.left)
      : window.innerWidth - width - margin;
    const top = root && root.style.top
      ? parseFloat(root.style.top)
      : window.innerHeight - height - margin;
    return { left, top, right: left + width, bottom: top + height };
  }

  function positionWindow(anchor) {
    const panel = root && root.querySelector('.qrew-chatbot-window');
    if (!panel) return;
    if (window.matchMedia('(max-width: 640px)').matches) {
      panel.style.left = '';
      panel.style.top = '';
      panel.style.right = '';
      panel.style.bottom = '';
      return;
    }

    anchor = anchor || getLauncherRect();
    const size = panel.getBoundingClientRect();
    const margin = 12;
    const left = anchor.left + size.width <= window.innerWidth - margin
      ? anchor.left
      : anchor.right - size.width;
    const top = anchor.top + size.height <= window.innerHeight - margin
      ? anchor.top
      : anchor.bottom - size.height;
    panel.style.position = 'fixed';
    panel.style.left = `${Math.max(margin, Math.min(left, window.innerWidth - size.width - margin))}px`;
    panel.style.top = `${Math.max(margin, Math.min(top, window.innerHeight - size.height - margin))}px`;
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  }

  function startDragging(event) {
    if (event.button !== 0 || getState(activeConfig.id).open) return;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    let moved = false;
    button.setPointerCapture(event.pointerId);

    const onMove = moveEvent => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      if (!moved && Math.hypot(deltaX, deltaY) < 5) return;
      moved = true;
      dragged = true;
      moveLauncher(rect.left + deltaX, rect.top + deltaY);
    };
    const onEnd = () => {
      button.removeEventListener('pointermove', onMove);
      button.removeEventListener('pointerup', onEnd);
      button.removeEventListener('pointercancel', onEnd);
    };
    button.addEventListener('pointermove', onMove);
    button.addEventListener('pointerup', onEnd);
    button.addEventListener('pointercancel', onEnd);
  }

  function sendMessage(text) {
    const state = getState(activeConfig.id);
    state.messages.push({ role: 'user', text });
    state.typing = true;
    render();

    const configId = activeConfig.id;
    if (timers.has(configId)) clearTimeout(timers.get(configId));
    const timer = setTimeout(() => {
      const current = getState(configId);
      current.typing = false;
      current.messages.push({
        role: 'assistant',
        text: QrewChatbotMock.respond(configId, text)
      });
      timers.delete(configId);
      if (activeConfig && activeConfig.id === configId) render();
    }, 650);
    timers.set(configId, timer);
  }

  function ensureRoot() {
    if (!root) {
      root = document.createElement('div');
      root.id = 'qrew-chatbot';
      root.setAttribute('aria-live', 'polite');
      document.body.appendChild(root);
    }
  }

  window.QrewChatbot = {
    sync(route) {
      ensureRoot();
      const config = window.QrewChatbotConfig.resolve(route);
      if (!config || route.view === 'profile') {
        root.hidden = true;
        return;
      }
      root.hidden = false;
      activeConfig = config;
      render();
    }
  };

  window.addEventListener('resize', () => {
    if (!root || root.hidden) return;
    if (root.style.left || root.style.top) {
      const rect = getLauncherRect();
      moveLauncher(rect.left, rect.top);
    }
    if (getState(activeConfig.id).open) positionWindow();
  });
})();
