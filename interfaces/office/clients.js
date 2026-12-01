/**
 * Interface: Office Workspace — Clients Directory
 */
(() => {
  const Qrew = window.Qrew;

  if (!Qrew.views.office) {
    Qrew.views.office = {};
  }

  const state = {
    searchTerm: '',
    statusFilter: 'all',
    currentOfficeId: null,
    currentTenantId: null
  };

  const getStatusBadge = (status) => {
    const s = (status || 'Active').toLowerCase();
    if (s === 'active') {
      return `<span class="badge badge-active"><span class="badge-dot"></span>Active</span>`;
    }
    return `<span class="badge badge-expired"><span class="badge-dot"></span>${QrewUI.escapeHtml(status || 'Inactive')}</span>`;
  };

  Qrew.views.office.renderClients = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const office = QrewStore.getOfficeById(state.currentOfficeId);
    const allClients = QrewStore.getOfficeClients(state.currentOfficeId) || [];

    const filteredClients = allClients.filter(client => {
      const q = state.searchTerm.toLowerCase();
      const matchesSearch = !q ||
        (client.name && client.name.toLowerCase().includes(q)) ||
        (client.code && client.code.toLowerCase().includes(q)) ||
        (client.category && client.category.toLowerCase().includes(q)) ||
        (client.contactPerson && client.contactPerson.toLowerCase().includes(q)) ||
        (client.email && client.email.toLowerCase().includes(q));

      const status = (client.status || 'Active').toLowerCase();
      const matchesStatus = state.statusFilter === 'all' ||
        (state.statusFilter === 'active' && status === 'active') ||
        (state.statusFilter === 'inactive' && status !== 'active');

      return matchesSearch && matchesStatus;
    });

    const activeCount = allClients.filter(c => (c.status || 'Active').toLowerCase() === 'active').length;
    const inactiveCount = allClients.length - activeCount;

    Qrew.dom.mainContent.innerHTML = `
      <div class="clients-dashboard" style="max-width: 1200px; margin: 0 auto; padding: 4px 0 32px 0;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
          <div>
            <h1 class="page-title" style="font-size: 26px; font-weight: 700; color: var(--color-text-primary); margin: 0 0 6px 0;">
              Clients
            </h1>
            <p style="font-size: 14px; color: var(--color-text-muted); margin: 0;">
              ${QrewUI.escapeHtml(office ? office.name : 'Office')} client accounts, shipping principals, and primary contacts.
            </p>
          </div>

          <div style="display: flex; align-items: center; gap: 12px;">
            <button class="btn" id="btn-add-office-client" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--shadow-xs);">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Client
            </button>
          </div>
        </div>

        <!-- Toolbar: Filter Pills & Search -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; flex-wrap: wrap; gap: 12px;">
          <div style="display: inline-flex; background: var(--color-surface, #F1F5F9); padding: 4px; border-radius: 8px; border: 1px solid var(--color-border-subtle, #E2E8F0);">
            <button class="client-filter-pill" data-filter="all" style="padding: 6px 14px; font-size: 13px; border: none; cursor: pointer; border-radius: 6px; ${state.statusFilter === 'all' ? 'background: #FFFFFF; color: var(--color-text-primary); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: var(--color-text-muted); font-weight: 500;'}">
              All (${allClients.length})
            </button>
            <button class="client-filter-pill" data-filter="active" style="padding: 6px 14px; font-size: 13px; border: none; cursor: pointer; border-radius: 6px; ${state.statusFilter === 'active' ? 'background: #FFFFFF; color: var(--color-text-primary); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: var(--color-text-muted); font-weight: 500;'}">
              Active (${activeCount})
            </button>
            <button class="client-filter-pill" data-filter="inactive" style="padding: 6px 14px; font-size: 13px; border: none; cursor: pointer; border-radius: 6px; ${state.statusFilter === 'inactive' ? 'background: #FFFFFF; color: var(--color-text-primary); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: var(--color-text-muted); font-weight: 500;'}">
              Inactive (${inactiveCount})
            </button>
          </div>

          <div style="position: relative; min-width: 260px;">
            <input type="text" id="client-search-input" class="form-input" value="${QrewUI.escapeHtml(state.searchTerm)}" placeholder="Search clients by name, code, or contact..." style="padding-left: 12px; font-size: 13px;">
          </div>
        </div>

        <!-- Clients Table Card -->
        <div class="card" style="background: var(--color-surface-white, #FFFFFF); border: 1px solid var(--color-border, #E2E8F0); border-radius: var(--radius-md, 8px); overflow: hidden; box-shadow: var(--shadow-xs);">
          ${filteredClients.length === 0 ? `
            <div style="padding: 80px 20px; text-align: center; color: var(--color-text-muted);">
              <p style="font-size: 14px; margin: 0;">No clients found.</p>
            </div>
          ` : `
            <div class="table-responsive" style="overflow-x: auto; width: 100%;">
              <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 13px; table-layout: fixed; min-width: 940px;">
                <thead>
                  <tr style="border-bottom: 1px solid var(--color-border, #E2E8F0); background: var(--color-surface, #F8FAFC); font-size: 11px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; color: var(--color-text-muted);">
                    <th style="padding: 12px 16px; width: 25%; text-align: center;">Client</th>
                    <th style="padding: 12px 16px; width: 15%; text-align: center;">Category</th>
                    <th style="padding: 12px 16px; width: 20%; text-align: center;">Contact Person</th>
                    <th style="padding: 12px 16px; width: 15%; text-align: center;">Phone</th>
                    <th style="padding: 12px 16px; width: 9%; text-align: center;">Files</th>
                    <th style="padding: 12px 16px; width: 10%; text-align: center;">Status</th>
                    <th style="padding: 12px 10px; width: 6%; text-align: center;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredClients.map(client => `
                    <tr style="border-bottom: 1px solid var(--color-border-subtle, #F1F5F9); transition: background 0.15s ease;" onmouseover="this.style.backgroundColor='var(--color-surface)'" onmouseout="this.style.backgroundColor='transparent'">
                      <!-- 1. Client -->
                      <td style="padding: 14px 16px; vertical-align: middle; overflow: hidden; text-align: left;">
                        <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px;">
                          <div style="width: 30px; height: 30px; border-radius: 8px; background: var(--color-surface); border: 1px solid var(--color-border); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: var(--color-text-primary); flex-shrink: 0;">
                            ${client.name ? client.name.charAt(0).toUpperCase() : 'C'}
                          </div>
                          <div style="overflow: hidden; text-align: left;">
                            <div style="font-weight: 600; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${QrewUI.escapeHtml(client.name)}">${QrewUI.escapeHtml(client.name)}</div>
                            <div style="font-size: 11px; color: var(--color-text-muted); font-family: monospace;">${QrewUI.escapeHtml(client.code || '')}</div>
                          </div>
                        </div>
                      </td>

                      <!-- 2. Category -->
                      <td style="padding: 14px 16px; vertical-align: middle; text-align: left; white-space: nowrap;">
                        <span class="badge-role office" style="font-size: 11px; padding: 4px 10px; border-radius: 4px; background: var(--color-surface); border: 1px solid var(--color-border); display: inline-block;">
                          ${QrewUI.escapeHtml(client.category || 'Shipping Agency')}
                        </span>
                      </td>

                      <!-- 3. Contact Person -->
                      <td style="padding: 14px 16px; vertical-align: middle; overflow: hidden; text-align: left;">
                        <div style="font-weight: 500; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${QrewUI.escapeHtml(client.contactPerson || '—')}</div>
                        <div style="font-size: 11px; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${QrewUI.escapeHtml(client.email || '')}</div>
                      </td>

                      <!-- 4. Phone -->
                      <td style="padding: 14px 16px; vertical-align: middle; text-align: left; color: var(--color-text-muted); font-size: 12px; white-space: nowrap;">
                        ${QrewUI.escapeHtml(client.phone || '—')}
                      </td>

                      <!-- 5. Files -->
                      <td style="padding: 14px 16px; vertical-align: middle; text-align: left; font-weight: 600; color: var(--color-text-primary); white-space: nowrap;">
                        ${client.activeFiles || 0} files
                      </td>

                      <!-- 6. Status -->
                      <td style="padding: 14px 16px; vertical-align: middle; text-align: left; white-space: nowrap;">
                        ${getStatusBadge(client.status)}
                      </td>

                      <!-- 7. Action -->
                      <td style="padding: 14px 10px; vertical-align: middle; text-align: center;">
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
