/**
 * Interface: Office Workspace — Files Dashboard
 * Uses Unified Table Format with live search, reference Sort & View popovers,
 * split-click File/Client/Expense-history modals, and green hover underlines.
 */
(() => {
  const Qrew = window.Qrew;

  if (!Qrew.views.office) {
    Qrew.views.office = {};
  }

  const state = {
    statusFilter: 'active', // 'active' | 'archived'
    viewMode: 'list', // 'list' | 'board' | 'tree' | 'folder'
    groupBy: 'date', // 'date' | 'client' | 'status'
    treeExpanded: {}, // map of group key -> boolean
    folderPath: [], // breadcrumb segments
    searchTerm: '',
    sortBy: 'date_desc',
    hiddenCols: {},
    colFilters: {},
    currentOfficeId: null,
    currentTenantId: null
  };

  const CHECK_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const CHEVRON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  const CHEVRON_RIGHT_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
  const SLIDERS_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`;
  const FILE_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
  const LIST_VIEW_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`;
  const BOARD_VIEW_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="5" height="18" rx="1"/><rect x="10" y="3" width="5" height="12" rx="1"/><rect x="17" y="3" width="4" height="15" rx="1"/></svg>`;
  const TREE_VIEW_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`;
  const FOLDER_VIEW_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;
  const FOLDER_BLUE_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;
  const FOLDER_MUTED_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;

  const GROUP_OPTIONS = [
    { key: 'date', label: 'Created Date' },
    { key: 'client', label: 'Client' },
    { key: 'status', label: 'Status' }
  ];

  const SORT_OPTIONS = [
    { key: 'date_desc', label: 'Created (Newest)' },
    { key: 'date_asc', label: 'Created (Oldest)' },
    { key: 'name_asc', label: 'Name (A-Z)' },
    { key: 'name_desc', label: 'Name (Z-A)' },
    { key: 'client_asc', label: 'Client (A-Z)' },
    { key: 'client_desc', label: 'Client (Z-A)' },
    { key: 'status_asc', label: 'Status (A-Z)' },
    { key: 'status_desc', label: 'Status (Z-A)' },
    { key: 'expenses_asc', label: 'Total Expenses (Lowest)' },
    { key: 'expenses_desc', label: 'Total Expenses (Highest)' }
  ];

  const COLS = [
    { key: 'name', label: 'Name' },
    { key: 'client', label: 'Client' },
    { key: 'status', label: 'Status' },
    { key: 'expenses', label: 'Total Expenses' },
    { key: 'date', label: 'Created At' },
    { key: 'action', label: 'Actions' }
  ];

  const formatMoney = (amount) => {
    const num = Number(amount || 0);
    return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '—';
    const raw = String(dateStr).trim();
    const ymd = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
    const d = ymd ? new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3])) : new Date(raw);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatElapsedDuration = (startDateStr, endDateStr = null) => {
    const start = startDateStr ? new Date(startDateStr) : null;
    if (!start || isNaN(start.getTime())) return '1m';
    const end = endDateStr ? new Date(endDateStr) : new Date();
    const diffMs = Math.max(60000, end.getTime() - start.getTime());
    const totalMins = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMins / (60 * 24));
    const hours = Math.floor((totalMins % (60 * 24)) / 60);
    const mins = totalMins % 60;
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  const getDateParts = (dateStr) => {
    const d = dateStr ? new Date(dateStr) : null;
    if (!d || isNaN(d.getTime())) {
      return { year: '2026', month: 'Unknown', shortDate: '—' };
    }
    return {
      year: String(d.getFullYear()),
      month: d.toLocaleDateString('en-US', { month: 'long' }),
      shortDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
  };

  const renderStatusBadges = (status, hlText = null) => {
    const label = hlText || QrewUI.escapeHtml(status || 'Created');
    const isCompleted = String(status || '').trim().toLowerCase() === 'completed';
    return `
      <span style="display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap;">
        <span class="ut-cat-pill">${label}</span>
        ${isCompleted ? `
          <span style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 9px; font-size: 11.5px; font-weight: 600; color: #059669; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 999px;">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>
            Terminated
          </span>
        ` : ''}
      </span>
    `;
  };

  const getFileExpensesList = (file, officeId = state.currentOfficeId) => {
    if (!file) return [];
    const oid = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const allExpenses = QrewStore.getOfficeExpenses(oid) || [];
    const code = (file.fileCode || '').trim().toLowerCase();
    const title = (file.title || '').trim().toLowerCase();
    return allExpenses.filter(exp => {
      const fp = (exp.fileProject || '').trim().toLowerCase();
      if (!fp) return false;
      if (code && (fp === code || fp.startsWith(code))) return true;
      if (title && fp === title) return true;
      return false;
    });
  };

  const getFileTotalExpenses = (file, officeId = state.currentOfficeId) => {
    return getFileExpensesList(file, officeId).reduce((sum, e) => sum + Number(e.amount || 0), 0);
  };

  const getFilteredData = () => {
    const allFiles = QrewStore.getOperationalFiles(state.currentOfficeId) || [];
    const pool = allFiles.filter(f => {
      const isArchived = !!f.archived || String(f.status || '').toLowerCase() === 'archived';
      return state.statusFilter === 'archived' ? isArchived : !isArchived;
    });

    const q = (state.searchTerm || '').trim().toLowerCase();
    const filtered = pool
      .map(file => {
        const totalExp = getFileTotalExpenses(file);
        const totalExpStr = formatMoney(totalExp);
        const createdRaw = file.createdAt || file.eta || '';
        const dispDate = formatDisplayDate(createdRaw);
        return {
          ...file,
          _displayName: file.title || file.fileCode || 'Untitled File',
          _client: file.clientName || '—',
          _status: file.status || 'Created',
          _totalExp: totalExp,
          _totalExpStr: totalExpStr,
          _createdRaw: createdRaw,
          _dispDate: dispDate
        };
      })
      .filter(file => {
        const colVals = {
          name: file._displayName,
          client: file._client,
          status: file._status,
          expenses: file._totalExpStr,
          date: file._dispDate
        };
        if (!QrewUI.tableFilter.matches(colVals, state.colFilters)) return false;
        if (!q) return true;
        return file._displayName.toLowerCase().includes(q) ||
          (file.fileCode || '').toLowerCase().includes(q) ||
          file._client.toLowerCase().includes(q) ||
          file._status.toLowerCase().includes(q) ||
          file._totalExpStr.toLowerCase().includes(q) ||
          String(file._totalExp).includes(q) ||
          file._dispDate.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        switch (state.sortBy) {
          case 'date_asc': return String(a._createdRaw || '').localeCompare(String(b._createdRaw || ''));
          case 'name_asc': return a._displayName.localeCompare(b._displayName);
          case 'name_desc': return b._displayName.localeCompare(a._displayName);
          case 'client_asc': return a._client.localeCompare(b._client);
          case 'client_desc': return b._client.localeCompare(a._client);
          case 'status_asc': return a._status.localeCompare(b._status);
          case 'status_desc': return b._status.localeCompare(a._status);
          case 'expenses_asc': return (a._totalExp || 0) - (b._totalExp || 0);
          case 'expenses_desc': return (b._totalExp || 0) - (a._totalExp || 0);
          default: return String(b._createdRaw || '').localeCompare(String(a._createdRaw || ''));
        }
      });

    return { pool, filtered };
  };

  const renderFilesListTable = (filteredFiles, showTerminated = true, enableFilterBindings = true) => {
    const isVis = (k) => !state.hiddenCols[k];
    const tf = QrewUI.tableFilter;
    const cf = state.colFilters;
    const hl = (val, col) => enableFilterBindings
      ? tf.highlightMatch(val, (cf[col] && !cf[col].exclude && cf[col].value) ? cf[col].value : state.searchTerm)
      : QrewUI.escapeHtml(val);
    const cellCls = (col) => enableFilterBindings ? `ut-cell-clickable${cf[col] && cf[col].value ? ' ut-cell-selected' : ''}` : '';

    return `
      <div class="ut-table-wrap">
        <table class="ut-table">
          <thead>
            <tr>
              ${isVis('name') ? (enableFilterBindings ? tf.renderTh('Name', 'name', cf, 'width: 28%;', 'file') : `<th style="width: 28%;">Name</th>`) : ''}
              ${isVis('client') ? (enableFilterBindings ? tf.renderTh('Client', 'client', cf, 'width: 20%;', 'file') : `<th style="width: 20%;">Client</th>`) : ''}
              ${isVis('status') ? (enableFilterBindings ? tf.renderTh('Status', 'status', cf, 'width: 16%;', 'file') : `<th style="width: 16%;">Status</th>`) : ''}
              ${isVis('expenses') ? (enableFilterBindings ? tf.renderTh('Total Expenses', 'expenses', cf, 'width: 14%;', 'file') : `<th style="width: 14%;">Total Expenses</th>`) : ''}
              ${isVis('date') ? (enableFilterBindings ? tf.renderTh('Created At', 'date', cf, 'width: 13%;', 'file') : `<th style="width: 13%;">Created At</th>`) : ''}
              ${isVis('action') ? `<th style="width: 9%; text-align: right;">Actions</th>` : ''}
            </tr>
          </thead>
          <tbody>
            ${filteredFiles.length === 0 ? `
              <tr><td colspan="6" style="padding: 48px 20px; text-align: center; color: var(--color-text-muted);">No matching files found.</td></tr>
            ` : filteredFiles.map(file => {
              return `
                <tr>
                  ${isVis('name') ? `
                    <td class="${cellCls('name')}" data-filter-col="name" data-filter-val="${QrewUI.escapeHtml(file._displayName)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                      <span style="display: inline-flex; align-items: center; gap: 8px; max-width: 100%;">
                        ${FILE_ICON_SVG}
                        <span class="ut-strong file-detail-link" style="cursor: pointer; display: inline-block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" onclick="event.stopPropagation(); Qrew.views.office.openFileDetailModal('${QrewUI.escapeHtml(file.id)}')" title="Open file details">${hl(file._displayName, 'name')}</span>
                      </span>
                    </td>
                  ` : ''}
                  ${isVis('client') ? `
                    <td class="${cellCls('client')}" data-filter-col="client" data-filter-val="${QrewUI.escapeHtml(file._client)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                      <span class="file-client-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openFileClientModal('${QrewUI.escapeHtml(file._client)}')" title="View client files">${hl(file._client, 'client')}</span>
                    </td>
                  ` : ''}
                  ${isVis('status') ? `
                    <td class="${cellCls('status')}" data-filter-col="status" data-filter-val="${QrewUI.escapeHtml(file._status)}">
                      ${showTerminated ? renderStatusBadges(file._status, hl(file._status, 'status')) : `<span class="ut-cat-pill">${hl(file._status, 'status')}</span>`}
                    </td>
                  ` : ''}
                  ${isVis('expenses') ? `
                    <td class="ut-amount ${cellCls('expenses')}" data-filter-col="expenses" data-filter-val="${QrewUI.escapeHtml(file._totalExpStr)}">
                      <span class="file-expense-link" style="cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openFileExpensesModal('${QrewUI.escapeHtml(file.id)}')" title="View expense transactions">${hl(file._totalExpStr, 'expenses')}</span>
                    </td>
                  ` : ''}
                  ${isVis('date') ? `
                    <td class="ut-date ${cellCls('date')}" data-filter-col="date" data-filter-val="${QrewUI.escapeHtml(file._dispDate)}">${hl(file._dispDate, 'date')}</td>
                  ` : ''}
                  ${isVis('action') ? `
                    <td style="text-align: right; padding: 10px 12px; white-space: nowrap;">
                      ${state.statusFilter !== 'archived' ? `
                        <button type="button" class="btn btn-secondary btn-icon" style="padding: 5px 7px; font-size: 11px; border: none; background: transparent; color: #64748B; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="event.stopPropagation(); Qrew.views.office.openEditFileModal('${QrewUI.escapeHtml(file.id)}')" title="Edit File">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                      ` : ''}
                      ${state.statusFilter === 'archived' ? `
                        <button type="button" class="btn btn-secondary btn-icon" style="padding: 5px 7px; font-size: 11px; border: none; background: transparent; color: #059669; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="event.stopPropagation(); Qrew.views.office.unarchiveFileDirect('${QrewUI.escapeHtml(file.id)}')" title="Unarchive File">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                        </button>
                      ` : ''}
                      <button type="button" class="btn btn-secondary btn-icon btn-danger-light" style="padding: 5px 7px; font-size: 11px; border: none; background: transparent; color: #64748B; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="event.stopPropagation(); ${state.statusFilter === 'archived' ? `Qrew.views.office.archiveFilePrompt('${QrewUI.escapeHtml(file.id)}', '${QrewUI.escapeHtml(file._displayName)}')` : `Qrew.views.office.archiveFileDirect('${QrewUI.escapeHtml(file.id)}')`}" title="${state.statusFilter === 'archived' ? 'Delete File' : 'Archive File'}">
                        ${state.statusFilter === 'archived' ? QrewUI.getIcon('trash') : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>'}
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

  const renderBoardView = (filteredFiles) => {
    const columns = ['Created', 'Completed'];
    const dotColor = (status) => status.toLowerCase() === 'completed' ? '#10B981' : '#6366F1';

    return `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; padding: 16px; background: var(--color-surface, #F8FAFC); align-items: start;">
        ${columns.map(colStatus => {
          const isCompletedCol = colStatus.toLowerCase() === 'completed';
          const colFiles = filteredFiles.filter(f => {
            const isFileCompleted = String(f._status || '').trim().toLowerCase() === 'completed';
            return isCompletedCol ? isFileCompleted : !isFileCompleted;
          });
          return `
            <div style="background: var(--color-surface-white, #FFFFFF); border: 1px solid var(--color-border, #E2E8F0); border-radius: 12px; padding: 14px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: ${dotColor(colStatus)}; display: inline-block;"></span>
                  <span style="font-size: 13.5px; font-weight: 700; color: var(--color-text-primary, #0F172A);">${QrewUI.escapeHtml(colStatus)}</span>
                  ${isCompletedCol ? `<span style="font-size: 11px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 7px; border-radius: 6px;">Terminal</span>` : ''}
                </div>
                <span style="font-size: 11.5px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 8px; border-radius: 999px;">${colFiles.length}</span>
              </div>

              <div style="display: flex; flex-direction: column; gap: 10px;">
                ${colFiles.length === 0 ? `
                  <div style="padding: 48px 12px; text-align: center; font-size: 12.5px; color: #94A3B8; border: 1px dashed #E2E8F0; border-radius: 10px;">No files in this stage</div>
                ` : colFiles.map(file => {
                  const parts = getDateParts(file._createdRaw);
                  return `
                    <div style="border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; padding: 14px; background: var(--color-surface-white, #FFFFFF); box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);">
                      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                        <span style="font-size: 10.5px; font-weight: 700; letter-spacing: 0.5px; color: #475569; background: #F1F5F9; border: 1px solid #E2E8F0; padding: 2px 8px; border-radius: 999px;">FILE</span>
                        <div class="ut-dropdown-wrap">
                          <button type="button" class="board-card-menu-btn" style="background: none; border: none; color: #64748B; cursor: pointer; font-size: 16px; line-height: 1; padding: 3px 6px; border-radius: 6px;" title="File actions">&#8942;</button>
                          <div class="ut-dropdown-menu board-card-menu" style="min-width: 170px; z-index: 60;">
                            <button type="button" class="ut-dropdown-item" onclick="event.stopPropagation(); document.querySelectorAll('.ut-dropdown-menu.open').forEach(m=>m.classList.remove('open')); Qrew.views.office.openFileDetailModal('${QrewUI.escapeHtml(file.id)}')" style="justify-content: flex-start; gap: 9px;">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                              <span>View Details</span>
                            </button>
                            ${state.statusFilter !== 'archived' ? `
                              <button type="button" class="ut-dropdown-item" onclick="event.stopPropagation(); document.querySelectorAll('.ut-dropdown-menu.open').forEach(m=>m.classList.remove('open')); Qrew.views.office.openEditFileModal('${QrewUI.escapeHtml(file.id)}')" style="justify-content: flex-start; gap: 9px;">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                <span>Edit File</span>
                              </button>
                            ` : ''}
                            <button type="button" class="ut-dropdown-item" onclick="event.stopPropagation(); document.querySelectorAll('.ut-dropdown-menu.open').forEach(m=>m.classList.remove('open')); Qrew.views.office.openFileClientModal('${QrewUI.escapeHtml(file._client)}')" style="justify-content: flex-start; gap: 9px;">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
                              <span>View Client</span>
                            </button>
                            ${state.statusFilter === 'archived' ? `
                              <button type="button" class="ut-dropdown-item" onclick="event.stopPropagation(); document.querySelectorAll('.ut-dropdown-menu.open').forEach(m=>m.classList.remove('open')); Qrew.views.office.unarchiveFileDirect('${QrewUI.escapeHtml(file.id)}')" style="justify-content: flex-start; gap: 9px; color: #059669;">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                                <span>Unarchive</span>
                              </button>
                            ` : `
                              <button type="button" class="ut-dropdown-item" onclick="event.stopPropagation(); document.querySelectorAll('.ut-dropdown-menu.open').forEach(m=>m.classList.remove('open')); Qrew.views.office.archiveFileDirect('${QrewUI.escapeHtml(file.id)}')" style="justify-content: flex-start; gap: 9px;">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
                                <span>Archive</span>
                              </button>
                            `}
                          </div>
                        </div>
                      </div>
                      <div style="margin-bottom: 10px;">
                        <span class="ut-strong file-detail-link" style="font-size: 14.5px; cursor: pointer; display: inline-block;" onclick="event.stopPropagation(); Qrew.views.office.openFileDetailModal('${QrewUI.escapeHtml(file.id)}')">${QrewUI.escapeHtml(file._displayName)}</span>
                      </div>
                      <div style="display: flex; align-items: center; gap: 10px; font-size: 12px; color: #64748B; flex-wrap: wrap;">
                        <span style="display: inline-flex; align-items: center; gap: 4px; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 2px 7px; border-radius: 6px;">
                          <span class="file-client-link" style="cursor: pointer; color: #334155; font-weight: 500;" onclick="event.stopPropagation(); Qrew.views.office.openFileClientModal('${QrewUI.escapeHtml(file._client)}')">${QrewUI.escapeHtml(file._client)}</span>
                        </span>
                        <span>${QrewUI.escapeHtml(parts.shortDate)}</span>
                      </div>
                      <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid #F1F5F9; display: flex; align-items: center; justify-content: space-between; font-size: 12.5px;">
                        <span style="color: #64748B;">Expenses:</span>
                        <span class="ut-amount file-expense-link" style="cursor: pointer; font-weight: 700;" onclick="event.stopPropagation(); Qrew.views.office.openFileExpensesModal('${QrewUI.escapeHtml(file.id)}')">${QrewUI.escapeHtml(file._totalExpStr)}</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  };

  const renderTreeView = (filteredFiles) => {
    if (filteredFiles.length === 0) {
      return `<div style="padding: 48px 20px; text-align: center; color: var(--color-text-muted);">No matching files found.</div>`;
    }

    if (state.groupBy === 'date') {
      const yearsMap = new Map();
      filteredFiles.forEach(file => {
        const { year, month } = getDateParts(file._createdRaw);
        if (!yearsMap.has(year)) yearsMap.set(year, new Map());
        const monthsMap = yearsMap.get(year);
        if (!monthsMap.has(month)) monthsMap.set(month, []);
        monthsMap.get(month).push(file);
      });

      return `
        <div style="padding: 16px; display: flex; flex-direction: column; gap: 12px;">
          ${Array.from(yearsMap.entries()).map(([year, monthsMap]) => {
            const yearKey = `y:${year}`;
            const isYearOpen = !!state.treeExpanded[yearKey];
            const yearCount = Array.from(monthsMap.values()).reduce((s, arr) => s + arr.length, 0);
            return `
              <div style="border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; background: var(--color-surface-white, #FFFFFF); overflow: hidden;">
                <button type="button" class="tree-toggle-btn" data-tree-key="${QrewUI.escapeHtml(yearKey)}" style="width: 100%; display: flex; align-items: center; gap: 10px; padding: 13px 16px; background: none; border: none; cursor: pointer; text-align: left;">
                  <span style="color: #64748B; display: inline-flex;">${isYearOpen ? CHEVRON_SVG : CHEVRON_RIGHT_SVG}</span>
                  ${FOLDER_BLUE_SVG}
                  <span style="font-size: 15px; font-weight: 700; color: var(--color-text-primary, #0F172A);">${QrewUI.escapeHtml(year)}</span>
                  <span style="font-size: 11.5px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 9px; border-radius: 999px;">${yearCount} ${yearCount === 1 ? 'file' : 'files'}</span>
                </button>
                ${isYearOpen ? `
                  <div style="padding: 4px 16px 16px 32px; display: flex; flex-direction: column; gap: 10px;">
                    ${Array.from(monthsMap.entries()).map(([month, mFiles]) => {
                      const monthKey = `y:${year}:m:${month}`;
                      const isMonthOpen = !!state.treeExpanded[monthKey];
                      return `
                        <div style="border-left: 1px solid #E2E8F0; padding-left: 16px;">
                          <button type="button" class="tree-toggle-btn" data-tree-key="${QrewUI.escapeHtml(monthKey)}" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 8px; background: none; border: none; cursor: pointer; text-align: left; border-radius: 6px;">
                            ${FOLDER_MUTED_SVG}
                            <span style="font-size: 13.5px; font-weight: 600; color: var(--color-text-secondary, #334155);">${QrewUI.escapeHtml(month)}</span>
                            <span style="font-size: 12px; color: #64748B;">(${mFiles.length})</span>
                          </button>
                          ${isMonthOpen ? `
                            <div style="margin-top: 8px; border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
                              ${renderFilesListTable(mFiles, false, false)}
                            </div>
                          ` : ''}
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    const groupsMap = new Map();
    filteredFiles.forEach(file => {
      const grp = state.groupBy === 'client' ? file._client : file._status;
      if (!groupsMap.has(grp)) groupsMap.set(grp, []);
      groupsMap.get(grp).push(file);
    });

    return `
      <div style="padding: 16px; display: flex; flex-direction: column; gap: 12px;">
        ${Array.from(groupsMap.entries()).map(([grp, gFiles]) => {
          const key = `g:${state.groupBy}:${grp}`;
          const isOpen = !!state.treeExpanded[key];
          return `
            <div style="border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; background: var(--color-surface-white, #FFFFFF); overflow: hidden;">
              <button type="button" class="tree-toggle-btn" data-tree-key="${QrewUI.escapeHtml(key)}" style="width: 100%; display: flex; align-items: center; gap: 10px; padding: 13px 16px; background: none; border: none; cursor: pointer; text-align: left;">
                <span style="color: #64748B; display: inline-flex;">${isOpen ? CHEVRON_SVG : CHEVRON_RIGHT_SVG}</span>
                ${FOLDER_BLUE_SVG}
                <span style="font-size: 15px; font-weight: 700; color: var(--color-text-primary, #0F172A);">${QrewUI.escapeHtml(grp)}</span>
                <span style="font-size: 11.5px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 9px; border-radius: 999px;">${gFiles.length} ${gFiles.length === 1 ? 'file' : 'files'}</span>
              </button>
              ${isOpen ? `
                <div style="padding: 0 16px 16px 16px;">
                  <div style="border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
                    ${renderFilesListTable(gFiles, false, false)}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  };

  const renderFolderView = (filteredFiles) => {
    const path = Array.isArray(state.folderPath) ? state.folderPath : [];

    const renderBreadcrumb = () => `
      <div style="display: flex; align-items: center; gap: 8px; padding: 10px 14px; margin: 14px 16px 12px 16px; border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; background: var(--color-surface, #F8FAFC); flex-wrap: wrap;">
        <button type="button" class="folder-nav-btn" data-folder-step="back" ${path.length === 0 ? 'disabled' : ''} style="background: none; border: none; color: ${path.length === 0 ? '#CBD5E1' : '#475569'}; cursor: ${path.length === 0 ? 'default' : 'pointer'}; padding: 4px; display: inline-flex; align-items: center;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button type="button" class="folder-nav-btn" data-folder-depth="0" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 6px; border: none; background: ${path.length === 0 ? '#FFFFFF' : 'transparent'}; color: ${path.length === 0 ? '#0F172A' : '#059669'}; font-size: 13px; font-weight: 600; cursor: pointer;">
          ${FOLDER_MUTED_SVG}
          <span>Files</span>
        </button>
        ${path.map((seg, idx) => {
          const isLast = idx === path.length - 1;
          return `
            <span style="color: #94A3B8; font-size: 12px;">&rsaquo;</span>
            <button type="button" class="folder-nav-btn" data-folder-depth="${idx + 1}" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 6px; border: ${isLast ? '1px solid #E2E8F0' : 'none'}; background: ${isLast ? '#FFFFFF' : 'transparent'}; color: ${isLast ? '#0F172A' : '#3B82F6'}; font-size: 13px; font-weight: 600; cursor: pointer;">
              ${idx === 0 && state.groupBy === 'date' ? FOLDER_BLUE_SVG : FOLDER_MUTED_SVG}
              <span>${QrewUI.escapeHtml(seg)}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    if (state.groupBy === 'date') {
      if (path.length === 0) {
        const yearsMap = new Map();
        filteredFiles.forEach(f => {
          const { year } = getDateParts(f._createdRaw);
          yearsMap.set(year, (yearsMap.get(year) || 0) + 1);
        });
        return `
          ${renderBreadcrumb()}
          <div style="padding: 4px 16px 16px 16px; display: flex; flex-direction: column; gap: 10px;">
            ${yearsMap.size === 0 ? `<div style="padding: 36px; text-align: center; color: #64748B;">No folders found.</div>` :
              Array.from(yearsMap.entries()).map(([year, count]) => `
                <button type="button" class="folder-nav-btn" data-folder-push="${QrewUI.escapeHtml(year)}" style="display: flex; align-items: center; justify-content: space-between; padding: 13px 16px; border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; background: var(--color-surface-white, #FFFFFF); cursor: pointer; text-align: left;">
                  <span style="display: inline-flex; align-items: center; gap: 10px;">
                    ${FOLDER_BLUE_SVG}
                    <span style="font-size: 14.5px; font-weight: 600; color: var(--color-text-primary, #0F172A);">${QrewUI.escapeHtml(year)}</span>
                  </span>
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 10px; border-radius: 999px;">${count} ${count === 1 ? 'file' : 'files'}</span>
                </button>
              `).join('')}
          </div>
        `;
      }

      if (path.length === 1) {
        const targetYear = path[0];
        const monthsMap = new Map();
        filteredFiles.forEach(f => {
          const { year, month } = getDateParts(f._createdRaw);
          if (year === targetYear) {
            monthsMap.set(month, (monthsMap.get(month) || 0) + 1);
          }
        });
        return `
          ${renderBreadcrumb()}
          <div style="padding: 4px 16px 16px 16px; display: flex; flex-direction: column; gap: 10px;">
            ${monthsMap.size === 0 ? `<div style="padding: 36px; text-align: center; color: #64748B;">No folders found.</div>` :
              Array.from(monthsMap.entries()).map(([month, count]) => `
                <button type="button" class="folder-nav-btn" data-folder-push="${QrewUI.escapeHtml(month)}" style="display: flex; align-items: center; justify-content: space-between; padding: 13px 16px; border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; background: var(--color-surface-white, #FFFFFF); cursor: pointer; text-align: left;">
                  <span style="display: inline-flex; align-items: center; gap: 10px;">
                    ${FOLDER_MUTED_SVG}
                    <span style="font-size: 14.5px; font-weight: 600; color: var(--color-text-primary, #0F172A);">${QrewUI.escapeHtml(month)}</span>
                  </span>
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 10px; border-radius: 999px;">${count} ${count === 1 ? 'file' : 'files'}</span>
                </button>
              `).join('')}
          </div>
        `;
      }

      const [targetYear, targetMonth] = path;
      const leafFiles = filteredFiles.filter(f => {
        const { year, month } = getDateParts(f._createdRaw);
        return year === targetYear && month === targetMonth;
      });
      return `
        ${renderBreadcrumb()}
        <div style="padding: 0 16px 16px 16px;">
          <div style="border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
            ${renderFilesListTable(leafFiles, true, false)}
          </div>
        </div>
      `;
    }

    if (path.length === 0) {
      const groupsMap = new Map();
      filteredFiles.forEach(f => {
        const grp = state.groupBy === 'client' ? f._client : f._status;
        groupsMap.set(grp, (groupsMap.get(grp) || 0) + 1);
      });
      return `
        ${renderBreadcrumb()}
        <div style="padding: 4px 16px 16px 16px; display: flex; flex-direction: column; gap: 10px;">
          ${groupsMap.size === 0 ? `<div style="padding: 36px; text-align: center; color: #64748B;">No folders found.</div>` :
            Array.from(groupsMap.entries()).map(([grp, count]) => `
              <button type="button" class="folder-nav-btn" data-folder-push="${QrewUI.escapeHtml(grp)}" style="display: flex; align-items: center; justify-content: space-between; padding: 13px 16px; border: 1px solid var(--color-border, #E2E8F0); border-radius: 10px; background: var(--color-surface-white, #FFFFFF); cursor: pointer; text-align: left;">
                <span style="display: inline-flex; align-items: center; gap: 10px;">
                  ${FOLDER_BLUE_SVG}
                  <span style="font-size: 14.5px; font-weight: 600; color: var(--color-text-primary, #0F172A);">${QrewUI.escapeHtml(grp)}</span>
                </span>
                <span style="font-size: 12px; font-weight: 600; color: #64748B; background: #F1F5F9; padding: 2px 10px; border-radius: 999px;">${count} ${count === 1 ? 'file' : 'files'}</span>
              </button>
            `).join('')}
        </div>
      `;
    }

    const targetGrp = path[0];
    const leafFiles = filteredFiles.filter(f => (state.groupBy === 'client' ? f._client : f._status) === targetGrp);
    return `
      ${renderBreadcrumb()}
      <div style="padding: 0 16px 16px 16px;">
        <div style="border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
          ${renderFilesListTable(leafFiles, true, false)}
        </div>
      </div>
    `;
  };

  const renderTableInner = (filteredFiles) => {
    if (state.viewMode === 'board') return renderBoardView(filteredFiles);
    if (state.viewMode === 'tree') return renderTreeView(filteredFiles);
    if (state.viewMode === 'folder') return renderFolderView(filteredFiles);
    return renderFilesListTable(filteredFiles, true, true);
  };

  Qrew.views.office.renderFiles = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const { pool, filtered } = getFilteredData();
    const activeSortLabel = (SORT_OPTIONS.find(o => o.key === state.sortBy) || SORT_OPTIONS[0]).label;
    const activeGroupLabel = (GROUP_OPTIONS.find(o => o.key === state.groupBy) || GROUP_OPTIONS[0]).label;
    const isGroupedView = state.viewMode === 'tree' || state.viewMode === 'folder';

    Qrew.dom.mainContent.innerHTML = `
      <div class="files-dashboard" style="max-width: 1200px; margin: 0 auto; padding: 4px 0 32px 0;">

        <!-- Page Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 16px;">
          <div>
            <h1 class="page-title" style="font-size: 26px; font-weight: 700; color: var(--color-text-primary); margin: 0 0 4px 0;">
              Files Dashboard
            </h1>
            <p style="font-size: 14px; color: var(--color-text-muted); margin: 0;">
              Manage, sort, and organize your files.
            </p>
          </div>

          <button class="btn" id="btn-add-file" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--shadow-xs); cursor: pointer;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add File
          </button>
        </div>

        <!-- Status Filter Tabs: Active | Archived -->
        <div style="margin-bottom: 14px;">
          <div class="ut-tabs" style="display: inline-flex;">
            <button type="button" class="ut-tab file-status-pill ${state.statusFilter === 'active' ? 'active' : ''}" data-status="active">Active</button>
            <button type="button" class="ut-tab file-status-pill ${state.statusFilter === 'archived' ? 'active' : ''}" data-status="archived">Archived</button>
          </div>
        </div>

        <!-- Single-Line Unified Toolbar: View Modes + Search + Count + Sort + View -->
        <div class="ut-toolbar">
          <div class="ut-toolbar-left">
            <div class="ut-tabs">
              <button type="button" class="ut-tab file-view-mode ${state.viewMode === 'list' ? 'active' : ''}" data-mode="list" style="display: inline-flex; align-items: center; gap: 6px;">${LIST_VIEW_SVG}<span>List</span></button>
              <button type="button" class="ut-tab file-view-mode ${state.viewMode === 'board' ? 'active' : ''}" data-mode="board" style="display: inline-flex; align-items: center; gap: 6px;">${BOARD_VIEW_SVG}<span>Board</span></button>
              <button type="button" class="ut-tab file-view-mode ${state.viewMode === 'tree' ? 'active' : ''}" data-mode="tree" style="display: inline-flex; align-items: center; gap: 6px;">${TREE_VIEW_SVG}<span>Tree</span></button>
              <button type="button" class="ut-tab file-view-mode ${state.viewMode === 'folder' ? 'active' : ''}" data-mode="folder" style="display: inline-flex; align-items: center; gap: 6px;">${FOLDER_VIEW_SVG}<span>Folder</span></button>
            </div>
            <div class="ut-search-wrap">
              <span class="ut-search-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </span>
              <input type="text" id="file-search-input" class="ut-search-input" value="${QrewUI.escapeHtml(state.searchTerm)}" placeholder="Search records across all fields...">
            </div>
          </div>

          <div class="ut-toolbar-right">
            <span class="ut-count-pill" id="file-count-pill">Showing ${filtered.length} of ${pool.length} ${state.statusFilter} records</span>
            ${isGroupedView ? `
              <div class="ut-sort-wrap">
                <span class="ut-sort-label">Group by:</span>
                <div class="ut-dropdown-wrap">
                  <button type="button" class="ut-dropdown-trigger" id="file-group-trigger">
                    <span id="file-group-label">${activeGroupLabel}</span>
                    <span class="ut-chevron">${CHEVRON_SVG}</span>
                  </button>
                  <div class="ut-dropdown-menu" id="file-group-menu">
                    ${GROUP_OPTIONS.map(o => `
                      <button type="button" class="ut-dropdown-item file-group-option ${state.groupBy === o.key ? 'active' : ''}" data-group="${o.key}">
                        <span>${o.label}</span>
                        <span class="ut-dropdown-check">${state.groupBy === o.key ? CHECK_SVG : ''}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              </div>
            ` : `
              <div class="ut-sort-wrap">
                <span class="ut-sort-label">Sort by:</span>
                <div class="ut-dropdown-wrap">
                  <button type="button" class="ut-dropdown-trigger" id="file-sort-trigger">
                    <span id="file-sort-label">${activeSortLabel}</span>
                    <span class="ut-chevron">${CHEVRON_SVG}</span>
                  </button>
                  <div class="ut-dropdown-menu" id="file-sort-menu">
                    ${SORT_OPTIONS.map(o => `
                      <button type="button" class="ut-dropdown-item file-sort-option ${state.sortBy === o.key ? 'active' : ''}" data-sort="${o.key}">
                        <span>${o.label}</span>
                        <span class="ut-dropdown-check">${state.sortBy === o.key ? CHECK_SVG : ''}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              </div>
            `}
            ${state.viewMode === 'board' ? `
              <button type="button" class="ut-dropdown-trigger" id="btn-workflow-velocity" style="gap: 6px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Workflow Velocity</span>
              </button>
            ` : ''}
            <div class="ut-dropdown-wrap">
              <button type="button" class="ut-dropdown-trigger" id="file-view-btn">
                ${SLIDERS_SVG}
                <span>View</span>
              </button>
              <div class="ut-dropdown-menu" id="file-view-menu">
                ${COLS.map(c => `
                  <button type="button" class="ut-dropdown-item file-col-toggle" data-col="${c.key}">
                    <span>${c.label}</span>
                    <span class="ut-dropdown-check">${!state.hiddenCols[c.key] ? CHECK_SVG : ''}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Reset Filters Bar -->
        <div id="file-reset-bar-wrap">${QrewUI.tableFilter.renderResetBar(state.colFilters, state.searchTerm, 'file')}</div>

        <!-- Unified Table Card -->
        <div class="ut-card" id="files-table-card">
          ${renderTableInner(filtered)}
        </div>
      </div>
    `;

    attachHandlers();
  };

  const attachHandlers = () => {
    const bindResetBtn = () => {
      const btn = document.getElementById('file-reset-filters');
      if (btn) {
        btn.onclick = () => {
          state.colFilters = {};
          state.searchTerm = '';
          const inp = document.getElementById('file-search-input');
          if (inp) inp.value = '';
          refreshTable();
        };
      }
    };

    const bindCardViewHandlers = () => {
      document.querySelectorAll('.tree-toggle-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const key = btn.dataset.treeKey;
          if (!key) return;
          state.treeExpanded[key] = !state.treeExpanded[key];
          refreshTable();
        };
      });
      document.querySelectorAll('.folder-nav-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          if (btn.disabled) return;
          if (btn.dataset.folderStep === 'back') {
            state.folderPath = state.folderPath.slice(0, -1);
          } else if (btn.dataset.folderDepth !== undefined) {
            const depth = Number(btn.dataset.folderDepth || 0);
            state.folderPath = state.folderPath.slice(0, depth);
          } else if (btn.dataset.folderPush !== undefined) {
            state.folderPath = [...state.folderPath, btn.dataset.folderPush];
          }
          refreshTable();
        };
      });
      document.querySelectorAll('.board-card-menu-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const menu = btn.nextElementSibling;
          if (!menu) return;
          const willOpen = !menu.classList.contains('open');
          document.querySelectorAll('.ut-dropdown-menu.open').forEach(m => {
            if (m !== menu) {
              m.classList.remove('open');
              const trig = m.previousElementSibling;
              if (trig) trig.classList.remove('open');
            }
          });
          menu.classList.toggle('open', willOpen);
          btn.classList.toggle('open', willOpen);
        };
      });
    };

    const refreshTable = (focusCol = null, caretPos = null) => {
      const { pool, filtered } = getFilteredData();
      const card = document.getElementById('files-table-card');
      const pill = document.getElementById('file-count-pill');
      const resetWrap = document.getElementById('file-reset-bar-wrap');
      if (card) card.innerHTML = renderTableInner(filtered);
      if (pill) pill.textContent = `Showing ${filtered.length} of ${pool.length} ${state.statusFilter} records`;
      if (resetWrap) {
        resetWrap.innerHTML = QrewUI.tableFilter.renderResetBar(state.colFilters, state.searchTerm, 'file');
        bindResetBtn();
      }
      bindCardViewHandlers();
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
    bindCardViewHandlers();

    QrewUI.tableFilter.bindTableEvents(document.getElementById('files-table-card'), {
      prefix: 'file',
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
        const lbl = document.getElementById('file-sort-label');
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

    if (window._qrewFileDocClick) {
      document.removeEventListener('click', window._qrewFileDocClick);
    }
    window._qrewFileDocClick = () => closeDropdowns(null);
    document.addEventListener('click', window._qrewFileDocClick);

    document.querySelectorAll('.file-status-pill').forEach(btn => {
      btn.onclick = () => {
        state.statusFilter = btn.dataset.status || 'active';
        Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
      };
    });

    document.querySelectorAll('.file-view-mode').forEach(btn => {
      btn.onclick = () => {
        state.viewMode = btn.dataset.mode || 'list';
        Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
      };
    });

    const searchInput = document.getElementById('file-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.searchTerm = e.target.value;
        refreshTable();
      };
    }

    const sortTrigger = document.getElementById('file-sort-trigger');
    const sortMenu = document.getElementById('file-sort-menu');
    if (sortTrigger && sortMenu) {
      sortTrigger.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !sortMenu.classList.contains('open');
        closeDropdowns(willOpen ? sortMenu : null);
        sortMenu.classList.toggle('open', willOpen);
        sortTrigger.classList.toggle('open', willOpen);
      };
      sortMenu.onclick = (e) => e.stopPropagation();
    }

    document.querySelectorAll('.file-sort-option').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.sortBy = btn.dataset.sort;
        closeDropdowns(null);
        Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
      };
    });

    const groupTrigger = document.getElementById('file-group-trigger');
    const groupMenu = document.getElementById('file-group-menu');
    if (groupTrigger && groupMenu) {
      groupTrigger.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !groupMenu.classList.contains('open');
        closeDropdowns(willOpen ? groupMenu : null);
        groupMenu.classList.toggle('open', willOpen);
        groupTrigger.classList.toggle('open', willOpen);
      };
      groupMenu.onclick = (e) => e.stopPropagation();
    }

    document.querySelectorAll('.file-group-option').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.groupBy = btn.dataset.group || 'date';
        state.folderPath = [];
        closeDropdowns(null);
        Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
      };
    });

    const velocityBtn = document.getElementById('btn-workflow-velocity');
    if (velocityBtn) {
      velocityBtn.onclick = () => {
        const { pool } = getFilteredData();
        const completed = pool.filter(f => String(f._status || '').toLowerCase() === 'completed').length;
        QrewUI.showToast(`Workflow Velocity: ${completed} of ${pool.length} ${state.statusFilter} files completed.`, 'info');
      };
    }

    const viewBtn = document.getElementById('file-view-btn');
    const viewMenu = document.getElementById('file-view-menu');
    if (viewBtn && viewMenu) {
      viewBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !viewMenu.classList.contains('open');
        closeDropdowns(willOpen ? viewMenu : null);
        viewMenu.classList.toggle('open', willOpen);
        viewBtn.classList.toggle('open', willOpen);
      };
      viewMenu.onclick = (e) => e.stopPropagation();
    }

    document.querySelectorAll('.file-col-toggle').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const col = btn.dataset.col;
        state.hiddenCols[col] = !state.hiddenCols[col];
        const chk = btn.querySelector('.ut-dropdown-check');
        if (chk) chk.innerHTML = !state.hiddenCols[col] ? CHECK_SVG : '';
        refreshTable();
      };
    });

    const addBtn = document.getElementById('btn-add-file');
    if (addBtn) {
      addBtn.onclick = () => openAddFileModal();
    }
  };

  const openAddFileModal = () => {
    const clients = QrewStore.getOfficeClients(state.currentOfficeId) || [];
    QrewUI.openModal({
      title: 'Add New File',
      subtitle: 'Create a new operational file for this office.',
      size: 'md',
      bodyHtml: `
        <form id="add-office-file-form">
          <div class="form-row">
            <div class="form-group" style="flex: 1;">
              <label class="form-label" for="new-file-code">File No *</label>
              <input type="text" id="new-file-code" class="form-input" placeholder="e.g. FILE-122603" required>
            </div>
            <div class="form-group" style="flex: 2;">
              <label class="form-label" for="new-file-title">File Name *</label>
              <input type="text" id="new-file-title" class="form-input" placeholder="e.g. f3" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="new-file-client">Client</label>
            <select id="new-file-client" class="form-input">
              <option value="">— Select Client —</option>
              ${clients.map(c => `<option value="${QrewUI.escapeHtml(c.name)}">${QrewUI.escapeHtml(c.name)}</option>`).join('')}
            </select>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn" id="btn-submit-add-file" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; font-weight: 600;">Create File</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#add-office-file-form');
        modalEl.querySelector('#btn-submit-add-file').onclick = () => {
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          const fileCode = modalEl.querySelector('#new-file-code').value.trim();
          const title = modalEl.querySelector('#new-file-title').value.trim();
          const clientName = modalEl.querySelector('#new-file-client').value || 'General Operations';
          if (!QrewStore.data.operationalFiles) QrewStore.data.operationalFiles = [];
          QrewStore.data.operationalFiles.unshift({
            id: `file_${Date.now()}`,
            type: 'project',
            fileCode,
            title,
            officeId: state.currentOfficeId,
            tenantId: state.currentTenantId,
            clientName,
            status: 'Created',
            createdAt: new Date().toISOString().split('T')[0]
          });
          if (QrewStore.save) QrewStore.save();
          QrewUI.closeModal();
          QrewUI.showToast(`Created file "${title}".`, 'success');
          Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };

  Qrew.views.office.openFileDetailModal = (fileId) => {
    const officeId = state.currentOfficeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const file = QrewStore.getOperationalFileById(fileId);
    if (!file) return;

    const fileNo = file.fileCode || file.id;
    const fileName = file.title || file.fileCode || 'Untitled File';
    const clientName = file.clientName || '—';
    const status = file.status || 'Created';
    const isCompleted = String(status).trim().toLowerCase() === 'completed';
    const totalExp = getFileTotalExpenses(file, officeId);
    const durationLabel = formatElapsedDuration(file.createdAt || file.eta, isCompleted ? (file.completedAt || null) : null);
    const durationPillHtml = `<span style="font-size: 10.5px; font-weight: 600; color: #64748B; background: #F1F5F9; border: 1px solid #E2E8F0; border-radius: 6px; padding: 1px 6px; white-space: nowrap; line-height: 1.4;">${QrewUI.escapeHtml(durationLabel)}</span>`;

    const existing = document.getElementById('file-detail-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'file-detail-modal-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(15, 23, 42, 0.38); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;';

    overlay.innerHTML = `
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; width: 100%; max-width: 960px; max-height: 90vh; overflow-y: auto; box-shadow: 0 22px 48px rgba(15, 23, 42, 0.18);">
        <!-- Top Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 18px 24px; border-bottom: 1px solid #E2E8F0; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
            <span style="font-size: 16px; font-weight: 500; color: #64748B;">${QrewUI.escapeHtml(fileNo)}</span>
            <span style="font-size: 18px; font-weight: 700; color: #0F172A; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${QrewUI.escapeHtml(fileName)}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <button type="button" class="btn btn-secondary" onclick="QrewUI.showToast('Stage fields editor opened.', 'info')" style="padding: 6px 12px; font-size: 12.5px; font-weight: 500; border-radius: 8px;">Edit Stage Fields</button>
            <button type="button" class="btn btn-secondary" onclick="QrewUI.showToast('Workflow configuration opened.', 'info')" style="padding: 6px 12px; font-size: 12.5px; font-weight: 500; border-radius: 8px;">Configure Workflows</button>
            <button type="button" id="close-file-detail-modal" aria-label="Close" style="background: none; border: none; color: #64748B; font-size: 20px; line-height: 1; cursor: pointer; padding: 4px 6px;">&times;</button>
          </div>
        </div>

        <!-- Two-Column Body -->
        <div style="display: grid; grid-template-columns: 2fr 1fr; min-height: 360px;">
          <!-- Left Column: Stage Stepper + Metadata -->
          <div style="padding: 24px; border-right: 1px solid #E2E8F0;">
            ${isCompleted ? `
              <div style="display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 24px; gap: 8px;">
                <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
                  ${durationPillHtml}
                  <div style="width: 30px; height: 30px; border-radius: 50%; background: #A5B4FC; color: #FFFFFF; display: flex; align-items: center; justify-content: center;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span style="font-size: 12px; color: #64748B;">Created</span>
                </div>
                <div style="flex: 1; height: 1px; background: #CBD5E1; margin-bottom: 36px;"></div>
                <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
                  <div style="width: 38px; height: 38px; border-radius: 50%; background: #10B981; color: #064E3B; border: 4px solid #D1FAE5; box-shadow: 0 2px 8px rgba(16,185,129,0.28); display: flex; align-items: center; justify-content: center;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="9 12 11 14 15 10"/></svg>
                  </div>
                  <span style="font-size: 12.5px; font-weight: 700; color: #0F172A;">Completed</span>
                </div>
                <div style="flex: 1; height: 1px; background: #CBD5E1; margin-bottom: 36px;"></div>
                <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
                  <div style="width: 34px; height: 34px; border-radius: 50%; background: #ECFDF5; border: 1.5px solid #A7F3D0; color: #10B981; display: flex; align-items: center; justify-content: center;">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                  </div>
                  <span style="font-size: 12px; font-weight: 600; color: #10B981;">Completed</span>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 8px; padding: 14px 0; border-top: 1px solid #F1F5F9; border-bottom: 1px solid #F1F5F9; margin-bottom: 20px; font-size: 13px; color: #64748B;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>
                <span><strong style="color: #0F172A;">Workflow Finished:</strong> This file has reached the "Completed" terminal stage.</span>
              </div>
            ` : `
              <div style="display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 24px; gap: 12px;">
                <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
                  ${durationPillHtml}
                  <div style="width: 36px; height: 36px; border-radius: 50%; background: #4F46E5; border: 3px solid #E0E7FF; box-shadow: 0 2px 6px rgba(79,70,229,0.25);"></div>
                  <span style="font-size: 12px; font-weight: 600; color: #0F172A;">${QrewUI.escapeHtml(status)}</span>
                </div>
                <div style="flex: 1; height: 1px; background: #CBD5E1; margin-bottom: 36px;"></div>
                <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
                  <div style="width: 34px; height: 34px; border-radius: 50%; border: 1.5px dashed #94A3B8; color: #475569; display: flex; align-items: center; justify-content: center; font-size: 18px;">+</div>
                  <span style="font-size: 12px; color: #64748B;">Next Stage</span>
                </div>
              </div>

              <div style="display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-top: 1px solid #F1F5F9; border-bottom: 1px solid #F1F5F9; margin-bottom: 20px; gap: 12px; flex-wrap: wrap;">
                <div style="font-size: 13px; color: #64748B;">
                  <strong style="color: #334155;">Available Actions:</strong> Advance this file to next stage
                </div>
                <button type="button" id="btn-advance-file-stage" style="padding: 6px 14px; font-size: 12.5px; font-weight: 600; color: #065F46; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 8px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                  <span style="width: 7px; height: 7px; border-radius: 50%; background: #10B981;"></span>
                  Completed &rarr;
                </button>
              </div>
            `}

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 18px 24px;">
              <div style="padding-bottom: 12px; border-bottom: 1px solid #F1F5F9;">
                <div style="font-size: 11px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 4px;">FILE NO</div>
                <div style="font-size: 14px; font-weight: 600; color: #0F172A;">${QrewUI.escapeHtml(fileNo)}</div>
              </div>
              <div style="padding-bottom: 12px; border-bottom: 1px solid #F1F5F9;">
                <div style="font-size: 11px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 4px;">FILE NAME</div>
                <div style="font-size: 14px; font-weight: 600; color: #0F172A;">${QrewUI.escapeHtml(fileName)}</div>
              </div>
              <div style="padding-bottom: 12px; border-bottom: 1px solid #F1F5F9;">
                <div style="font-size: 11px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 4px;">CLIENT</div>
                <span class="file-client-link" id="file-detail-client-link" style="font-size: 14px; font-weight: 600; color: #059669; cursor: pointer;">${QrewUI.escapeHtml(clientName)}</span>
              </div>
            </div>
          </div>

          <!-- Right Column: Attachments + Financials + Invoices -->
          <div style="padding: 20px 22px; background: #FAFBFD; display: flex; flex-direction: column; gap: 18px;">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                <span style="font-size: 12px; font-weight: 700; color: #64748B; letter-spacing: 0.4px;">ATTACHMENTS</span>
                <span style="color: #475569; font-size: 16px; cursor: pointer;">+</span>
              </div>
              <div style="border: 1px dashed #CBD5E1; border-radius: 10px; padding: 20px; text-align: center; font-size: 12.5px; color: #94A3B8;">
                No attachments
              </div>
            </div>

            <div style="border-top: 1px solid #E2E8F0; padding-top: 16px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                <span style="font-size: 12px; font-weight: 700; color: #64748B; letter-spacing: 0.4px;">FINANCIALS</span>
                <span style="color: #475569; font-size: 16px; cursor: pointer;">+</span>
              </div>
              <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px;">
                <div style="font-size: 12px; color: #64748B; margin-bottom: 4px;">Total Expenses</div>
                <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-bottom: 12px;">${formatMoney(totalExp)}</div>
                <button type="button" id="btn-file-view-details" class="btn btn-secondary" style="width: 100%; justify-content: center; padding: 7px 12px; font-size: 12.5px; font-weight: 600; margin-bottom: 8px; border-radius: 8px;">View Details</button>
                <button type="button" onclick="QrewUI.showToast('Invoice generator opened.', 'info')" class="btn" style="width: 100%; justify-content: center; padding: 8px 12px; font-size: 12.5px; font-weight: 600; background: #059669; color: #FFFFFF; border: 1px solid #059669; border-radius: 8px;">Generate Invoice</button>
              </div>
            </div>

            <div style="border-top: 1px solid #E2E8F0; padding-top: 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
              <span style="font-size: 11.5px; font-weight: 700; color: #64748B; letter-spacing: 0.4px;">INVOICES &amp; DRAFTS</span>
              <button type="button" class="btn btn-secondary" onclick="QrewUI.showToast('New invoice draft created.', 'info')" style="padding: 5px 10px; font-size: 12px; font-weight: 500; border-radius: 8px;">+ New Invoice</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('#close-file-detail-modal').onclick = close;
    overlay.onclick = (e) => { if (e.target === overlay) close(); };

    const clientLink = overlay.querySelector('#file-detail-client-link');
    if (clientLink) {
      clientLink.onclick = () => {
        close();
        Qrew.views.office.openFileClientModal(clientName, () => Qrew.views.office.openFileDetailModal(fileId));
      };
    }

    const viewDetailsBtn = overlay.querySelector('#btn-file-view-details');
    if (viewDetailsBtn) {
      viewDetailsBtn.onclick = () => {
        close();
        Qrew.views.office.openFileExpensesModal(fileId, () => Qrew.views.office.openFileDetailModal(fileId));
      };
    }

    const advanceBtn = overlay.querySelector('#btn-advance-file-stage');
    if (advanceBtn) {
      advanceBtn.onclick = () => {
        file.status = 'Completed';
        file.completedAt = new Date().toISOString();
        if (QrewStore.save) QrewStore.save();
        if (document.getElementById('files-table-card')) {
          Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
        }
        QrewUI.showToast(`Updated "${fileName}" to Completed.`, 'success');
        Qrew.views.office.openFileDetailModal(fileId);
      };
    }
  };

  Qrew.views.office.openEditFileModal = (fileId, onBack = null) => {
    const officeId = state.currentOfficeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const file = QrewStore.getOperationalFileById(fileId);
    if (!file) return;

    const clients = QrewStore.getOfficeClients(officeId) || [];
    const currentClient = file.clientName || '';
    const clientNames = clients.map(c => c.name).filter(Boolean);
    if (currentClient && !clientNames.includes(currentClient)) {
      clientNames.unshift(currentClient);
    }

    const existing = document.getElementById('edit-file-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'edit-file-modal-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(15, 23, 42, 0.38); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;';

    overlay.innerHTML = `
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; width: 100%; max-width: 500px; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16); padding: 24px 26px; position: relative;">
        <button type="button" id="close-edit-file-modal" aria-label="Close" style="position: absolute; top: 18px; right: 18px; background: none; border: none; color: #64748B; font-size: 20px; line-height: 1; cursor: pointer; padding: 4px; border-radius: 6px;">&times;</button>
        <div style="font-size: 18px; font-weight: 700; color: #0F172A; margin: 0 0 4px 0;">Edit File</div>
        <div style="font-size: 13.5px; color: #64748B; margin: 0 0 20px 0;">Update file details. Custom fields configured in settings will appear below.</div>

        <form id="edit-file-form">
          <div class="form-group" style="margin-bottom: 16px;">
            <label class="form-label" for="edit-file-name" style="font-weight: 600; color: #0F172A; margin-bottom: 6px; display: block;">File Name *</label>
            <input type="text" id="edit-file-name" class="form-input" value="${QrewUI.escapeHtml(file.title || file.fileCode || '')}" required style="width: 100%; border: 1.5px solid #10B981; border-radius: 8px; padding: 9px 12px; font-size: 14px;">
          </div>
          <div class="form-group" style="margin-bottom: 22px;">
            <label class="form-label" for="edit-file-client" style="font-weight: 600; color: #0F172A; margin-bottom: 6px; display: block;">Client *</label>
            <select id="edit-file-client" class="form-input" required style="width: 100%; border-radius: 8px; padding: 9px 12px; font-size: 14px;">
              ${clientNames.map(cn => `<option value="${QrewUI.escapeHtml(cn)}" ${cn === currentClient ? 'selected' : ''}>${QrewUI.escapeHtml(cn)}</option>`).join('')}
            </select>
          </div>
          <div style="display: flex; justify-content: flex-end; gap: 12px; align-items: center;">
            <button type="button" id="cancel-edit-file-modal" style="background: none; border: none; color: #0F172A; font-size: 13.5px; font-weight: 600; padding: 8px 14px; cursor: pointer; border-radius: 8px;">Cancel</button>
            <button type="submit" class="btn" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; font-weight: 600; padding: 9px 18px; border-radius: 8px; cursor: pointer;">Save Changes</button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(overlay);
    const closeAndBack = () => {
      overlay.remove();
      if (typeof onBack === 'function') onBack();
    };
    overlay.querySelector('#close-edit-file-modal').onclick = closeAndBack;
    overlay.querySelector('#cancel-edit-file-modal').onclick = closeAndBack;
    overlay.onclick = (e) => { if (e.target === overlay) closeAndBack(); };

    const form = overlay.querySelector('#edit-file-form');
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      file.title = overlay.querySelector('#edit-file-name').value.trim();
      file.clientName = overlay.querySelector('#edit-file-client').value;
      if (QrewStore.save) QrewStore.save();
      QrewUI.showToast(`Updated "${file.title}".`, 'success');
      if (document.getElementById('files-table-card')) {
        Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
      }
      closeAndBack();
    };
  };

  Qrew.views.office.openFileClientModal = (clientName, onBack = null) => {
    const officeId = state.currentOfficeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const target = (clientName || '').trim().toLowerCase();
    const clients = QrewStore.getOfficeClients(officeId) || [];
    const clientObj = clients.find(c => (c.name || '').trim().toLowerCase() === target);
    const allFiles = QrewStore.getOperationalFiles(officeId) || [];
    const clientFiles = allFiles.filter(f => (f.clientName || '').trim().toLowerCase() === target);

    const rawCreated = (clientObj && clientObj.createdAt) || (clientFiles[0] && (clientFiles[0].createdAt || clientFiles[0].eta)) || new Date().toISOString();
    const createdDisplay = formatDisplayDate(rawCreated);
    const statusLabel = (clientObj && clientObj.status) || 'Active';

    const existing = document.getElementById('file-client-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'file-client-modal-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(15, 23, 42, 0.38); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;';

    overlay.innerHTML = `
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; width: 100%; max-width: 720px; max-height: 88vh; overflow-y: auto; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16); padding: 24px 26px;">
        <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 16px; border-bottom: 1px solid #E2E8F0; margin-bottom: 18px; gap: 12px;">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">
            <span style="font-size: 22px; font-weight: 700; color: #0F172A;">${QrewUI.escapeHtml(clientName || '—')}</span>
            <span style="font-size: 12.5px; font-weight: 500; color: #334155;">${QrewUI.escapeHtml(statusLabel)}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <button type="button" class="btn btn-secondary" onclick="QrewUI.showToast('Edit client from Clients tab.', 'info')" style="padding: 6px 12px; font-size: 12.5px; font-weight: 500; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Edit Client
            </button>
            <button type="button" id="close-file-client-modal" aria-label="Close" style="background: none; border: none; color: #64748B; font-size: 20px; line-height: 1; cursor: pointer; padding: 4px 6px;">&times;</button>
          </div>
        </div>

        <div style="background: #F8FAFC; border: 1px solid #F1F5F9; border-radius: 10px; padding: 14px 18px; margin-bottom: 22px;">
          <div style="font-size: 12.5px; color: #64748B; margin-bottom: 4px;">Created At</div>
          <div style="font-size: 14.5px; font-weight: 600; color: #0F172A;">${QrewUI.escapeHtml(createdDisplay)}</div>
        </div>

        <div style="font-size: 16px; font-weight: 700; color: #0F172A; margin-bottom: 12px;">Client Files</div>
        <div style="border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
          <table class="ut-table" style="width: 100%; margin: 0;">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Status</th>
                <th>Arrival Date</th>
                <th style="text-align: right;">Expenses</th>
              </tr>
            </thead>
            <tbody>
              ${clientFiles.length === 0 ? `
                <tr><td colspan="4" style="padding: 24px; text-align: center; color: #64748B;">No files found for this client.</td></tr>
              ` : clientFiles.map(cf => `
                <tr>
                  <td style="font-weight: 500; color: #0F172A;">${QrewUI.escapeHtml(cf.title || cf.fileCode || 'Untitled')}</td>
                  <td><span class="ut-cat-pill">${QrewUI.escapeHtml(cf.status || 'Created')}</span></td>
                  <td class="ut-date">${QrewUI.escapeHtml(cf.eta ? formatDisplayDate(cf.eta) : '-')}</td>
                  <td class="ut-amount" style="text-align: right;">${formatMoney(getFileTotalExpenses(cf, officeId))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const close = () => {
      overlay.remove();
      if (typeof onBack === 'function') onBack();
    };
    overlay.querySelector('#close-file-client-modal').onclick = close;
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
  };

  Qrew.views.office.openFileExpensesModal = (fileId, onBack = null) => {
    const officeId = state.currentOfficeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const file = QrewStore.getOperationalFileById(fileId);
    if (!file) return;

    const fileName = file.title || file.fileCode || 'Untitled File';
    const txns = getFileExpensesList(file, officeId).slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const total = txns.reduce((sum, e) => sum + Number(e.amount || 0), 0);

    const existing = document.getElementById('file-expenses-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'file-expenses-modal-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(15, 23, 42, 0.38); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;';

    overlay.innerHTML = `
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; width: 100%; max-width: 760px; max-height: 86vh; overflow-y: auto; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16); padding: 24px 26px;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 18px; gap: 12px;">
          <div>
            <div style="font-size: 18px; font-weight: 700; color: #0F172A;">Expense History - ${QrewUI.escapeHtml(fileName)}</div>
            <div style="font-size: 13.5px; color: #64748B; margin-top: 4px;">Total Expenses: <strong style="color: #0F172A;">${formatMoney(total)}</strong></div>
          </div>
          <button type="button" id="close-file-expenses-modal" aria-label="Close" style="background: none; border: none; color: #64748B; font-size: 20px; line-height: 1; cursor: pointer; padding: 4px 6px;">&times;</button>
        </div>

        <div style="border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
          <table class="ut-table" style="width: 100%; margin: 0;">
            <thead>
              <tr>
                <th>Date</th>
                <th>Spent By</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              ${txns.length === 0 ? `
                <tr><td colspan="5" style="padding: 28px; text-align: center; color: #64748B;">No expense transactions recorded for this file.</td></tr>
              ` : txns.map(e => `
                <tr>
                  <td class="ut-date">${QrewUI.escapeHtml(formatDisplayDate(e.date))}</td>
                  <td>${QrewUI.escapeHtml(e.spentBy || '—')}</td>
                  <td>${QrewUI.escapeHtml(e.category || '—')}</td>
                  <td class="ut-amount">${formatMoney(e.amount)}</td>
                  <td>${QrewUI.escapeHtml(e.description || '—')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const close = () => {
      overlay.remove();
      if (typeof onBack === 'function') onBack();
    };
    overlay.querySelector('#close-file-expenses-modal').onclick = close;
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
  };

  Qrew.views.office.archiveFileDirect = (fileId) => {
    const file = QrewStore.getOperationalFileById(fileId);
    if (!file) return;
    file.archived = true;
    if (QrewStore.save) QrewStore.save();
    QrewUI.showToast(`Moved "${file.title || file.fileCode}" to Archived.`, 'info');
    if (document.getElementById('files-table-card')) {
      Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
    }
  };

  Qrew.views.office.unarchiveFileDirect = (fileId) => {
    const file = QrewStore.getOperationalFileById(fileId);
    if (!file) return;
    file.archived = false;
    if (String(file.status || '').trim().toLowerCase() === 'archived') {
      file.status = 'Created';
    }
    if (QrewStore.save) QrewStore.save();
    QrewUI.showToast(`Restored "${file.title || file.fileCode}" to Active files.`, 'success');
    if (document.getElementById('files-table-card')) {
      Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
    }
  };

  Qrew.views.office.archiveFilePrompt = (fileId, name) => {
    const isArchived = state.statusFilter === 'archived';
    QrewUI.confirmDialog({
      title: isArchived ? 'Delete File?' : 'Archive File?',
      message: isArchived
        ? `Are you sure you want to permanently delete <strong>${QrewUI.escapeHtml(name)}</strong>?`
        : `Archive <strong>${QrewUI.escapeHtml(name)}</strong>?`,
      confirmText: isArchived ? 'Delete' : 'Archive',
      confirmClass: 'btn-danger',
      onConfirm: () => {
        if (!QrewStore.data.operationalFiles) return;
        if (isArchived) {
          QrewStore.data.operationalFiles = QrewStore.data.operationalFiles.filter(f => f.id !== fileId);
        } else {
          const target = QrewStore.data.operationalFiles.find(f => f.id === fileId);
          if (target) target.archived = true;
        }
        if (QrewStore.save) QrewStore.save();
        QrewUI.showToast(`${isArchived ? 'Deleted' : 'Archived'} "${name}".`, 'info');
        Qrew.views.office.renderFiles(state.currentOfficeId, state.currentTenantId);
      }
    });
  };
})();
