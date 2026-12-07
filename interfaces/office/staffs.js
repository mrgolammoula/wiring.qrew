/**
 * Interface: Office Workspace — Staffs Directory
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
    { key: 'name_asc', label: 'Staff Name (A-Z)' },
    { key: 'name_desc', label: 'Staff Name (Z-A)' },
    { key: 'role_asc', label: 'Role (A-Z)' },
    { key: 'role_desc', label: 'Role (Z-A)' },
    { key: 'dept_asc', label: 'Department (A-Z)' },
    { key: 'dept_desc', label: 'Department (Z-A)' },
    { key: 'balance_asc', label: 'Wallet Balance (Lowest)' },
    { key: 'balance_desc', label: 'Wallet Balance (Highest)' }
  ];

  const COLS = [
    { key: 'id', label: 'Staff ID' },
    { key: 'name', label: 'Staff Name' },
    { key: 'role', label: 'Role' },
    { key: 'department', label: 'Department' },
    { key: 'phone', label: 'Phone' },
    { key: 'date', label: 'Joined' },
    { key: 'balance', label: 'Wallet Balance' },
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

  const formatMoney = (amount) => {
    const num = Number(amount || 0);
    return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getFilteredData = () => {
    const allStaff = QrewStore.getOfficeStaff(state.currentOfficeId) || [];
    const pool = allStaff.filter(member => {
      const s = (member.status || 'Active').toLowerCase();
      return state.statusFilter === 'active' ? s === 'active' : s !== 'active';
    });
    const q = (state.searchTerm || '').trim().toLowerCase();
    const filtered = pool
      .map((member, idx) => {
        const name = (member.user && member.user.name) ? member.user.name : 'Unknown User';
        const wallet = QrewStore.getUserWallet ? QrewStore.getUserWallet(state.currentOfficeId, name) : null;
        const balance = wallet ? Number(wallet.balance || 0) : 0;
        return {
          ...member,
          _staffCode: `STF-${String(idx + 1).padStart(3, '0')}`,
          _balance: balance,
          _balanceStr: formatMoney(balance)
        };
      })
      .filter(member => {
        const name = (member.user && member.user.name) ? member.user.name : 'Unknown User';
        const email = (member.user && member.user.email) ? member.user.email : '';
        const phone = (member.user && member.user.phone) ? member.user.phone : '—';
        const role = member.officeRole || 'Office Staff';
        const dept = member.department || 'General Operations';
        const dispDate = formatDisplayDate(member.assignedAt);
        const colVals = {
          id: member._staffCode,
          name,
          role,
          department: dept,
          phone,
          date: dispDate,
          balance: member._balanceStr
        };
        if (!QrewUI.tableFilter.matches(colVals, state.colFilters)) return false;
        if (!q) return true;
        return name.toLowerCase().includes(q) || email.toLowerCase().includes(q) ||
          phone.toLowerCase().includes(q) || role.toLowerCase().includes(q) ||
          dept.toLowerCase().includes(q) || dispDate.toLowerCase().includes(q) ||
          member._staffCode.toLowerCase().includes(q) ||
          member._balanceStr.toLowerCase().includes(q) || String(member._balance).includes(q);
      })
      .sort((a, b) => {
        const nameA = (a.user && a.user.name) ? a.user.name : '';
        const nameB = (b.user && b.user.name) ? b.user.name : '';
        switch (state.sortBy) {
          case 'date_asc': return String(a.assignedAt || '').localeCompare(String(b.assignedAt || ''));
          case 'name_asc': return nameA.localeCompare(nameB);
          case 'name_desc': return nameB.localeCompare(nameA);
          case 'role_asc': return String(a.officeRole || '').localeCompare(String(b.officeRole || ''));
          case 'role_desc': return String(b.officeRole || '').localeCompare(String(a.officeRole || ''));
          case 'dept_asc': return String(a.department || '').localeCompare(String(b.department || ''));
          case 'dept_desc': return String(b.department || '').localeCompare(String(a.department || ''));
          case 'balance_asc': return (a._balance || 0) - (b._balance || 0);
          case 'balance_desc': return (b._balance || 0) - (a._balance || 0);
          default: return String(b.assignedAt || '').localeCompare(String(a.assignedAt || ''));
        }
      });
    return { pool, filtered };
  };

  const renderTableInner = (filteredStaff) => {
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
              ${isVis('id') ? tf.renderTh('Staff ID', 'id', cf, 'width: 11%;', 'stf') : ''}
              ${isVis('name') ? tf.renderTh('Staff Name', 'name', cf, 'width: 19%;', 'stf') : ''}
              ${isVis('role') ? tf.renderTh('Role', 'role', cf, 'width: 15%;', 'stf') : ''}
              ${isVis('department') ? tf.renderTh('Department', 'department', cf, 'width: 16%;', 'stf') : ''}
              ${isVis('phone') ? tf.renderTh('Phone', 'phone', cf, 'width: 13%;', 'stf') : ''}
              ${isVis('date') ? tf.renderTh('Joined', 'date', cf, 'width: 10%;', 'stf') : ''}
              ${isVis('balance') ? tf.renderTh('Wallet Balance', 'balance', cf, 'width: 11%;', 'stf') : ''}
              ${isVis('action') ? `<th style="width: 5%; text-align: center;">Action</th>` : ''}
            </tr>
          </thead>
          <tbody>
            ${filteredStaff.length === 0 ? `
              <tr><td colspan="8" style="padding: 48px 20px; text-align: center; color: var(--color-text-muted);">No matching staff members found.</td></tr>
            ` : filteredStaff.map((member, idx) => {
              const user = member.user || {};
              const name = user.name || 'Unknown User';
              const email = user.email || '';
              const phone = user.phone || '—';
              const role = member.officeRole || 'Office Staff';
              const dept = member.department || 'General Operations';
              const dispDate = formatDisplayDate(member.assignedAt);
              const code = member._staffCode || `STF-${String(idx + 1).padStart(3, '0')}`;
              const balanceStr = member._balanceStr || formatMoney(0);
              return `
                <tr>
                  ${isVis('id') ? `<td class="${cellCls('id')}" data-filter-col="id" data-filter-val="${QrewUI.escapeHtml(code)}"><span class="ut-id-pill">${hl(code, 'id')}</span></td>` : ''}
                  ${isVis('name') ? `<td class="${cellCls('name')}" data-filter-col="name" data-filter-val="${QrewUI.escapeHtml(name)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"><span class="ut-strong staff-name-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openStaffProfileModal('${QrewUI.escapeHtml(member.userId || '')}', '${QrewUI.escapeHtml(name)}', '${QrewUI.escapeHtml(email)}', '${QrewUI.escapeHtml(role)}', '${QrewUI.escapeHtml(member.assignedAt || '')}')" title="View staff profile">${hl(name, 'name')}</span></td>` : ''}
                  ${isVis('role') ? `<td class="${cellCls('role')}" data-filter-col="role" data-filter-val="${QrewUI.escapeHtml(role)}"><span class="ut-cat-pill">${hl(role, 'role')}</span></td>` : ''}
                  ${isVis('department') ? `<td class="${cellCls('department')}" data-filter-col="department" data-filter-val="${QrewUI.escapeHtml(dept)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${hl(dept, 'department')}</td>` : ''}
                  ${isVis('phone') ? `<td class="ut-date ${cellCls('phone')}" data-filter-col="phone" data-filter-val="${QrewUI.escapeHtml(phone)}">${hl(phone, 'phone')}</td>` : ''}
                  ${isVis('date') ? `<td class="ut-date ${cellCls('date')}" data-filter-col="date" data-filter-val="${QrewUI.escapeHtml(dispDate)}">${hl(dispDate, 'date')}</td>` : ''}
                  ${isVis('balance') ? `<td class="ut-amount ${cellCls('balance')}" data-filter-col="balance" data-filter-val="${QrewUI.escapeHtml(balanceStr)}"><span class="staff-balance-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openWalletHistoryModal('${QrewUI.escapeHtml(name)}', '${QrewUI.escapeHtml(role)}', '${QrewUI.escapeHtml(email)}')" title="View wallet history">${hl(balanceStr, 'balance')}</span></td>` : ''}
                  ${isVis('action') ? `
                    <td style="text-align: center; padding: 10px;">
                      <button class="btn btn-secondary btn-icon btn-danger-light" style="padding: 5px 7px; font-size: 11px; border: none; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="Qrew.views.office.removeStaffPrompt('${member.userId}', '${QrewUI.escapeHtml(name)}')" title="Remove Staff">
                        ${QrewUI.getIcon('trash')}
                      </button>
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

  Qrew.views.office.renderStaffs = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const office = QrewStore.getOfficeById(state.currentOfficeId);
    const { pool, filtered } = getFilteredData();
    const activeSortLabel = (SORT_OPTIONS.find(o => o.key === state.sortBy) || SORT_OPTIONS[0]).label;

    Qrew.dom.mainContent.innerHTML = `
      <div class="staffs-dashboard" style="max-width: 1200px; margin: 0 auto; padding: 4px 0 32px 0;">
        
        <!-- Page Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; flex-wrap: wrap; gap: 16px;">
          <div>
            <h1 class="page-title" style="font-size: 26px; font-weight: 700; color: var(--color-text-primary); margin: 0 0 4px 0;">
              Staffs
            </h1>
            <p style="font-size: 14px; color: var(--color-text-muted); margin: 0;">
              ${QrewUI.escapeHtml(office ? office.name : 'Office')} personnel directory, roles, and department assignments.
            </p>
          </div>

          <button class="btn" id="btn-add-office-staff" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--shadow-xs);">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Staff
          </button>
        </div>

        <!-- Single-Line Unified Toolbar -->
        <div class="ut-toolbar">
          <div class="ut-toolbar-left">
            <div class="ut-tabs">
              <button class="ut-tab staff-filter-pill ${state.statusFilter === 'active' ? 'active' : ''}" data-filter="active">Active Staffs</button>
              <button class="ut-tab staff-filter-pill ${state.statusFilter === 'archived' ? 'active' : ''}" data-filter="archived">On Leave</button>
            </div>
            <div class="ut-search-wrap">
              <span class="ut-search-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </span>
              <input type="text" id="staff-search-input" class="ut-search-input" value="${QrewUI.escapeHtml(state.searchTerm)}" placeholder="Search records across all fields...">
            </div>
          </div>

          <div class="ut-toolbar-right">
            <span class="ut-count-pill" id="staff-count-pill">Showing ${filtered.length} of ${pool.length} ${state.statusFilter === 'active' ? 'active' : 'on-leave'} records</span>
            <div class="ut-sort-wrap">
              <span class="ut-sort-label">Sort by:</span>
              <div class="ut-dropdown-wrap">
                <button type="button" class="ut-dropdown-trigger" id="staff-sort-trigger">
                  <span id="staff-sort-label">${activeSortLabel}</span>
                  <span class="ut-chevron">${CHEVRON_SVG}</span>
                </button>
                <div class="ut-dropdown-menu" id="staff-sort-menu">
                  ${SORT_OPTIONS.map(o => `
                    <button type="button" class="ut-dropdown-item staff-sort-option ${state.sortBy === o.key ? 'active' : ''}" data-sort="${o.key}">
                      <span>${o.label}</span>
                      <span class="ut-dropdown-check">${state.sortBy === o.key ? CHECK_SVG : ''}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
            <div class="ut-dropdown-wrap">
              <button type="button" class="ut-dropdown-trigger" id="staff-view-btn">
                ${SLIDERS_SVG}
                <span>View</span>
              </button>
              <div class="ut-dropdown-menu" id="staff-view-menu">
                ${COLS.map(c => `
                  <button type="button" class="ut-dropdown-item staff-col-toggle" data-col="${c.key}">
                    <span>${c.label}</span>
                    <span class="ut-dropdown-check">${!state.hiddenCols[c.key] ? CHECK_SVG : ''}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Reset Filters Bar -->
        <div id="stf-reset-bar-wrap">${QrewUI.tableFilter.renderResetBar(state.colFilters, state.searchTerm, 'stf')}</div>

        <!-- Unified Table Card -->
        <div class="ut-card" id="staffs-table-card">
          ${renderTableInner(filtered)}
        </div>
      </div>
    `;

    attachHandlers();
  };

  const attachHandlers = () => {
    const bindResetBtn = () => {
      const btn = document.getElementById('stf-reset-filters');
      if (btn) {
        btn.onclick = () => {
          state.colFilters = {};
          state.searchTerm = '';
          const inp = document.getElementById('staff-search-input');
          if (inp) inp.value = '';
          refreshTable();
        };
      }
    };

    const refreshTable = (focusCol = null, caretPos = null) => {
      const { pool, filtered } = getFilteredData();
      const card = document.getElementById('staffs-table-card');
      const pill = document.getElementById('staff-count-pill');
      const resetWrap = document.getElementById('stf-reset-bar-wrap');
      if (card) card.innerHTML = renderTableInner(filtered);
      if (pill) pill.textContent = `Showing ${filtered.length} of ${pool.length} ${state.statusFilter === 'active' ? 'active' : 'on-leave'} records`;
      if (resetWrap) {
        resetWrap.innerHTML = QrewUI.tableFilter.renderResetBar(state.colFilters, state.searchTerm, 'stf');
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

    QrewUI.tableFilter.bindTableEvents(document.getElementById('staffs-table-card'), {
      prefix: 'stf',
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
        const sortCol = col === 'department' ? 'dept' : col;
        const ascKey = `${sortCol}_asc`;
        const descKey = `${sortCol}_desc`;
        state.sortBy = state.sortBy === ascKey ? descKey : ascKey;
        const opt = SORT_OPTIONS.find(o => o.key === state.sortBy);
        const lbl = document.getElementById('staff-sort-label');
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

    if (window._qrewStaffDocClick) {
      document.removeEventListener('click', window._qrewStaffDocClick);
    }
    window._qrewStaffDocClick = () => closeDropdowns(null);
    document.addEventListener('click', window._qrewStaffDocClick);

    document.querySelectorAll('.staff-filter-pill').forEach(btn => {
      btn.onclick = () => {
        state.statusFilter = btn.dataset.filter;
        Qrew.views.office.renderStaffs(state.currentOfficeId, state.currentTenantId);
      };
    });

    const searchInput = document.getElementById('staff-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.searchTerm = e.target.value;
        refreshTable();
      };
    }

    const sortTrigger = document.getElementById('staff-sort-trigger');
    const sortMenu = document.getElementById('staff-sort-menu');
    if (sortTrigger && sortMenu) {
      sortTrigger.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !sortMenu.classList.contains('open');
        closeDropdowns(willOpen ? sortMenu : null);
        sortMenu.classList.toggle('open', willOpen);
        sortTrigger.classList.toggle('open', willOpen);
      };
      sortMenu.onclick = (e) => e.stopPropagation();
      sortMenu.querySelectorAll('.staff-sort-option').forEach(btn => {
        btn.onclick = () => {
          state.sortBy = btn.dataset.sort;
          const opt = SORT_OPTIONS.find(o => o.key === state.sortBy);
          const lbl = document.getElementById('staff-sort-label');
          if (lbl && opt) lbl.textContent = opt.label;
          sortMenu.querySelectorAll('.staff-sort-option').forEach(item => {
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

    const viewBtn = document.getElementById('staff-view-btn');
    const viewMenu = document.getElementById('staff-view-menu');
    if (viewBtn && viewMenu) {
      viewBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !viewMenu.classList.contains('open');
        closeDropdowns(willOpen ? viewMenu : null);
        viewMenu.classList.toggle('open', willOpen);
        viewBtn.classList.toggle('open', willOpen);
      };
      viewMenu.onclick = (e) => e.stopPropagation();
      viewMenu.querySelectorAll('.staff-col-toggle').forEach(btn => {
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

    const addBtn = document.getElementById('btn-add-office-staff');
    if (addBtn) {
      addBtn.onclick = () => openAddStaffModal();
    }
  };

  const openAddStaffModal = () => {
    const roles = [
      'Office Manager',
      'Office Supervisor',
      'Operations Coordinator',
      'Customs Specialist',
      'Accounts Officer',
      'Berth Coordinator',
      'Documentation Executive',
      'Logistics Coordinator',
      'Office Staff'
    ];
    const departments = [
      'Port Operations',
      'Fleet & Logistics',
      'Customs & Compliance',
      'Finance & Accounts',
      'Facility Security',
      'General Operations'
    ];

    QrewUI.openModal({
      title: 'Add Office Staff',
      bodyHtml: `
        <form id="add-office-staff-form" style="display: flex; flex-direction: column; gap: 14px;">
          <div class="form-group">
            <label class="form-label" for="staff-name">Full Name *</label>
            <input type="text" id="staff-name" class="form-input" placeholder="e.g. Arifur Rahman" required>
          </div>
          <div class="form-row">
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="staff-email">Email</label>
              <input type="email" id="staff-email" class="form-input" placeholder="arif@qrew.io">
            </div>
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="staff-phone">Phone</label>
              <input type="text" id="staff-phone" class="form-input" placeholder="+880 17XX-XXXXXX">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="staff-role">Role *</label>
              <select id="staff-role" class="form-input" required>
                ${roles.map(r => `<option value="${r}">${r}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="staff-dept">Department *</label>
              <select id="staff-dept" class="form-input" required>
                ${departments.map(d => `<option value="${d}">${d}</option>`).join('')}
              </select>
            </div>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn" id="btn-submit-add-staff" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; font-weight: 600;">Add Staff</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#add-office-staff-form');
        const submitBtn = modalEl.querySelector('#btn-submit-add-staff');
        submitBtn.onclick = () => {
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          const name = modalEl.querySelector('#staff-name').value.trim();
          const email = modalEl.querySelector('#staff-email').value.trim();
          const phone = modalEl.querySelector('#staff-phone').value.trim();
          const officeRole = modalEl.querySelector('#staff-role').value;
          const department = modalEl.querySelector('#staff-dept').value;

          try {
            QrewStore.addOfficeStaff(state.currentOfficeId, { name, email, phone, officeRole, department });
            QrewUI.closeModal();
            QrewUI.showToast(`Added "${name}" to office staffs.`, 'success');
            Qrew.views.office.renderStaffs(state.currentOfficeId, state.currentTenantId);
          } catch (err) {
            QrewUI.showToast(err.message || 'Could not add staff member.', 'danger');
          }
        };
      }
    });
  };

  Qrew.views.office.openStaffProfileModal = (userId, name, email = '', role = 'Office Staff', joinedAt = '') => {
    const initial = (name || '?').trim().charAt(0).toUpperCase() || '?';
    const joinedDisplay = formatFullDate(joinedAt);
    const existing = document.getElementById('staff-profile-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'staff-profile-modal-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(15, 23, 42, 0.35); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;';

    overlay.innerHTML = `
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; width: 100%; max-width: 500px; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16); padding: 24px 26px; position: relative;">
        <button type="button" id="close-staff-profile-modal" aria-label="Close" style="position: absolute; top: 18px; right: 18px; background: none; border: none; color: #64748B; font-size: 20px; line-height: 1; cursor: pointer; padding: 4px; border-radius: 6px;">&times;</button>
        <div style="font-size: 18px; font-weight: 700; color: #0F172A; margin: 0 0 4px 0;">Staff Profile</div>
        <div style="font-size: 13.5px; color: #64748B; margin: 0 0 22px 0;">Detailed information for ${QrewUI.escapeHtml(name)}</div>

        <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 24px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: #E6F4EA; border: 1px solid #CEEAD6; color: #137333; font-size: 22px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            ${QrewUI.escapeHtml(initial)}
          </div>
          <div style="min-width: 0;">
            <div style="font-size: 18px; font-weight: 700; color: #0F172A; line-height: 1.25;">${QrewUI.escapeHtml(name)}</div>
            <div style="font-size: 13.5px; color: #64748B; margin-top: 2px; word-break: break-all;">${QrewUI.escapeHtml(email || '—')}</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Office Role</div>
            <span style="display: inline-block; padding: 4px 12px; font-size: 12.5px; font-weight: 600; color: #1E293B; background: #FFFBF5; border: 1px solid #F3E8D8; border-radius: 999px;">
              ${QrewUI.escapeHtml(role)}
            </span>
          </div>
          <div>
            <div style="font-size: 12.5px; color: #64748B; margin-bottom: 6px;">Joined Workspace</div>
            <div style="font-size: 14px; font-weight: 500; color: #0F172A;">${QrewUI.escapeHtml(joinedDisplay)}</div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('#close-staff-profile-modal').onclick = close;
    overlay.onclick = (e) => {
      if (e.target === overlay) close();
    };
  };

  Qrew.views.office.removeStaffPrompt = (userId, name) => {
    QrewUI.confirmDialog({
      title: 'Remove Staff Member?',
      message: `Are you sure you want to remove <strong>${QrewUI.escapeHtml(name)}</strong> from this office?`,
      confirmText: 'Remove Staff',
      confirmClass: 'btn-danger',
      onConfirm: () => {
        if (QrewStore.removeOfficeStaff) {
          QrewStore.removeOfficeStaff(state.currentOfficeId, userId);
        }
        QrewUI.showToast(`Removed "${name}" from office staffs.`, 'info');
        Qrew.views.office.renderStaffs(state.currentOfficeId, state.currentTenantId);
      }
    });
  };
})();
