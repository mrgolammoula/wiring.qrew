/**
 * Interface: Office Workspace — Clients Directory
 * Uses Unified Table Format (.ut-toolbar, .ut-card, .ut-table)
 */
(() => {
  const Qrew = window.Qrew;

  if (!Qrew.views.office) {
    Qrew.views.office = {};
  }

  const state = {
    searchTerm: '',
    statusFilter: 'active', // 'active' | 'archived'
    sortBy: 'date_desc',
    hiddenCols: {},
    currentOfficeId: null,
    currentTenantId: null
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  Qrew.views.office.renderClients = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const office = QrewStore.getOfficeById(state.currentOfficeId);
    const allClients = QrewStore.getOfficeClients(state.currentOfficeId) || [];

    const activePool = allClients.filter(c => {
      const s = (c.status || 'Active').toLowerCase();
      return state.statusFilter === 'active' ? s === 'active' : s !== 'active';
    });

    const filteredClients = activePool
      .filter(client => {
        const q = state.searchTerm.toLowerCase();
        if (!q) return true;
        return (client.name && client.name.toLowerCase().includes(q)) ||
          (client.code && client.code.toLowerCase().includes(q)) ||
          (client.category && client.category.toLowerCase().includes(q)) ||
          (client.contactPerson && client.contactPerson.toLowerCase().includes(q)) ||
          (client.email && client.email.toLowerCase().includes(q)) ||
          (client.phone && client.phone.toLowerCase().includes(q));
      })
      .sort((a, b) => {
        if (state.sortBy === 'date_asc') return (a.createdAt || '').localeCompare(b.createdAt || '');
        if (state.sortBy === 'name_asc') return (a.name || '').localeCompare(b.name || '');
        if (state.sortBy === 'files_desc') return (b.activeFiles || 0) - (a.activeFiles || 0);
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });

    const cols = [
      { key: 'code', label: 'Client ID', width: '13%' },
      { key: 'name', label: 'Client Name', width: '23%' },
      { key: 'category', label: 'Category', width: '15%' },
      { key: 'contact', label: 'Contact Person', width: '18%' },
      { key: 'phone', label: 'Phone', width: '14%' },
      { key: 'date', label: 'Date', width: '11%' },
      { key: 'action', label: 'Action', width: '6%' }
    ];
    const isVis = (k) => !state.hiddenCols[k];

    Qrew.dom.mainContent.innerHTML = `
      <div class="clients-dashboard" style="max-width: 1200px; margin: 0 auto; padding: 4px 0 32px 0;">
        
        <!-- Page Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; flex-wrap: wrap; gap: 16px;">
          <div>
            <h1 class="page-title" style="font-size: 26px; font-weight: 700; color: var(--color-text-primary); margin: 0 0 4px 0;">
              Clients
            </h1>
            <p style="font-size: 14px; color: var(--color-text-muted); margin: 0;">
              ${QrewUI.escapeHtml(office ? office.name : 'Office')} client accounts, shipping principals, and primary contacts.
            </p>
          </div>

          <button class="btn" id="btn-add-office-client" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--shadow-xs);">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Client
          </button>
        </div>

        <!-- Unified Toolbar -->
        <div class="ut-toolbar">
          <div class="ut-toolbar-left">
            <div class="ut-tabs">
              <button class="ut-tab client-filter-pill ${state.statusFilter === 'active' ? 'active' : ''}" data-filter="active">Active Clients</button>
              <button class="ut-tab client-filter-pill ${state.statusFilter === 'archived' ? 'active' : ''}" data-filter="archived">Archived</button>
            </div>
            <div class="ut-search-wrap">
              <span class="ut-search-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </span>
              <input type="text" id="client-search-input" class="ut-search-input" value="${QrewUI.escapeHtml(state.searchTerm)}" placeholder="Search records across all fields...">
            </div>
          </div>

          <div class="ut-toolbar-right">
            <span class="ut-count-pill">Showing ${filteredClients.length} of ${activePool.length} ${state.statusFilter} records</span>
            <div class="ut-sort-wrap">
              <span class="ut-sort-label">Sort by:</span>
              <select id="client-sort-select" class="ut-sort-select">
                <option value="date_desc" ${state.sortBy === 'date_desc' ? 'selected' : ''}>Date (Newest)</option>
                <option value="date_asc" ${state.sortBy === 'date_asc' ? 'selected' : ''}>Date (Oldest)</option>
                <option value="name_asc" ${state.sortBy === 'name_asc' ? 'selected' : ''}>Name (A–Z)</option>
                <option value="files_desc" ${state.sortBy === 'files_desc' ? 'selected' : ''}>Files (Most)</option>
              </select>
            </div>
            <div class="ut-view-wrap">
              <button type="button" class="ut-view-btn" id="client-view-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
                View
              </button>
              <div class="ut-view-menu" id="client-view-menu">
                ${cols.filter(c => c.key !== 'action').map(c => `
                  <label class="ut-view-option">
                    <input type="checkbox" class="client-col-toggle" data-col="${c.key}" ${isVis(c.key) ? 'checked' : ''}>
                    <span>${c.label}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Unified Table Card -->
        <div class="ut-card">
          ${filteredClients.length === 0 ? `
            <div style="padding: 64px 20px; text-align: center; color: var(--color-text-muted);">
              <p style="font-size: 14px; margin: 0;">No clients found.</p>
            </div>
          ` : `
            <div class="ut-table-wrap">
              <table class="ut-table">
                <thead>
                  <tr>
                    ${isVis('code') ? `<th style="width: 13%;">Client ID</th>` : ''}
                    ${isVis('name') ? `<th style="width: 23%;">Client Name</th>` : ''}
                    ${isVis('category') ? `<th style="width: 15%;">Category</th>` : ''}
                    ${isVis('contact') ? `<th style="width: 18%;">Contact Person</th>` : ''}
                    ${isVis('phone') ? `<th style="width: 14%;">Phone</th>` : ''}
                    ${isVis('date') ? `<th style="width: 11%;">Date</th>` : ''}
                    <th style="width: 6%; text-align: center;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredClients.map(client => `
                    <tr>
                      ${isVis('code') ? `<td><span class="ut-id-pill">${QrewUI.escapeHtml(client.code || 'CLI-001')}</span></td>` : ''}
                      ${isVis('name') ? `<td style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${QrewUI.escapeHtml(client.name)}"><span class="ut-strong">${QrewUI.escapeHtml(client.name)}</span></td>` : ''}
                      ${isVis('category') ? `<td><span class="ut-cat-pill">${QrewUI.escapeHtml(client.category || 'Shipping Agency')}</span></td>` : ''}
                      ${isVis('contact') ? `<td style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${QrewUI.escapeHtml(client.contactPerson || '—')}</td>` : ''}
                      ${isVis('phone') ? `<td class="ut-date">${QrewUI.escapeHtml(client.phone || '—')}</td>` : ''}
                      ${isVis('date') ? `<td class="ut-date">${formatDisplayDate(client.createdAt)}</td>` : ''}
                      <td style="text-align: center; padding: 10px;">
                        <button class="btn btn-secondary btn-icon btn-danger-light" style="padding: 5px 7px; font-size: 11px; border: none; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="Qrew.views.office.deleteClientPrompt('${client.id}', '${QrewUI.escapeHtml(client.name)}')" title="Remove Client">
                          ${QrewUI.getIcon('trash')}
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      </div>
    `;

    attachHandlers();
  };

  const attachHandlers = () => {
    document.querySelectorAll('.client-filter-pill').forEach(btn => {
      btn.onclick = () => {
        state.statusFilter = btn.dataset.filter;
        Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
      };
    });

    const searchInput = document.getElementById('client-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.searchTerm = e.target.value;
        Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
        const updatedInput = document.getElementById('client-search-input');
        if (updatedInput) {
          updatedInput.focus();
          updatedInput.setSelectionRange(updatedInput.value.length, updatedInput.value.length);
        }
      };
    }

    const sortSelect = document.getElementById('client-sort-select');
    if (sortSelect) {
      sortSelect.onchange = (e) => {
        state.sortBy = e.target.value;
        Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
      };
    }

    const viewBtn = document.getElementById('client-view-btn');
    const viewMenu = document.getElementById('client-view-menu');
    if (viewBtn && viewMenu) {
      viewBtn.onclick = (e) => {
        e.stopPropagation();
        viewMenu.classList.toggle('open');
      };
      document.addEventListener('click', () => viewMenu.classList.remove('open'), { once: true });
      viewMenu.onclick = (e) => e.stopPropagation();
    }

    document.querySelectorAll('.client-col-toggle').forEach(cb => {
      cb.onchange = () => {
        state.hiddenCols[cb.dataset.col] = !cb.checked;
        Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
      };
    });

    const addBtn = document.getElementById('btn-add-office-client');
    if (addBtn) {
      addBtn.onclick = () => openAddClientModal();
    }
  };

  const openAddClientModal = () => {
    const categories = [
      'Container Liner',
      'Shipping Agency',
      'Bulk & Container',
      'Bulk Carrier',
      'Freight Forwarder',
      'Charterer'
    ];

    QrewUI.openModal({
      title: 'Add New Client',
      bodyHtml: `
        <form id="add-office-client-form" style="display: flex; flex-direction: column; gap: 14px;">
          <div class="form-row">
            <div class="form-group" style="flex: 1.5;">
              <label class="form-label" for="client-name">Client / Company Name *</label>
              <input type="text" id="client-name" class="form-input" placeholder="e.g. Evergreen Marine BD" required>
            </div>
            <div class="form-group" style="flex: 0.7;">
              <label class="form-label" for="client-code">Client Code</label>
              <input type="text" id="client-code" class="form-input" placeholder="EVG-BD">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="client-category">Category *</label>
              <select id="client-category" class="form-input" required>
                ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="client-contact">Contact Person *</label>
              <input type="text" id="client-contact" class="form-input" placeholder="e.g. Capt. Hasan Ali" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="client-email">Email</label>
              <input type="email" id="client-email" class="form-input" placeholder="ops@evergreen-bd.com">
            </div>
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="client-phone">Phone</label>
              <input type="text" id="client-phone" class="form-input" placeholder="+880 31-XXXXXXX">
            </div>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn" id="btn-submit-add-client" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; font-weight: 600;">Add Client</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#add-office-client-form');
        const submitBtn = modalEl.querySelector('#btn-submit-add-client');
        submitBtn.onclick = () => {
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          const name = modalEl.querySelector('#client-name').value.trim();
          const code = modalEl.querySelector('#client-code').value.trim();
          const category = modalEl.querySelector('#client-category').value;
          const contactPerson = modalEl.querySelector('#client-contact').value.trim();
          const email = modalEl.querySelector('#client-email').value.trim();
          const phone = modalEl.querySelector('#client-phone').value.trim();

          QrewStore.createOfficeClient(state.currentOfficeId, {
            name,
            code,
            category,
            contactPerson,
            email,
            phone
          });

          QrewUI.closeModal();
          QrewUI.showToast(`Added client "${name}".`, 'success');
          Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };

  Qrew.views.office.deleteClientPrompt = (clientId, name) => {
    QrewUI.confirmDialog({
      title: 'Remove Client?',
      message: `Are you sure you want to remove <strong>${QrewUI.escapeHtml(name)}</strong> from this office?`,
      confirmText: 'Remove Client',
      confirmClass: 'btn-danger',
      onConfirm: () => {
        QrewStore.deleteOfficeClient(clientId);
        QrewUI.showToast(`Removed client "${name}".`, 'info');
        Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
      }
    });
  };
})();
