/**
 * Interface: Office Workspace — Staffs Directory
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
    } else if (s === 'on leave') {
      return `<span class="badge badge-pending"><span class="badge-dot"></span>On Leave</span>`;
    }
    return `<span class="badge badge-expired"><span class="badge-dot"></span>${QrewUI.escapeHtml(status || 'Inactive')}</span>`;
  };

  Qrew.views.office.renderStaffs = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const office = QrewStore.getOfficeById(state.currentOfficeId);
    const allStaff = QrewStore.getOfficeStaff(state.currentOfficeId) || [];

    const filteredStaff = allStaff.filter(member => {
      const name = (member.user && member.user.name) ? member.user.name.toLowerCase() : '';
      const email = (member.user && member.user.email) ? member.user.email.toLowerCase() : '';
      const role = (member.officeRole || '').toLowerCase();
      const dept = (member.department || '').toLowerCase();
      const status = (member.status || 'Active').toLowerCase();

      const matchesSearch = !state.searchTerm ||
        name.includes(state.searchTerm.toLowerCase()) ||
        email.includes(state.searchTerm.toLowerCase()) ||
        role.includes(state.searchTerm.toLowerCase()) ||
        dept.includes(state.searchTerm.toLowerCase());

      const matchesStatus = state.statusFilter === 'all' ||
        (state.statusFilter === 'active' && status === 'active') ||
        (state.statusFilter === 'leave' && status !== 'active');

      return matchesSearch && matchesStatus;
    });

    const activeCount = allStaff.filter(m => (m.status || 'Active').toLowerCase() === 'active').length;
    const leaveCount = allStaff.length - activeCount;

    Qrew.dom.mainContent.innerHTML = `
      <div class="staffs-dashboard" style="max-width: 1200px; margin: 0 auto; padding: 4px 0 32px 0;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
          <div>
            <h1 class="page-title" style="font-size: 26px; font-weight: 700; color: var(--color-text-primary); margin: 0 0 6px 0;">
              Staffs
            </h1>
            <p style="font-size: 14px; color: var(--color-text-muted); margin: 0;">
              ${QrewUI.escapeHtml(office ? office.name : 'Office')} personnel directory, roles, and department assignments.
            </p>
          </div>

          <div style="display: flex; align-items: center; gap: 12px;">
            <button class="btn" id="btn-add-office-staff" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--shadow-xs);">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Staff
            </button>
          </div>
        </div>

        <!-- Toolbar: Filter Pills & Search -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; flex-wrap: wrap; gap: 12px;">
          <div style="display: inline-flex; background: var(--color-surface, #F1F5F9); padding: 4px; border-radius: 8px; border: 1px solid var(--color-border-subtle, #E2E8F0);">
            <button class="staff-filter-pill" data-filter="all" style="padding: 6px 14px; font-size: 13px; border: none; cursor: pointer; border-radius: 6px; ${state.statusFilter === 'all' ? 'background: #FFFFFF; color: var(--color-text-primary); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: var(--color-text-muted); font-weight: 500;'}">
              All (${allStaff.length})
            </button>
            <button class="staff-filter-pill" data-filter="active" style="padding: 6px 14px; font-size: 13px; border: none; cursor: pointer; border-radius: 6px; ${state.statusFilter === 'active' ? 'background: #FFFFFF; color: var(--color-text-primary); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: var(--color-text-muted); font-weight: 500;'}">
              Active (${activeCount})
            </button>
            <button class="staff-filter-pill" data-filter="leave" style="padding: 6px 14px; font-size: 13px; border: none; cursor: pointer; border-radius: 6px; ${state.statusFilter === 'leave' ? 'background: #FFFFFF; color: var(--color-text-primary); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: var(--color-text-muted); font-weight: 500;'}">
              On Leave (${leaveCount})
            </button>
          </div>

          <div style="position: relative; min-width: 260px;">
            <input type="text" id="staff-search-input" class="form-input" value="${QrewUI.escapeHtml(state.searchTerm)}" placeholder="Search staff by name, role, or department..." style="padding-left: 12px; font-size: 13px;">
          </div>
        </div>

        <!-- Staff Table Card -->
        <div class="card" style="background: var(--color-surface-white, #FFFFFF); border: 1px solid var(--color-border, #E2E8F0); border-radius: var(--radius-md, 8px); overflow: hidden; box-shadow: var(--shadow-xs);">
          ${filteredStaff.length === 0 ? `
            <div style="padding: 80px 20px; text-align: center; color: var(--color-text-muted);">
              <p style="font-size: 14px; margin: 0;">No staff members found.</p>
            </div>
          ` : `
            <div class="table-responsive" style="overflow-x: auto; width: 100%;">
              <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 13px; table-layout: fixed; min-width: 940px;">
                <thead>
                  <tr style="border-bottom: 1px solid var(--color-border, #E2E8F0); background: var(--color-surface, #F8FAFC); font-size: 11px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; color: var(--color-text-muted);">
                    <th style="padding: 12px 16px; width: 24%; text-align: center;">Staff Member</th>
                    <th style="padding: 12px 16px; width: 18%; text-align: center;">Role</th>
                    <th style="padding: 12px 16px; width: 18%; text-align: center;">Department</th>
                    <th style="padding: 12px 16px; width: 15%; text-align: center;">Phone</th>
                    <th style="padding: 12px 16px; width: 10%; text-align: center;">Status</th>
                    <th style="padding: 12px 16px; width: 9%; text-align: center;">Joined</th>
                    <th style="padding: 12px 10px; width: 6%; text-align: center;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredStaff.map(member => {
                    const user = member.user || {};
                    const name = user.name || 'Unknown User';
                    const email = user.email || '';
                    const phone = user.phone || '—';
                    return `
                      <tr style="border-bottom: 1px solid var(--color-border-subtle, #F1F5F9); transition: background 0.15s ease;" onmouseover="this.style.backgroundColor='var(--color-surface)'" onmouseout="this.style.backgroundColor='transparent'">
                        <!-- 1. Staff Member -->
                        <td style="padding: 14px 16px; vertical-align: middle; overflow: hidden; text-align: left;">
                          <div style="display: flex; align-items: center; justify-content: flex-start; gap: 10px;">
                            <div style="width: 30px; height: 30px; border-radius: 50%; background: var(--color-surface); border: 1px solid var(--color-border); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: var(--color-text-primary); flex-shrink: 0;">
                              ${name.charAt(0).toUpperCase()}
                            </div>
                            <div style="overflow: hidden; text-align: left;">
                              <div style="font-weight: 600; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${QrewUI.escapeHtml(name)}</div>
                              <div style="font-size: 11px; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${QrewUI.escapeHtml(email)}</div>
                            </div>
                          </div>
                        </td>

                        <!-- 2. Role -->
                        <td style="padding: 14px 16px; vertical-align: middle; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                          <span class="badge-role office" style="font-size: 11px; padding: 4px 10px; border-radius: 4px; background: var(--color-surface); border: 1px solid var(--color-border); display: inline-block;">
                            ${QrewUI.escapeHtml(member.officeRole || 'Office Staff')}
                          </span>
                        </td>

                        <!-- 3. Department -->
                        <td style="padding: 14px 16px; vertical-align: middle; text-align: left; color: var(--color-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                          ${QrewUI.escapeHtml(member.department || 'General Operations')}
                        </td>

                        <!-- 4. Phone -->
                        <td style="padding: 14px 16px; vertical-align: middle; text-align: left; color: var(--color-text-muted); font-size: 12px; white-space: nowrap;">
                          ${QrewUI.escapeHtml(phone)}
                        </td>

                        <!-- 5. Status -->
                        <td style="padding: 14px 16px; vertical-align: middle; text-align: left; white-space: nowrap;">
                          ${getStatusBadge(member.status)}
                        </td>

                        <!-- 6. Joined -->
                        <td style="padding: 14px 16px; vertical-align: middle; text-align: left; color: var(--color-text-muted); font-size: 12px; white-space: nowrap;">
                          ${QrewUI.escapeHtml(member.assignedAt || '—')}
                        </td>

                        <!-- 7. Action -->
                        <td style="padding: 14px 10px; vertical-align: middle; text-align: center;">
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
