/**
 * Interface: Office Workspace — Staffs Directory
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

  Qrew.views.office.renderStaffs = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const office = QrewStore.getOfficeById(state.currentOfficeId);
    const allStaff = QrewStore.getOfficeStaff(state.currentOfficeId) || [];

    const statusPool = allStaff.filter(member => {
      const s = (member.status || 'Active').toLowerCase();
      return state.statusFilter === 'active' ? s === 'active' : s !== 'active';
    });

    const filteredStaff = statusPool
      .filter(member => {
        const q = state.searchTerm.toLowerCase();
        if (!q) return true;
        const name = (member.user && member.user.name) ? member.user.name.toLowerCase() : '';
        const email = (member.user && member.user.email) ? member.user.email.toLowerCase() : '';
        const phone = (member.user && member.user.phone) ? member.user.phone.toLowerCase() : '';
        const role = (member.officeRole || '').toLowerCase();
        const dept = (member.department || '').toLowerCase();
        return name.includes(q) || email.includes(q) || phone.includes(q) || role.includes(q) || dept.includes(q);
      })
      .sort((a, b) => {
        const nameA = (a.user && a.user.name) ? a.user.name : '';
        const nameB = (b.user && b.user.name) ? b.user.name : '';
        if (state.sortBy === 'date_asc') return (a.assignedAt || '').localeCompare(b.assignedAt || '');
        if (state.sortBy === 'name_asc') return nameA.localeCompare(nameB);
        return (b.assignedAt || '').localeCompare(a.assignedAt || '');
      });

    const cols = [
      { key: 'id', label: 'Staff ID' },
      { key: 'name', label: 'Staff Name' },
      { key: 'role', label: 'Role' },
      { key: 'department', label: 'Department' },
      { key: 'phone', label: 'Phone' },
      { key: 'date', label: 'Joined' },
      { key: 'action', label: 'Action' }
    ];
    const isVis = (k) => !state.hiddenCols[k];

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

        <!-- Unified Toolbar -->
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
            <span class="ut-count-pill">Showing ${filteredStaff.length} of ${statusPool.length} ${state.statusFilter === 'active' ? 'active' : 'on-leave'} records</span>
            <div class="ut-sort-wrap">
              <span class="ut-sort-label">Sort by:</span>
              <select id="staff-sort-select" class="ut-sort-select">
                <option value="date_desc" ${state.sortBy === 'date_desc' ? 'selected' : ''}>Date (Newest)</option>
                <option value="date_asc" ${state.sortBy === 'date_asc' ? 'selected' : ''}>Date (Oldest)</option>
                <option value="name_asc" ${state.sortBy === 'name_asc' ? 'selected' : ''}>Name (A–Z)</option>
              </select>
            </div>
            <div class="ut-view-wrap">
              <button type="button" class="ut-view-btn" id="staff-view-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
                View
              </button>
              <div class="ut-view-menu" id="staff-view-menu">
                ${cols.filter(c => c.key !== 'action').map(c => `
                  <label class="ut-view-option">
                    <input type="checkbox" class="staff-col-toggle" data-col="${c.key}" ${isVis(c.key) ? 'checked' : ''}>
                    <span>${c.label}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Unified Table Card -->
        <div class="ut-card">
          ${filteredStaff.length === 0 ? `
            <div style="padding: 64px 20px; text-align: center; color: var(--color-text-muted);">
              <p style="font-size: 14px; margin: 0;">No staff members found.</p>
            </div>
          ` : `
            <div class="ut-table-wrap">
              <table class="ut-table">
                <thead>
                  <tr>
                    ${isVis('id') ? `<th style="width: 12%;">Staff ID</th>` : ''}
                    ${isVis('name') ? `<th style="width: 21%;">Staff Name</th>` : ''}
                    ${isVis('role') ? `<th style="width: 18%;">Role</th>` : ''}
                    ${isVis('department') ? `<th style="width: 18%;">Department</th>` : ''}
                    ${isVis('phone') ? `<th style="width: 14%;">Phone</th>` : ''}
                    ${isVis('date') ? `<th style="width: 11%;">Joined</th>` : ''}
                    <th style="width: 6%; text-align: center;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredStaff.map((member, idx) => {
                    const user = member.user || {};
                    const name = user.name || 'Unknown User';
                    const phone = user.phone || '—';
                    const code = `STF-${String(idx + 1).padStart(3, '0')}`;
                    return `
                      <tr>
                        ${isVis('id') ? `<td><span class="ut-id-pill">${code}</span></td>` : ''}
                        ${isVis('name') ? `<td style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"><span class="ut-strong">${QrewUI.escapeHtml(name)}</span></td>` : ''}
                        ${isVis('role') ? `<td><span class="ut-cat-pill">${QrewUI.escapeHtml(member.officeRole || 'Office Staff')}</span></td>` : ''}
                        ${isVis('department') ? `<td style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${QrewUI.escapeHtml(member.department || 'General Operations')}</td>` : ''}
                        ${isVis('phone') ? `<td class="ut-date">${QrewUI.escapeHtml(phone)}</td>` : ''}
                        ${isVis('date') ? `<td class="ut-date">${formatDisplayDate(member.assignedAt)}</td>` : ''}
                        <td style="text-align: center; padding: 10px;">
                          <button class="btn btn-secondary btn-icon btn-danger-light" style="padding: 5px 7px; font-size: 11px; border: none; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="Qrew.views.office.removeStaffPrompt('${member.userId}', '${QrewUI.escapeHtml(name)}')" title="Remove Staff">
                            ${QrewUI.getIcon('trash')}
                          </button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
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
        Qrew.views.office.renderStaffs(state.currentOfficeId, state.currentTenantId);
        const updatedInput = document.getElementById('staff-search-input');
        if (updatedInput) {
          updatedInput.focus();
          updatedInput.setSelectionRange(updatedInput.value.length, updatedInput.value.length);
        }
      };
    }

    const sortSelect = document.getElementById('staff-sort-select');
    if (sortSelect) {
      sortSelect.onchange = (e) => {
        state.sortBy = e.target.value;
        Qrew.views.office.renderStaffs(state.currentOfficeId, state.currentTenantId);
      };
    }

    const viewBtn = document.getElementById('staff-view-btn');
    const viewMenu = document.getElementById('staff-view-menu');
    if (viewBtn && viewMenu) {
      viewBtn.onclick = (e) => {
        e.stopPropagation();
        viewMenu.classList.toggle('open');
      };
      document.addEventListener('click', () => viewMenu.classList.remove('open'), { once: true });
      viewMenu.onclick = (e) => e.stopPropagation();
    }

    document.querySelectorAll('.staff-col-toggle').forEach(cb => {
      cb.onchange = () => {
        state.hiddenCols[cb.dataset.col] = !cb.checked;
        Qrew.views.office.renderStaffs(state.currentOfficeId, state.currentTenantId);
      };
    });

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
