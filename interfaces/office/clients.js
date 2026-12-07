/**
 * Interface: Office Workspace — Clients Directory
 * Uses Unified Table Format with live search, reference Sort & View popovers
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
    colFilters: {},
    currentOfficeId: null,
    currentTenantId: null
  };

  const CHECK_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const CHEVRON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  const SLIDERS_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`;

  const SORT_OPTIONS = [
    { key: 'date_desc', label: 'Date (Newest)' },
    { key: 'date_asc', label: 'Date (Oldest)' },
    { key: 'name_asc', label: 'Client Name (A-Z)' },
    { key: 'name_desc', label: 'Client Name (Z-A)' },
    { key: 'category_asc', label: 'Category (A-Z)' },
    { key: 'category_desc', label: 'Category (Z-A)' },
    { key: 'contact_asc', label: 'Contact Person (A-Z)' },
    { key: 'contact_desc', label: 'Contact Person (Z-A)' },
    { key: 'code_asc', label: 'Client ID (A-Z)' },
    { key: 'code_desc', label: 'Client ID (Z-A)' }
  ];

  const COLS = [
    { key: 'code', label: 'Client ID' },
    { key: 'name', label: 'Client Name' },
    { key: 'category', label: 'Category' },
    { key: 'contact', label: 'Contact Person' },
    { key: 'phone', label: 'Phone' },
    { key: 'date', label: 'Date' },
    { key: 'action', label: 'Action' }
  ];

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatFullDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const getFilteredData = () => {
    const allClients = QrewStore.getOfficeClients(state.currentOfficeId) || [];
    const pool = allClients.filter(c => {
      const s = (c.status || 'Active').toLowerCase();
      return state.statusFilter === 'active' ? s === 'active' : s !== 'active';
    });
    const q = (state.searchTerm || '').trim().toLowerCase();
    const filtered = pool
      .filter(client => {
        const dispDate = formatDisplayDate(client.createdAt);
        const colVals = {
          code: client.code || 'CLI-001',
          name: client.name || '',
          category: client.category || 'Shipping Agency',
          contact: client.contactPerson || '—',
          phone: client.phone || '—',
          date: dispDate
        };
        if (!QrewUI.tableFilter.matches(colVals, state.colFilters)) return false;
        if (!q) return true;
        return colVals.name.toLowerCase().includes(q) ||
          colVals.code.toLowerCase().includes(q) ||
          colVals.category.toLowerCase().includes(q) ||
          colVals.contact.toLowerCase().includes(q) ||
          (client.email && client.email.toLowerCase().includes(q)) ||
          colVals.phone.toLowerCase().includes(q) ||
          (client.createdAt && String(client.createdAt).toLowerCase().includes(q)) ||
          dispDate.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        switch (state.sortBy) {
          case 'date_asc': return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
          case 'name_asc': return String(a.name || '').localeCompare(String(b.name || ''));
          case 'name_desc': return String(b.name || '').localeCompare(String(a.name || ''));
          case 'category_asc': return String(a.category || '').localeCompare(String(b.category || ''));
          case 'category_desc': return String(b.category || '').localeCompare(String(a.category || ''));
          case 'contact_asc': return String(a.contactPerson || '').localeCompare(String(b.contactPerson || ''));
          case 'contact_desc': return String(b.contactPerson || '').localeCompare(String(a.contactPerson || ''));
          case 'code_asc': return String(a.code || '').localeCompare(String(b.code || ''));
          case 'code_desc': return String(b.code || '').localeCompare(String(a.code || ''));
          default: return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
        }
      });
    return { pool, filtered };
  };

  const renderTableInner = (filteredClients) => {
    const isVis = (k) => !state.hiddenCols[k];
    const tf = QrewUI.tableFilter;
    const cf = state.colFilters;
    const hl = (val, col) => tf.highlightMatch(val, (cf[col] && !cf[col].exclude && cf[col].value) ? cf[col].value : state.searchTerm);
    const cellCls = (col) => `ut-cell-clickable${cf[col] && cf[col].value ? ' ut-cell-selected' : ''}`;

    return `
      <div class="ut-table-wrap">
        <table class="ut-table">
          <thead>
            <tr>
              ${isVis('code') ? tf.renderTh('Client ID', 'code', cf, 'width: 13%;', 'cli') : ''}
              ${isVis('name') ? tf.renderTh('Client Name', 'name', cf, 'width: 23%;', 'cli') : ''}
              ${isVis('category') ? tf.renderTh('Category', 'category', cf, 'width: 15%;', 'cli') : ''}
              ${isVis('contact') ? tf.renderTh('Contact Person', 'contact', cf, 'width: 18%;', 'cli') : ''}
              ${isVis('phone') ? tf.renderTh('Phone', 'phone', cf, 'width: 14%;', 'cli') : ''}
              ${isVis('date') ? tf.renderTh('Date', 'date', cf, 'width: 11%;', 'cli') : ''}
              ${isVis('action') ? `<th style="width: 6%; text-align: center;">Action</th>` : ''}
            </tr>
          </thead>
          <tbody>
            ${filteredClients.length === 0 ? `
              <tr><td colspan="7" style="padding: 48px 20px; text-align: center; color: var(--color-text-muted);">No matching clients found.</td></tr>
            ` : filteredClients.map(client => {
              const codeVal = client.code || 'CLI-001';
              const catVal = client.category || 'Shipping Agency';
              const contactVal = client.contactPerson || '—';
              const phoneVal = client.phone || '—';
              const dispDate = formatDisplayDate(client.createdAt);
              return `
                <tr>
                  ${isVis('code') ? `<td class="${cellCls('code')}" data-filter-col="code" data-filter-val="${QrewUI.escapeHtml(codeVal)}"><span class="ut-id-pill client-detail-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openClientProfileModal('${QrewUI.escapeHtml(client.id)}')" title="View client details">${hl(codeVal, 'code')}</span></td>` : ''}
                  ${isVis('name') ? `<td class="${cellCls('name')}" data-filter-col="name" data-filter-val="${QrewUI.escapeHtml(client.name)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${QrewUI.escapeHtml(client.name)}"><span class="ut-strong client-detail-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openClientProfileModal('${QrewUI.escapeHtml(client.id)}')" title="View client details">${hl(client.name, 'name')}</span></td>` : ''}
                  ${isVis('category') ? `<td class="${cellCls('category')}" data-filter-col="category" data-filter-val="${QrewUI.escapeHtml(catVal)}"><span class="ut-cat-pill client-detail-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openClientProfileModal('${QrewUI.escapeHtml(client.id)}')" title="View client details">${hl(catVal, 'category')}</span></td>` : ''}
                  ${isVis('contact') ? `<td class="${cellCls('contact')}" data-filter-col="contact" data-filter-val="${QrewUI.escapeHtml(contactVal)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"><span class="client-detail-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openClientProfileModal('${QrewUI.escapeHtml(client.id)}')" title="View client details">${hl(contactVal, 'contact')}</span></td>` : ''}
                  ${isVis('phone') ? `<td class="ut-date ${cellCls('phone')}" data-filter-col="phone" data-filter-val="${QrewUI.escapeHtml(phoneVal)}">${hl(phoneVal, 'phone')}</td>` : ''}
                  ${isVis('date') ? `<td class="ut-date ${cellCls('date')}" data-filter-col="date" data-filter-val="${QrewUI.escapeHtml(dispDate)}">${hl(dispDate, 'date')}</td>` : ''}
                  ${isVis('action') ? `
                    <td style="text-align: center; padding: 10px; white-space: nowrap;">
                      ${state.statusFilter === 'archived' ? `
                        <button type="button" class="btn btn-secondary btn-icon" style="padding: 5px 7px; font-size: 11px; border: none; background: transparent; color: #059669; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="event.stopPropagation(); Qrew.views.office.unarchiveClientDirect('${QrewUI.escapeHtml(client.id)}')" title="Unarchive Client">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                        </button>
                        <button type="button" class="btn btn-secondary btn-icon btn-danger-light" style="padding: 5px 7px; font-size: 11px; border: none; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="event.stopPropagation(); Qrew.views.office.deleteClientPrompt('${QrewUI.escapeHtml(client.id)}', '${QrewUI.escapeHtml(client.name)}')" title="Delete Client">
                          ${QrewUI.getIcon('trash')}
                        </button>
                      ` : `
                        <button type="button" class="btn btn-secondary btn-icon" style="padding: 5px 7px; font-size: 11px; border: none; background: transparent; color: #64748B; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="event.stopPropagation(); Qrew.views.office.archiveClientDirect('${QrewUI.escapeHtml(client.id)}')" title="Archive Client">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
                        </button>
                      `}
                    </td>
                  ` : ''}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  };

  Qrew.views.office.renderClients = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const office = QrewStore.getOfficeById(state.currentOfficeId);
    const { pool, filtered } = getFilteredData();
    const activeSortLabel = (SORT_OPTIONS.find(o => o.key === state.sortBy) || SORT_OPTIONS[0]).label;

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

        <!-- Single-Line Unified Toolbar -->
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
            <span class="ut-count-pill" id="client-count-pill">Showing ${filtered.length} of ${pool.length} ${state.statusFilter} records</span>
            <div class="ut-sort-wrap">
              <span class="ut-sort-label">Sort by:</span>
              <div class="ut-dropdown-wrap">
                <button type="button" class="ut-dropdown-trigger" id="client-sort-trigger">
                  <span id="client-sort-label">${activeSortLabel}</span>
                  <span class="ut-chevron">${CHEVRON_SVG}</span>
                </button>
                <div class="ut-dropdown-menu" id="client-sort-menu">
                  ${SORT_OPTIONS.map(o => `
                    <button type="button" class="ut-dropdown-item client-sort-option ${state.sortBy === o.key ? 'active' : ''}" data-sort="${o.key}">
                      <span>${o.label}</span>
                      <span class="ut-dropdown-check">${state.sortBy === o.key ? CHECK_SVG : ''}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
            <div class="ut-dropdown-wrap">
              <button type="button" class="ut-dropdown-trigger" id="client-view-btn">
                ${SLIDERS_SVG}
                <span>View</span>
              </button>
              <div class="ut-dropdown-menu" id="client-view-menu">
                ${COLS.map(c => `
                  <button type="button" class="ut-dropdown-item client-col-toggle" data-col="${c.key}">
                    <span>${c.label}</span>
                    <span class="ut-dropdown-check">${!state.hiddenCols[c.key] ? CHECK_SVG : ''}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Reset Filters Bar -->
        <div id="cli-reset-bar-wrap">${QrewUI.tableFilter.renderResetBar(state.colFilters, state.searchTerm, 'cli')}</div>

        <!-- Unified Table Card -->
        <div class="ut-card" id="clients-table-card">
          ${renderTableInner(filtered)}
        </div>
      </div>
    `;

    attachHandlers();
  };

  const attachHandlers = () => {
    const bindResetBtn = () => {
      const btn = document.getElementById('cli-reset-filters');
      if (btn) {
        btn.onclick = () => {
          state.colFilters = {};
          state.searchTerm = '';
          const inp = document.getElementById('client-search-input');
          if (inp) inp.value = '';
          refreshTable();
        };
      }
    };

    const refreshTable = (focusCol = null, caretPos = null) => {
      const { pool, filtered } = getFilteredData();
      const card = document.getElementById('clients-table-card');
      const pill = document.getElementById('client-count-pill');
      const resetWrap = document.getElementById('cli-reset-bar-wrap');
      if (card) card.innerHTML = renderTableInner(filtered);
      if (pill) pill.textContent = `Showing ${filtered.length} of ${pool.length} ${state.statusFilter} records`;
      if (resetWrap) {
        resetWrap.innerHTML = QrewUI.tableFilter.renderResetBar(state.colFilters, state.searchTerm, 'cli');
        bindResetBtn();
      }
      if (focusCol && card) {
        const inp = card.querySelector(`.ut-th-filter-input[data-col="${focusCol}"]`);
        if (inp) {
          inp.focus();
          const pos = caretPos != null ? caretPos : inp.value.length;
          inp.setSelectionRange(pos, pos);
        }
      }
    };

    bindResetBtn();

    QrewUI.tableFilter.bindTableEvents(document.getElementById('clients-table-card'), {
      prefix: 'cli',
      colFilters: state.colFilters,
      onToggleCell: (col, val) => {
        if (state.colFilters[col] && state.colFilters[col].value === val && !state.colFilters[col].exclude) {
          delete state.colFilters[col];
        } else {
          state.colFilters[col] = { value: val, exclude: false };
        }
        refreshTable();
      },
      onEditFilter: (col, val, caret) => {
        state.colFilters[col] = { value: val, exclude: !!(state.colFilters[col] && state.colFilters[col].exclude) };
        refreshTable(col, caret);
      },
      onClearFilter: (col) => {
        delete state.colFilters[col];
        refreshTable();
      },
      onToggleExclude: (col) => {
        if (state.colFilters[col]) {
          state.colFilters[col].exclude = !state.colFilters[col].exclude;
          refreshTable();
        }
      },
      onToggleSort: (col) => {
        const ascKey = `${col}_asc`;
        const descKey = `${col}_desc`;
        state.sortBy = state.sortBy === ascKey ? descKey : ascKey;
        const opt = SORT_OPTIONS.find(o => o.key === state.sortBy);
        const lbl = document.getElementById('client-sort-label');
        if (lbl && opt) lbl.textContent = opt.label;
        refreshTable();
      }
    });

    const closeDropdowns = (exceptMenu = null) => {
      document.querySelectorAll('.ut-dropdown-menu.open').forEach(m => {
        if (m !== exceptMenu) {
          m.classList.remove('open');
          const trig = m.previousElementSibling;
          if (trig) trig.classList.remove('open');
        }
      });
    };

    if (window._qrewClientDocClick) {
      document.removeEventListener('click', window._qrewClientDocClick);
    }
    window._qrewClientDocClick = () => closeDropdowns(null);
    document.addEventListener('click', window._qrewClientDocClick);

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
        refreshTable();
      };
    }

    const sortTrigger = document.getElementById('client-sort-trigger');
    const sortMenu = document.getElementById('client-sort-menu');
    if (sortTrigger && sortMenu) {
      sortTrigger.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !sortMenu.classList.contains('open');
        closeDropdowns(willOpen ? sortMenu : null);
        sortMenu.classList.toggle('open', willOpen);
        sortTrigger.classList.toggle('open', willOpen);
      };
      sortMenu.onclick = (e) => e.stopPropagation();
      sortMenu.querySelectorAll('.client-sort-option').forEach(btn => {
        btn.onclick = () => {
          state.sortBy = btn.dataset.sort;
          const opt = SORT_OPTIONS.find(o => o.key === state.sortBy);
          const lbl = document.getElementById('client-sort-label');
          if (lbl && opt) lbl.textContent = opt.label;
          sortMenu.querySelectorAll('.client-sort-option').forEach(item => {
            const isAct = item.dataset.sort === state.sortBy;
            item.classList.toggle('active', isAct);
            const chk = item.querySelector('.ut-dropdown-check');
            if (chk) chk.innerHTML = isAct ? CHECK_SVG : '';
          });
          closeDropdowns(null);
          refreshTable();
        };
      });
    }

    const viewBtn = document.getElementById('client-view-btn');
    const viewMenu = document.getElementById('client-view-menu');
    if (viewBtn && viewMenu) {
      viewBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !viewMenu.classList.contains('open');
        closeDropdowns(willOpen ? viewMenu : null);
        viewMenu.classList.toggle('open', willOpen);
        viewBtn.classList.toggle('open', willOpen);
      };
      viewMenu.onclick = (e) => e.stopPropagation();
      viewMenu.querySelectorAll('.client-col-toggle').forEach(btn => {
        btn.onclick = () => {
          const col = btn.dataset.col;
          const currentlyVisible = !state.hiddenCols[col];
          const visibleCount = COLS.filter(c => !state.hiddenCols[c.key]).length;
          if (currentlyVisible && visibleCount <= 1) return;
          state.hiddenCols[col] = currentlyVisible;
          const chk = btn.querySelector('.ut-dropdown-check');
          if (chk) chk.innerHTML = !state.hiddenCols[col] ? CHECK_SVG : '';
          refreshTable();
        };
      });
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

  Qrew.views.office.openClientProfileModal = (clientId) => {
    const officeId = state.currentOfficeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const allClients = QrewStore.getOfficeClients(officeId) || [];
    const client = allClients.find(c => c.id === clientId);
    if (!client) return;

    const name = client.name || 'Unnamed Client';
    const initial = name.trim().charAt(0).toUpperCase() || '?';
    const codeVal = client.code || 'CLI-001';
    const catVal = client.category || 'Shipping Agency';
    const contactVal = client.contactPerson || '—';
    const phoneVal = client.phone || '—';
    const emailVal = client.email || '—';
    const statusVal = client.status || 'Active';
    const addedDisplay = formatFullDate(client.createdAt);

    const existing = document.getElementById('client-profile-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'client-profile-modal-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(15, 23, 42, 0.35); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;';

    overlay.innerHTML = `
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; width: 100%; max-width: 520px; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16); padding: 24px 26px; position: relative;">
        <button type="button" id="close-client-profile-modal" aria-label="Close" style="position: absolute; top: 18px; right: 18px; background: none; border: none; color: #64748B; font-size: 20px; line-height: 1; cursor: pointer; padding: 4px; border-radius: 6px;">&times;</button>
        <div style="font-size: 18px; font-weight: 700; color: #0F172A; margin: 0 0 4px 0;">Client Profile</div>
        <div style="font-size: 13.5px; color: #64748B; margin: 0 0 22px 0;">Detailed information for ${QrewUI.escapeHtml(name)}</div>

        <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 24px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: #E6F4EA; border: 1px solid #CEEAD6; color: #137333; font-size: 22px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            ${QrewUI.escapeHtml(initial)}
          </div>
          <div style="min-width: 0;">
            <div style="font-size: 18px; font-weight: 700; color: #0F172A; line-height: 1.25;">${QrewUI.escapeHtml(name)}</div>
            <div style="font-size: 13.5px; color: #64748B; margin-top: 2px; word-break: break-all;">${QrewUI.escapeHtml(emailVal)}</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Client ID</div>
            <span class="ut-id-pill">${QrewUI.escapeHtml(codeVal)}</span>
          </div>
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Category</div>
            <span style="display: inline-block; padding: 4px 12px; font-size: 12.5px; font-weight: 600; color: #1E293B; background: #FFFBF5; border: 1px solid #F3E8D8; border-radius: 999px;">
              ${QrewUI.escapeHtml(catVal)}
            </span>
          </div>
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Contact Person</div>
            <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${QrewUI.escapeHtml(contactVal)}</div>
          </div>
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Phone</div>
            <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${QrewUI.escapeHtml(phoneVal)}</div>
          </div>
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Added Date</div>
            <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${QrewUI.escapeHtml(addedDisplay)}</div>
          </div>
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Status</div>
            <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${QrewUI.escapeHtml(statusVal)}</div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('#close-client-profile-modal').onclick = close;
    overlay.onclick = (e) => {
      if (e.target === overlay) close();
    };
  };

  Qrew.views.office.archiveClientDirect = (clientId) => {
    const list = (QrewStore.data && QrewStore.data.officeClients) || [];
    const client = list.find(c => c.id === clientId);
    if (!client) return;
    client.status = 'Archived';
    if (QrewStore.save) QrewStore.save();
    QrewUI.showToast(`Moved client "${client.name}" to Archived.`, 'info');
    Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
  };

  Qrew.views.office.unarchiveClientDirect = (clientId) => {
    const list = (QrewStore.data && QrewStore.data.officeClients) || [];
    const client = list.find(c => c.id === clientId);
    if (!client) return;
    client.status = 'Active';
    if (QrewStore.save) QrewStore.save();
    QrewUI.showToast(`Restored client "${client.name}" to Active Clients.`, 'success');
    Qrew.views.office.renderClients(state.currentOfficeId, state.currentTenantId);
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
