/**
 * Interface: Office Workspace — Financials Dashboard
 * Matches Reference UI (qrew-six.vercel.app/dashboard/financials)
 * - Expenses Tab Columns: 'File / Project' -> 'Spent By' -> 'Category' -> 'Description' -> 'Date' -> 'Amount'
 * - Requisitions Tab Columns: 'Requested By' -> 'Amount' -> 'Date' -> 'File / Project' -> 'Status' -> 'Actions'
 * - Actions Column: 'Action' & 'Action & Disburse' (with Overwrite Amount, Live Preview, and Final Approve)
 */
(() => {
  const Qrew = window.Qrew;

  if (!Qrew.views.office) {
    Qrew.views.office = {};
  }

  // Module state
  const state = {
    activeTab: 'requisitions', // Default to requisitions or maintain current tab
    searchTerm: '',
    reqSearchTerm: '',
    expSortBy: 'date_desc',
    reqSortBy: 'date_desc',
    expHiddenCols: {},
    reqHiddenCols: {},
    expColFilters: {},
    reqColFilters: {},
    expStatusFilter: 'active',
    reqStatusFilter: 'active',
    walletStatusFilter: 'active',
    editingAmountReqId: null,
    currentOfficeId: null,
    currentTenantId: null
  };

  /**
   * Format date nicely (e.g. Nov 21, 2026) while preserving optional time
   */
  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '—';
    const parts = String(dateStr).trim().split(/\s+/);
    const d = new Date(parts[0]);
    if (isNaN(d.getTime())) return dateStr;
    const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return parts.length > 1 ? `${formatted} ${parts.slice(1).join(' ')}` : formatted;
  };

  /**
   * Currency formatter helper
   */
  const formatMoney = (amount, symbol = '$') => {
    return `${symbol}${Number(amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  /**
   * Status badge helper for requisitions
   */
  const getRequisitionBadge = (status) => {
    const s = (status || 'Pending').toLowerCase();
    if (s === 'disbursed') {
      return `<span class="badge badge-active" style="color:var(--color-success);font-weight:700;"><span class="badge-dot"></span>Disbursed</span>`;
    } else if (s === 'approved' || s === 'accepted') {
      return `<span class="badge badge-active"><span class="badge-dot"></span>Approved</span>`;
    } else if (s === 'pending') {
      return `<span class="badge badge-pending"><span class="badge-dot"></span>Pending</span>`;
    } else if (s === 'rejected') {
      return `<span class="badge badge-expired"><span class="badge-dot"></span>Rejected</span>`;
    }
    return `<span class="badge badge-pending">${QrewUI.escapeHtml(status)}</span>`;
  };

  const CHECK_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const CHEVRON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  const SLIDERS_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`;

  const EXP_SORT_OPTIONS = [
    { key: 'date_desc', label: 'Date (Newest)' },
    { key: 'date_asc', label: 'Date (Oldest)' },
    { key: 'spentBy_asc', label: 'Spent By (A-Z)' },
    { key: 'spentBy_desc', label: 'Spent By (Z-A)' },
    { key: 'category_asc', label: 'Category (A-Z)' },
    { key: 'category_desc', label: 'Category (Z-A)' },
    { key: 'amount_asc', label: 'Amount (Lowest)' },
    { key: 'amount_desc', label: 'Amount (Highest)' },
    { key: 'file_asc', label: 'File (A-Z)' },
    { key: 'file_desc', label: 'File (Z-A)' }
  ];

  const REQ_SORT_OPTIONS = [
    { key: 'date_desc', label: 'Date (Newest)' },
    { key: 'date_asc', label: 'Date (Oldest)' },
    { key: 'requestedBy_asc', label: 'Requested By (A-Z)' },
    { key: 'requestedBy_desc', label: 'Requested By (Z-A)' },
    { key: 'status_asc', label: 'Status (A-Z)' },
    { key: 'status_desc', label: 'Status (Z-A)' },
    { key: 'amount_asc', label: 'Amount (Lowest)' },
    { key: 'amount_desc', label: 'Amount (Highest)' },
    { key: 'file_asc', label: 'File (A-Z)' },
    { key: 'file_desc', label: 'File (Z-A)' }
  ];

  const EXP_COLS = [
    { key: 'file', label: 'File' },
    { key: 'spentBy', label: 'Spent By' },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { key: 'date', label: 'Date & Time' },
    { key: 'amount', label: 'Amount' },
    { key: 'action', label: 'Action' }
  ];

  const REQ_COLS = [
    { key: 'file', label: 'File' },
    { key: 'requestedBy', label: 'Requested By' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status' },
    { key: 'amount', label: 'Amount' },
    { key: 'action', label: 'Action' }
  ];

  const getExpenseStatusPool = (expenses) => {
    const isArchived = state.expStatusFilter === 'archived';
    return expenses.filter(exp => isArchived ? !!exp.archived : !exp.archived);
  };

  const getFilteredExpenses = (expenses) => {
    const q = (state.searchTerm || '').trim().toLowerCase();
    return getExpenseStatusPool(expenses)
      .filter(exp => {
        const amtStr = formatMoney(exp.amount, '$');
        const dispDate = formatDisplayDate(exp.date);
        const colVals = {
          file: exp.fileProject || '',
          spentBy: exp.spentBy || '',
          category: exp.category || '',
          description: exp.description || '',
          date: dispDate,
          amount: amtStr
        };
        if (!QrewUI.tableFilter.matches(colVals, state.expColFilters)) return false;
        if (!q) return true;
        const rawAmt = String(exp.amount || '').toLowerCase();
        return colVals.file.toLowerCase().includes(q) ||
          colVals.spentBy.toLowerCase().includes(q) ||
          colVals.category.toLowerCase().includes(q) ||
          colVals.description.toLowerCase().includes(q) ||
          (exp.date && String(exp.date).toLowerCase().includes(q)) ||
          dispDate.toLowerCase().includes(q) || amtStr.toLowerCase().includes(q) || rawAmt.includes(q);
      })
      .sort((a, b) => {
        switch (state.expSortBy) {
          case 'date_asc': return String(a.date || '').localeCompare(String(b.date || ''));
          case 'spentBy_asc': return String(a.spentBy || '').localeCompare(String(b.spentBy || ''));
          case 'spentBy_desc': return String(b.spentBy || '').localeCompare(String(a.spentBy || ''));
          case 'category_asc': return String(a.category || '').localeCompare(String(b.category || ''));
          case 'category_desc': return String(b.category || '').localeCompare(String(a.category || ''));
          case 'amount_asc': return (Number(a.amount) || 0) - (Number(b.amount) || 0);
          case 'amount_desc': return (Number(b.amount) || 0) - (Number(a.amount) || 0);
          case 'file_asc': return String(a.fileProject || '').localeCompare(String(b.fileProject || ''));
          case 'file_desc': return String(b.fileProject || '').localeCompare(String(a.fileProject || ''));
          default: return String(b.date || '').localeCompare(String(a.date || ''));
        }
      });
  };

  const getRequisitionStatusPool = (requisitions) => {
    const isArchived = state.reqStatusFilter === 'archived';
    return requisitions.filter(req => isArchived
      ? (!!req.archived || req.status === 'Rejected')
      : (!req.archived && req.status !== 'Rejected'));
  };

  const getFilteredRequisitions = (requisitions) => {
    const q = (state.reqSearchTerm || '').trim().toLowerCase();
    return getRequisitionStatusPool(requisitions)
      .filter(req => {
        const amtStr = formatMoney(req.amount, '$');
        const dispDate = formatDisplayDate(req.date);
        const colVals = {
          file: req.fileProject || 'General Operations',
          requestedBy: req.requestedBy || '',
          date: dispDate,
          status: (req.status === 'Accepted' ? 'Approved' : (req.status || 'Pending')),
          amount: amtStr
        };
        if (!QrewUI.tableFilter.matches(colVals, state.reqColFilters)) return false;
        if (!q) return true;
        const rawAmt = String(req.amount || '').toLowerCase();
        return colVals.file.toLowerCase().includes(q) ||
          colVals.requestedBy.toLowerCase().includes(q) ||
          (req.requisitionNo && req.requisitionNo.toLowerCase().includes(q)) ||
          (req.purpose && req.purpose.toLowerCase().includes(q)) ||
          (req.category && req.category.toLowerCase().includes(q)) ||
          colVals.status.toLowerCase().includes(q) ||
          (req.date && String(req.date).toLowerCase().includes(q)) ||
          dispDate.toLowerCase().includes(q) || amtStr.toLowerCase().includes(q) || rawAmt.includes(q);
      })
      .sort((a, b) => {
        switch (state.reqSortBy) {
          case 'date_asc': return String(a.date || '').localeCompare(String(b.date || ''));
          case 'requestedBy_asc': return String(a.requestedBy || '').localeCompare(String(b.requestedBy || ''));
          case 'requestedBy_desc': return String(b.requestedBy || '').localeCompare(String(a.requestedBy || ''));
          case 'status_asc': return String(a.status || '').localeCompare(String(b.status || ''));
          case 'status_desc': return String(b.status || '').localeCompare(String(a.status || ''));
          case 'amount_asc': return (Number(a.amount) || 0) - (Number(b.amount) || 0);
          case 'amount_desc': return (Number(b.amount) || 0) - (Number(a.amount) || 0);
          case 'file_asc': return String(a.fileProject || '').localeCompare(String(b.fileProject || ''));
          case 'file_desc': return String(b.fileProject || '').localeCompare(String(a.fileProject || ''));
          default: return String(b.date || '').localeCompare(String(a.date || ''));
        }
      });
  };

  const renderExpensesTableInner = (filteredExpenses) => {
    const expVis = (k) => !state.expHiddenCols[k];
    const tf = QrewUI.tableFilter;
    const cf = state.expColFilters;
    const hl = (val, col) => tf.highlightMatch(val, (cf[col] && !cf[col].exclude && cf[col].value) ? cf[col].value : state.searchTerm);
    const cellCls = (col) => `ut-cell-clickable${cf[col] && cf[col].value ? ' ut-cell-selected' : ''}`;

    return `
      <div class="ut-table-wrap">
        <table class="ut-table">
          <thead>
            <tr>
              ${expVis('file') ? tf.renderTh('File', 'file', cf, 'width: 21%;', 'exp') : ''}
              ${expVis('spentBy') ? tf.renderTh('Spent By', 'spentBy', cf, 'width: 14%;', 'exp') : ''}
              ${expVis('category') ? tf.renderTh('Category', 'category', cf, 'width: 16%;', 'exp') : ''}
              ${expVis('description') ? tf.renderTh('Description', 'description', cf, 'width: 21%;', 'exp') : ''}
              ${expVis('date') ? tf.renderTh('Date & Time', 'date', cf, 'width: 12%;', 'exp') : ''}
              ${expVis('amount') ? tf.renderTh('Amount', 'amount', cf, 'width: 10%;', 'exp') : ''}
              ${expVis('action') ? `<th style="width: 6%; text-align: center;">Action</th>` : ''}
            </tr>
          </thead>
          <tbody>
            ${filteredExpenses.length === 0 ? `
              <tr><td colspan="7" style="padding: 48px 20px; text-align: center; color: var(--color-text-muted);">No matching expenses found.</td></tr>
            ` : filteredExpenses.map(exp => {
              const dispDate = formatDisplayDate(exp.date);
              const amtStr = formatMoney(exp.amount, '$');
              return `
                <tr>
                  ${expVis('file') ? `
                    <td class="${cellCls('file')}" data-filter-col="file" data-filter-val="${QrewUI.escapeHtml(exp.fileProject)}" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="Click to filter by ${QrewUI.escapeHtml(exp.fileProject)}">
                      <span class="ut-strong">${hl(exp.fileProject, 'file')}</span>
                    </td>
                  ` : ''}
                  ${expVis('spentBy') ? `
                    <td class="${cellCls('spentBy')}" data-filter-col="spentBy" data-filter-val="${QrewUI.escapeHtml(exp.spentBy)}" style="white-space: nowrap;" title="Click to filter by ${QrewUI.escapeHtml(exp.spentBy)}">
                      <span class="ut-strong">${hl(exp.spentBy, 'spentBy')}</span>
                    </td>
                  ` : ''}
                  ${expVis('category') ? `
                    <td class="${cellCls('category')}" data-filter-col="category" data-filter-val="${QrewUI.escapeHtml(exp.category)}" style="white-space: nowrap;" title="Click to filter by ${QrewUI.escapeHtml(exp.category)}">
                      <span class="ut-cat-pill">${hl(exp.category, 'category')}</span>
                    </td>
                  ` : ''}
                  ${expVis('description') ? `
                    <td class="${cellCls('description')}" data-filter-col="description" data-filter-val="${QrewUI.escapeHtml(exp.description)}" style="color: var(--color-text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="Click to filter by ${QrewUI.escapeHtml(exp.description)}">
                      ${hl(exp.description, 'description')}
                    </td>
                  ` : ''}
                  ${expVis('date') ? `
                    <td class="ut-date ${cellCls('date')}" data-filter-col="date" data-filter-val="${QrewUI.escapeHtml(dispDate)}" title="Click to filter by ${QrewUI.escapeHtml(dispDate)}">${hl(dispDate, 'date')}</td>
                  ` : ''}
                  ${expVis('amount') ? `
                    <td class="ut-amount ${cellCls('amount')}" data-filter-col="amount" data-filter-val="${QrewUI.escapeHtml(amtStr)}" title="Click to filter by ${QrewUI.escapeHtml(amtStr)}">${hl(amtStr, 'amount')}</td>
                  ` : ''}
                  ${expVis('action') ? `
                    <td style="text-align: center; padding: 10px;">
                      <button class="btn btn-secondary btn-icon btn-danger-light" style="padding: 5px 7px; font-size: 11px; border: none; cursor: pointer; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;" onclick="Qrew.views.office.deleteExpensePrompt('${exp.id}')" title="Delete Expense">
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

  const renderRequisitionsTableInner = (filteredRequisitions) => {
    const reqVis = (k) => !state.reqHiddenCols[k];
    const tf = QrewUI.tableFilter;
    const cf = state.reqColFilters;
    const hl = (val, col) => tf.highlightMatch(val, (cf[col] && !cf[col].exclude && cf[col].value) ? cf[col].value : state.reqSearchTerm);
    const cellCls = (col) => `ut-cell-clickable${cf[col] && cf[col].value ? ' ut-cell-selected' : ''}`;

    return `
      <div class="ut-table-wrap">
        <table class="ut-table">
          <thead>
            <tr>
              ${reqVis('file') ? tf.renderTh('File', 'file', cf, 'width: 24%;', 'req') : ''}
              ${reqVis('requestedBy') ? tf.renderTh('Requested BY', 'requestedBy', cf, 'width: 18%;', 'req') : ''}
              ${reqVis('date') ? tf.renderTh('Date', 'date', cf, 'width: 12%;', 'req') : ''}
              ${reqVis('status') ? tf.renderTh('Status', 'status', cf, 'width: 12%;', 'req') : ''}
              ${reqVis('amount') ? tf.renderTh('Amount', 'amount', cf, 'width: 13%;', 'req') : ''}
              ${reqVis('action') ? `<th style="width: 21%;">Action</th>` : ''}
            </tr>
          </thead>
          <tbody>
            ${filteredRequisitions.length === 0 ? `
              <tr><td colspan="6" style="padding: 48px 20px; text-align: center; color: var(--color-text-muted);">No matching requisitions found.</td></tr>
            ` : filteredRequisitions.map(req => {
              const fileVal = req.fileProject || 'General Operations';
              const dispDate = formatDisplayDate(req.date);
              const statusVal = req.status === 'Accepted' ? 'Approved' : (req.status || 'Pending');
              const amtStr = formatMoney(req.amount, '$');
              return `
                <tr>
                  ${reqVis('file') ? `
                    <td class="${cellCls('file')}" data-filter-col="file" data-filter-val="${QrewUI.escapeHtml(fileVal)}" style="overflow: hidden;" title="Click to filter by ${QrewUI.escapeHtml(fileVal)}">
                      <div class="ut-strong" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${hl(fileVal, 'file')}
                      </div>
                      <div style="font-size: 11px; color: var(--color-text-muted); line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${QrewUI.escapeHtml(req.purpose || req.category)}
                      </div>
                    </td>
                  ` : ''}
                  ${reqVis('requestedBy') ? `
                    <td class="${cellCls('requestedBy')}" data-filter-col="requestedBy" data-filter-val="${QrewUI.escapeHtml(req.requestedBy)}" style="white-space: nowrap;" title="Click to filter by ${QrewUI.escapeHtml(req.requestedBy)}">
                      <div class="ut-strong">${hl(req.requestedBy, 'requestedBy')}</div>
                      <div style="margin-top: 2px;"><span class="ut-id-pill" style="padding: 2px 7px; font-size: 10.5px;">${QrewUI.escapeHtml(req.requisitionNo)}</span></div>
                    </td>
                  ` : ''}
                  ${reqVis('date') ? `
                    <td class="ut-date ${cellCls('date')}" data-filter-col="date" data-filter-val="${QrewUI.escapeHtml(dispDate)}" title="Click to filter by ${QrewUI.escapeHtml(dispDate)}">${hl(dispDate, 'date')}</td>
                  ` : ''}
                  ${reqVis('status') ? `
                    <td class="${cellCls('status')}" data-filter-col="status" data-filter-val="${QrewUI.escapeHtml(statusVal)}" style="white-space: nowrap;" title="Click to filter by ${QrewUI.escapeHtml(statusVal)}">${getRequisitionBadge(req.status)}</td>
                  ` : ''}
                  ${reqVis('amount') ? `
                    <td class="ut-amount ${state.editingAmountReqId === req.id ? '' : cellCls('amount')}" ${state.editingAmountReqId === req.id ? '' : `data-filter-col="amount" data-filter-val="${QrewUI.escapeHtml(amtStr)}" title="Click to filter by ${QrewUI.escapeHtml(amtStr)}"`}>
                      ${state.editingAmountReqId === req.id ? `
                        <div style="display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;">
                          <input type="number" step="0.01" min="0.01" id="inline-req-amount-${req.id}" value="${req.amount}" onkeydown="if(event.key==='Enter'){Qrew.views.office.saveInlineRequisitionAmount('${req.id}');}else if(event.key==='Escape'){Qrew.views.office.cancelInlineRequisitionAmount();}" style="width: 84px; padding: 3px 6px; font-size: 12.5px; font-weight: 700; font-family: inherit; border: 1px solid #059669; border-radius: 5px; outline: none; background: #FFFFFF; color: var(--color-text-primary);">
                          <button type="button" onclick="Qrew.views.office.saveInlineRequisitionAmount('${req.id}')" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 3px 8px; font-size: 11.5px; font-weight: 600; border-radius: 5px; cursor: pointer; white-space: nowrap;">OK</button>
                        </div>
                      ` : `
                        <div style="display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;">
                          <span>${hl(amtStr, 'amount')}</span>
                          ${(req.status === 'Pending' || req.status === 'Approved' || req.status === 'Accepted') ? `
                            <button type="button" onclick="event.stopPropagation(); Qrew.views.office.startInlineEditRequisitionAmount('${req.id}')" title="Edit Amount" style="background: transparent; border: none; padding: 3px; cursor: pointer; color: var(--color-text-muted, #64748B); border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; transition: color 0.15s ease, background-color 0.15s ease;" onmouseover="this.style.color='#059669';this.style.backgroundColor='#ECFDF5'" onmouseout="this.style.color='var(--color-text-muted, #64748B)';this.style.backgroundColor='transparent'">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </button>
                          ` : ''}
                        </div>
                      `}
                    </td>
                  ` : ''}
                  ${reqVis('action') ? `
                    <td style="white-space: nowrap;">
                      <div style="display: inline-flex; align-items: center; justify-content: flex-start; gap: 8px;">
                        ${req.status === 'Pending' ? `
                          <button class="btn" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 6px 14px; font-size: 12px; font-weight: 600; border-radius: var(--radius-sm); cursor: pointer;" onclick="Qrew.views.office.directAcceptRequisition('${req.id}')" title="Approve Requisition">
                            Approve
                          </button>
                          <button class="btn btn-danger-light" style="padding: 6px 14px; font-size: 12px; font-weight: 600; border-radius: var(--radius-sm); cursor: pointer;" onclick="Qrew.views.office.directRejectRequisition('${req.id}')" title="Reject Requisition">
                            Reject
                          </button>
                        ` : (req.status === 'Approved' || req.status === 'Accepted') ? `
                          <button class="btn btn-action-disburse" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 6px 14px; font-size: 12px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 4px; box-shadow: var(--shadow-xs); white-space: nowrap; cursor: pointer;" onclick="Qrew.views.office.directDisburseRequisition('${req.id}')" title="Disburse Funds and Credit Staff Wallet">
                            Disbursed
                          </button>
                          <button class="btn btn-danger-light" style="padding: 6px 14px; font-size: 12px; font-weight: 600; border-radius: var(--radius-sm); cursor: pointer;" onclick="Qrew.views.office.directRejectRequisition('${req.id}')" title="Reject Requisition">
                            Reject
                          </button>
                        ` : req.status === 'Disbursed' ? `
                          <span style="font-size: 12px; color: var(--color-text-muted); font-weight: 500; white-space: nowrap;">
                            Disbursed
                          </span>
                        ` : req.status === 'Rejected' ? `
                          <span style="font-size: 12px; color: var(--color-text-muted); font-weight: 500; white-space: nowrap;">
                            Rejected
                          </span>
                        ` : ''}
                      </div>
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

  /**
   * Main Financials View Renderer
   */
  Qrew.views.office.renderFinancials = (officeId, tenantId) => {
    state.currentOfficeId = officeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    state.currentTenantId = tenantId || Qrew.state.currentTenantId || 'ten_sst';

    const expenses = QrewStore.getOfficeExpenses(state.currentOfficeId);
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const wallets = QrewStore.getOfficeWallets(state.currentOfficeId);

    const expStatusPool = getExpenseStatusPool(expenses);
    const reqStatusPool = getRequisitionStatusPool(requisitions);
    const filteredExpenses = getFilteredExpenses(expenses);
    const filteredRequisitions = getFilteredRequisitions(requisitions);

    const activeExpSortLabel = (EXP_SORT_OPTIONS.find(o => o.key === state.expSortBy) || EXP_SORT_OPTIONS[0]).label;
    const activeReqSortLabel = (REQ_SORT_OPTIONS.find(o => o.key === state.reqSortBy) || REQ_SORT_OPTIONS[0]).label;

    Qrew.dom.mainContent.innerHTML = `
      <div class="financials-dashboard" style="max-width: 1200px; margin: 0 auto; padding: 4px 0 32px 0;">
        
        <!-- Header Section -->
        <div class="financials-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
          <div>
            <h1 class="page-title" style="font-size: 26px; font-weight: 700; color: var(--color-text-primary); margin: 0 0 6px 0;">
              Financials Dashboard
            </h1>
            <p style="font-size: 14px; color: var(--color-text-muted); margin: 0;">
              Manage organizational expenses and fund requisitions.
            </p>
          </div>

          <!-- Top-right Action Buttons + View Tabs (One Line) -->
          <div class="header-actions" style="display: flex; align-items: center; gap: 10px; flex-wrap: nowrap;">
            <div class="ut-tabs" style="margin: 0;">
              <button class="ut-tab ${state.activeTab === 'expenses' ? 'active' : ''}" id="tab-expenses">Expenses</button>
              <button class="ut-tab ${state.activeTab === 'requisitions' ? 'active' : ''}" id="tab-requisitions">Requisitions</button>
              <button class="ut-tab ${state.activeTab === 'wallets' ? 'active' : ''}" id="tab-wallets">Wallets</button>
            </div>
            <button class="btn btn-secondary" id="btn-request-funds" style="padding: 8px 16px; font-size: 13px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Request Funds
            </button>
            <button class="btn" id="btn-log-expense" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; padding: 8px 16px; font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); display: inline-flex; align-items: center; gap: 6px; box-shadow: var(--shadow-xs); white-space: nowrap;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Log Expense
            </button>
          </div>
        </div>

        <!-- Single-Line Unified Toolbar: Status Pills + Search + Count + Sort + View -->
        <div class="ut-toolbar">
          <div class="ut-toolbar-left">
            ${state.activeTab === 'expenses' ? `
              <div class="ut-tabs">
                <button type="button" class="ut-tab exp-status-pill ${state.expStatusFilter === 'active' ? 'active' : ''}" data-status="active">Active</button>
                <button type="button" class="ut-tab exp-status-pill ${state.expStatusFilter === 'archived' ? 'active' : ''}" data-status="archived">Archived</button>
              </div>
              <div class="ut-search-wrap">
                <span class="ut-search-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </span>
                <input type="text" id="exp-search-input" class="ut-search-input" value="${QrewUI.escapeHtml(state.searchTerm)}" placeholder="Search records across all fields...">
              </div>
            ` : state.activeTab === 'requisitions' ? `
              <div class="ut-tabs">
                <button type="button" class="ut-tab req-status-pill ${state.reqStatusFilter === 'active' ? 'active' : ''}" data-status="active">Active</button>
                <button type="button" class="ut-tab req-status-pill ${state.reqStatusFilter === 'archived' ? 'active' : ''}" data-status="archived">Archived</button>
              </div>
              <div class="ut-search-wrap">
                <span class="ut-search-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </span>
                <input type="text" id="req-search-input" class="ut-search-input" value="${QrewUI.escapeHtml(state.reqSearchTerm)}" placeholder="Search records across all fields...">
              </div>
            ` : `
              <div class="ut-tabs">
                <button type="button" class="ut-tab wallet-status-pill ${state.walletStatusFilter === 'active' ? 'active' : ''}" data-status="active">Active</button>
                <button type="button" class="ut-tab wallet-status-pill ${state.walletStatusFilter === 'on_leave' ? 'active' : ''}" data-status="on_leave">On Leave</button>
              </div>
            `}
          </div>

          ${state.activeTab === 'expenses' ? `
            <div class="ut-toolbar-right">
              <span class="ut-count-pill" id="exp-count-pill">Showing ${filteredExpenses.length} of ${expStatusPool.length} ${state.expStatusFilter === 'archived' ? 'archived' : 'active'} records</span>
              <div class="ut-sort-wrap">
                <span class="ut-sort-label">Sort by:</span>
                <div class="ut-dropdown-wrap">
                  <button type="button" class="ut-dropdown-trigger" id="exp-sort-trigger">
                    <span id="exp-sort-label">${activeExpSortLabel}</span>
                    <span class="ut-chevron">${CHEVRON_SVG}</span>
                  </button>
                  <div class="ut-dropdown-menu" id="exp-sort-menu">
                    ${EXP_SORT_OPTIONS.map(o => `
                      <button type="button" class="ut-dropdown-item exp-sort-option ${state.expSortBy === o.key ? 'active' : ''}" data-sort="${o.key}">
                        <span>${o.label}</span>
                        <span class="ut-dropdown-check">${state.expSortBy === o.key ? CHECK_SVG : ''}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              </div>
              <div class="ut-dropdown-wrap">
                <button type="button" class="ut-dropdown-trigger" id="exp-view-btn">
                  ${SLIDERS_SVG}
                  <span>View</span>
                </button>
                <div class="ut-dropdown-menu" id="exp-view-menu">
                  ${EXP_COLS.map(c => `
                    <button type="button" class="ut-dropdown-item exp-col-toggle" data-col="${c.key}">
                      <span>${c.label}</span>
                      <span class="ut-dropdown-check">${!state.expHiddenCols[c.key] ? CHECK_SVG : ''}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : state.activeTab === 'requisitions' ? `
            <div class="ut-toolbar-right">
              <span class="ut-count-pill" id="req-count-pill">Showing ${filteredRequisitions.length} of ${reqStatusPool.length} ${state.reqStatusFilter === 'archived' ? 'archived' : 'active'} records</span>
              <div class="ut-sort-wrap">
                <span class="ut-sort-label">Sort by:</span>
                <div class="ut-dropdown-wrap">
                  <button type="button" class="ut-dropdown-trigger" id="req-sort-trigger">
                    <span id="req-sort-label">${activeReqSortLabel}</span>
                    <span class="ut-chevron">${CHEVRON_SVG}</span>
                  </button>
                  <div class="ut-dropdown-menu" id="req-sort-menu">
                    ${REQ_SORT_OPTIONS.map(o => `
                      <button type="button" class="ut-dropdown-item req-sort-option ${state.reqSortBy === o.key ? 'active' : ''}" data-sort="${o.key}">
                        <span>${o.label}</span>
                        <span class="ut-dropdown-check">${state.reqSortBy === o.key ? CHECK_SVG : ''}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              </div>
              <div class="ut-dropdown-wrap">
                <button type="button" class="ut-dropdown-trigger" id="req-view-btn">
                  ${SLIDERS_SVG}
                  <span>View</span>
                </button>
                <div class="ut-dropdown-menu" id="req-view-menu">
                  ${REQ_COLS.map(c => `
                    <button type="button" class="ut-dropdown-item req-col-toggle" data-col="${c.key}">
                      <span>${c.label}</span>
                      <span class="ut-dropdown-check">${!state.reqHiddenCols[c.key] ? CHECK_SVG : ''}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <!-- TAB 1: EXPENSES TABLE (Unified Table Format) -->
        <div id="content-expenses" style="${state.activeTab === 'expenses' ? 'display:block;' : 'display:none;'}">
          <div id="exp-reset-bar-wrap">${QrewUI.tableFilter.renderResetBar(state.expColFilters, state.searchTerm, 'exp')}</div>
          <div class="ut-card" id="expenses-table-card">
            ${renderExpensesTableInner(filteredExpenses)}
          </div>
        </div>

        <!-- TAB 2: REQUISITIONS TABLE (Unified Table Format) -->
        <div id="content-requisitions" style="${state.activeTab === 'requisitions' ? 'display:block;' : 'display:none;'}">
          <div id="req-reset-bar-wrap">${QrewUI.tableFilter.renderResetBar(state.reqColFilters, state.reqSearchTerm, 'req')}</div>
          <div class="ut-card" id="requisitions-table-card">
            ${renderRequisitionsTableInner(filteredRequisitions)}
          </div>
        </div>

        <!-- TAB 3: WALLETS (Reference Structure: My Wallet Balance + History button, Organization Wallets table with clickable rows) -->
        <div id="content-wallets" style="${state.activeTab === 'wallets' ? 'display:block;' : 'display:none;'}">
          ${(() => {
            const currentUser = QrewStore.getCurrentUser() || { name: 'Sakib', email: 'sakib@qrew.io', platformRole: 'Owner' };
            const myWallet = QrewStore.getUserWallet(state.currentOfficeId, currentUser.name);
            const myBalance = myWallet ? Number(myWallet.balance || 0) : 0;

            // Build organization wallet rows: current user first + all office staff (deduplicated)
            const officeStaff = QrewStore.getOfficeStaff(state.currentOfficeId) || [];
            const orgRows = [];
            const seenNames = new Set();

            const pushMember = (name, email, role, status) => {
              const key = (name || '').trim().toLowerCase();
              if (!key || seenNames.has(key)) return;
              seenNames.add(key);
              const w = QrewStore.getUserWallet(state.currentOfficeId, name);
              orgRows.push({
                name,
                email: email || '',
                role: role || 'Staff',
                status: status || 'Active',
                balance: w ? Number(w.balance || 0) : 0
              });
            };

            pushMember(currentUser.name, currentUser.email, currentUser.platformRole === 'Platform Owner' ? 'Owner' : (currentUser.platformRole || 'Owner'), 'Active');
            officeStaff.forEach(s => {
              const u = s.user || {};
              pushMember(u.name || 'Staff Member', u.email || '', s.officeRole || 'Office Staff', s.status || 'Active');
            });

            const filteredOrgRows = orgRows.filter(r => state.walletStatusFilter === 'on_leave' ? r.status !== 'Active' : r.status === 'Active');

            return `
              <!-- Top Card: My Wallet Balance + Right-Side History Button -->
              <div style="background: var(--color-surface-white, #FFFFFF); border: 1px solid var(--color-border, #E2E8F0); border-radius: 12px; padding: 24px 28px; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04); margin-bottom: 24px;">
                <div>
                  <div style="font-size: 13px; color: var(--color-text-muted, #64748B); font-weight: 500; margin-bottom: 6px;">
                    My Wallet Balance
                  </div>
                  <div style="font-size: 32px; font-weight: 800; color: var(--color-text-primary, #0F172A); letter-spacing: -0.5px; line-height: 1.15; margin-bottom: 6px;">
                    ${formatMoney(myBalance)}
                  </div>
                  <div style="font-size: 12.5px; color: var(--color-text-muted, #64748B);">
                    Funds available for office expenses.
                  </div>
                </div>
                <button type="button" class="btn btn-secondary" onclick="Qrew.views.office.openWalletHistoryModal('${QrewUI.escapeHtml(currentUser.name)}', '${QrewUI.escapeHtml(currentUser.platformRole === 'Platform Owner' ? 'Owner' : (currentUser.platformRole || 'Owner'))}', '${QrewUI.escapeHtml(currentUser.email || '')}')" style="padding: 8px 16px; font-size: 13px; font-weight: 600; display: inline-flex; align-items: center; gap: 7px; border-radius: 8px; cursor: pointer;">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  History
                </button>
              </div>

              <!-- Bottom Section: Organization Wallets -->
              <h2 style="font-size: 16px; font-weight: 700; color: var(--color-text-primary, #0F172A); margin: 0 0 12px 0;">
                Organization Wallets
              </h2>

              <div class="ut-card">
                <div class="ut-table-wrap">
                  <table class="ut-table" style="min-width: 640px;">
                    <thead>
                      <tr>
                        <th style="width: 45%;">Staff Member</th>
                        <th style="width: 30%;">Role</th>
                        <th style="width: 25%; text-align: right;">Wallet Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${filteredOrgRows.length === 0 ? `
                        <tr>
                          <td colspan="3" style="text-align: center; padding: 32px 16px; color: var(--color-text-muted, #64748B); font-size: 13.5px;">
                            No ${state.walletStatusFilter === 'on_leave' ? 'on-leave' : 'active'} staff members found.
                          </td>
                        </tr>
                      ` : filteredOrgRows.map(row => `
                        <tr style="cursor: pointer;" onclick="Qrew.views.office.openWalletHistoryModal('${QrewUI.escapeHtml(row.name)}', '${QrewUI.escapeHtml(row.role)}', '${QrewUI.escapeHtml(row.email)}')" title="Click to view ${QrewUI.escapeHtml(row.name)}'s wallet history">
                          <td>
                            <div class="ut-strong" style="font-size: 13.5px;">${QrewUI.escapeHtml(row.name)}</div>
                            <div style="font-size: 12px; color: var(--color-text-muted, #64748B); margin-top: 2px;">${QrewUI.escapeHtml(row.email)}</div>
                          </td>
                          <td style="color: var(--color-text-secondary, #334155); font-weight: 500;">
                            ${QrewUI.escapeHtml(row.role)}
                          </td>
                          <td class="ut-amount" style="text-align: right; font-size: 13.5px;">
                            ${formatMoney(row.balance)}
                          </td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            `;
          })()}
        </div>

      </div>
    `;

    // Attach Event Handlers
    attachHandlers();
  };

  /**
   * DOM Event Listeners
   */
  const attachHandlers = () => {
    // Tab switching
    const tabExpenses = document.getElementById('tab-expenses');
    const tabRequisitions = document.getElementById('tab-requisitions');
    const tabWallets = document.getElementById('tab-wallets');

    if (tabExpenses) {
      tabExpenses.onclick = () => {
        state.activeTab = 'expenses';
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      };
    }
    if (tabRequisitions) {
      tabRequisitions.onclick = () => {
        state.activeTab = 'requisitions';
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      };
    }
    if (tabWallets) {
      tabWallets.onclick = () => {
        state.activeTab = 'wallets';
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      };
    }

    // Status filter pills (Active / Archived for Expenses & Requisitions, Active / On Leave for Wallets)
    document.querySelectorAll('.exp-status-pill').forEach(btn => {
      btn.onclick = () => {
        state.expStatusFilter = btn.dataset.status || 'active';
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      };
    });
    document.querySelectorAll('.req-status-pill').forEach(btn => {
      btn.onclick = () => {
        state.reqStatusFilter = btn.dataset.status || 'active';
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      };
    });
    document.querySelectorAll('.wallet-status-pill').forEach(btn => {
      btn.onclick = () => {
        state.walletStatusFilter = btn.dataset.status || 'active';
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      };
    });

    // Top action buttons
    const logExpenseBtn = document.getElementById('btn-log-expense');
    if (logExpenseBtn) {
      logExpenseBtn.onclick = () => openLogExpenseModal();
    }

    const requestFundsBtn = document.getElementById('btn-request-funds');
    if (requestFundsBtn) {
      requestFundsBtn.onclick = () => openRequestFundsModal();
    }

    // Helpers to live-refresh only table + count + reset bar (keeps search focus & open View menu intact!)
    const bindResetBtn = (prefix, onReset) => {
      const btn = document.getElementById(`${prefix}-reset-filters`);
      if (btn) btn.onclick = onReset;
    };

    const refreshExpensesTable = (focusCol = null, caretPos = null) => {
      const expenses = QrewStore.getOfficeExpenses(state.currentOfficeId);
      const expPool = getExpenseStatusPool(expenses);
      const filtered = getFilteredExpenses(expenses);
      const card = document.getElementById('expenses-table-card');
      const pill = document.getElementById('exp-count-pill');
      const resetWrap = document.getElementById('exp-reset-bar-wrap');
      if (card) card.innerHTML = renderExpensesTableInner(filtered);
      if (pill) pill.textContent = `Showing ${filtered.length} of ${expPool.length} ${state.expStatusFilter === 'archived' ? 'archived' : 'active'} records`;
      if (resetWrap) {
        resetWrap.innerHTML = QrewUI.tableFilter.renderResetBar(state.expColFilters, state.searchTerm, 'exp');
        bindResetBtn('exp', () => {
          state.expColFilters = {};
          state.searchTerm = '';
          const inp = document.getElementById('exp-search-input');
          if (inp) inp.value = '';
          refreshExpensesTable();
        });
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

    const refreshRequisitionsTable = (focusCol = null, caretPos = null) => {
      const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
      const reqPool = getRequisitionStatusPool(requisitions);
      const filtered = getFilteredRequisitions(requisitions);
      const card = document.getElementById('requisitions-table-card');
      const pill = document.getElementById('req-count-pill');
      const resetWrap = document.getElementById('req-reset-bar-wrap');
      if (card) card.innerHTML = renderRequisitionsTableInner(filtered);
      if (pill) pill.textContent = `Showing ${filtered.length} of ${reqPool.length} ${state.reqStatusFilter === 'archived' ? 'archived' : 'active'} records`;
      if (resetWrap) {
        resetWrap.innerHTML = QrewUI.tableFilter.renderResetBar(state.reqColFilters, state.reqSearchTerm, 'req');
        bindResetBtn('req', () => {
          state.reqColFilters = {};
          state.reqSearchTerm = '';
          const inp = document.getElementById('req-search-input');
          if (inp) inp.value = '';
          refreshRequisitionsTable();
        });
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

    // Bind initial Reset Filters buttons & click-to-filter cell events
    bindResetBtn('exp', () => {
      state.expColFilters = {};
      state.searchTerm = '';
      const inp = document.getElementById('exp-search-input');
      if (inp) inp.value = '';
      refreshExpensesTable();
    });
    bindResetBtn('req', () => {
      state.reqColFilters = {};
      state.reqSearchTerm = '';
      const inp = document.getElementById('req-search-input');
      if (inp) inp.value = '';
      refreshRequisitionsTable();
    });

    QrewUI.tableFilter.bindTableEvents(document.getElementById('expenses-table-card'), {
      prefix: 'exp',
      colFilters: state.expColFilters,
      onToggleCell: (col, val) => {
        if (state.expColFilters[col] && state.expColFilters[col].value === val && !state.expColFilters[col].exclude) {
          delete state.expColFilters[col];
        } else {
          state.expColFilters[col] = { value: val, exclude: false };
        }
        refreshExpensesTable();
      },
      onEditFilter: (col, val, caret) => {
        if (!val.trim()) {
          state.expColFilters[col] = { value: '', exclude: !!(state.expColFilters[col] && state.expColFilters[col].exclude) };
        } else {
          state.expColFilters[col] = { value: val, exclude: !!(state.expColFilters[col] && state.expColFilters[col].exclude) };
        }
        refreshExpensesTable(col, caret);
      },
      onClearFilter: (col) => {
        delete state.expColFilters[col];
        refreshExpensesTable();
      },
      onToggleExclude: (col) => {
        if (state.expColFilters[col]) {
          state.expColFilters[col].exclude = !state.expColFilters[col].exclude;
          refreshExpensesTable();
        }
      },
      onToggleSort: (col) => {
        const ascKey = `${col}_asc`;
        const descKey = `${col}_desc`;
        state.expSortBy = state.expSortBy === ascKey ? descKey : ascKey;
        const opt = EXP_SORT_OPTIONS.find(o => o.key === state.expSortBy);
        const lbl = document.getElementById('exp-sort-label');
        if (lbl && opt) lbl.textContent = opt.label;
        refreshExpensesTable();
      }
    });

    QrewUI.tableFilter.bindTableEvents(document.getElementById('requisitions-table-card'), {
      prefix: 'req',
      colFilters: state.reqColFilters,
      onToggleCell: (col, val) => {
        if (state.reqColFilters[col] && state.reqColFilters[col].value === val && !state.reqColFilters[col].exclude) {
          delete state.reqColFilters[col];
        } else {
          state.reqColFilters[col] = { value: val, exclude: false };
        }
        refreshRequisitionsTable();
      },
      onEditFilter: (col, val, caret) => {
        state.reqColFilters[col] = { value: val, exclude: !!(state.reqColFilters[col] && state.reqColFilters[col].exclude) };
        refreshRequisitionsTable(col, caret);
      },
      onClearFilter: (col) => {
        delete state.reqColFilters[col];
        refreshRequisitionsTable();
      },
      onToggleExclude: (col) => {
        if (state.reqColFilters[col]) {
          state.reqColFilters[col].exclude = !state.reqColFilters[col].exclude;
          refreshRequisitionsTable();
        }
      },
      onToggleSort: (col) => {
        const ascKey = `${col}_asc`;
        const descKey = `${col}_desc`;
        state.reqSortBy = state.reqSortBy === ascKey ? descKey : ascKey;
        const opt = REQ_SORT_OPTIONS.find(o => o.key === state.reqSortBy);
        const lbl = document.getElementById('req-sort-label');
        if (lbl && opt) lbl.textContent = opt.label;
        refreshRequisitionsTable();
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

    if (window._qrewFinDocClick) {
      document.removeEventListener('click', window._qrewFinDocClick);
    }
    window._qrewFinDocClick = () => closeDropdowns(null);
    document.addEventListener('click', window._qrewFinDocClick);

    // Expenses live search, sort, and view handlers
    const expSearch = document.getElementById('exp-search-input');
    if (expSearch) {
      expSearch.oninput = (e) => {
        state.searchTerm = e.target.value;
        refreshExpensesTable();
      };
    }

    const expSortTrigger = document.getElementById('exp-sort-trigger');
    const expSortMenu = document.getElementById('exp-sort-menu');
    if (expSortTrigger && expSortMenu) {
      expSortTrigger.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !expSortMenu.classList.contains('open');
        closeDropdowns(willOpen ? expSortMenu : null);
        expSortMenu.classList.toggle('open', willOpen);
        expSortTrigger.classList.toggle('open', willOpen);
      };
      expSortMenu.onclick = (e) => e.stopPropagation();
      expSortMenu.querySelectorAll('.exp-sort-option').forEach(btn => {
        btn.onclick = () => {
          state.expSortBy = btn.dataset.sort;
          const opt = EXP_SORT_OPTIONS.find(o => o.key === state.expSortBy);
          const lbl = document.getElementById('exp-sort-label');
          if (lbl && opt) lbl.textContent = opt.label;
          expSortMenu.querySelectorAll('.exp-sort-option').forEach(item => {
            const isAct = item.dataset.sort === state.expSortBy;
            item.classList.toggle('active', isAct);
            const chk = item.querySelector('.ut-dropdown-check');
            if (chk) chk.innerHTML = isAct ? CHECK_SVG : '';
          });
          closeDropdowns(null);
          refreshExpensesTable();
        };
      });
    }

    const expViewBtn = document.getElementById('exp-view-btn');
    const expViewMenu = document.getElementById('exp-view-menu');
    if (expViewBtn && expViewMenu) {
      expViewBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !expViewMenu.classList.contains('open');
        closeDropdowns(willOpen ? expViewMenu : null);
        expViewMenu.classList.toggle('open', willOpen);
        expViewBtn.classList.toggle('open', willOpen);
      };
      expViewMenu.onclick = (e) => e.stopPropagation();
      expViewMenu.querySelectorAll('.exp-col-toggle').forEach(btn => {
        btn.onclick = () => {
          const col = btn.dataset.col;
          const currentlyVisible = !state.expHiddenCols[col];
          const visibleCount = EXP_COLS.filter(c => !state.expHiddenCols[c.key]).length;
          if (currentlyVisible && visibleCount <= 1) return; // keep at least 1 column
          state.expHiddenCols[col] = currentlyVisible;
          const chk = btn.querySelector('.ut-dropdown-check');
          if (chk) chk.innerHTML = !state.expHiddenCols[col] ? CHECK_SVG : '';
          refreshExpensesTable();
        };
      });
    }

    // Requisitions live search, sort, and view handlers
    const reqSearch = document.getElementById('req-search-input');
    if (reqSearch) {
      reqSearch.oninput = (e) => {
        state.reqSearchTerm = e.target.value;
        refreshRequisitionsTable();
      };
    }

    const reqSortTrigger = document.getElementById('req-sort-trigger');
    const reqSortMenu = document.getElementById('req-sort-menu');
    if (reqSortTrigger && reqSortMenu) {
      reqSortTrigger.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !reqSortMenu.classList.contains('open');
        closeDropdowns(willOpen ? reqSortMenu : null);
        reqSortMenu.classList.toggle('open', willOpen);
        reqSortTrigger.classList.toggle('open', willOpen);
      };
      reqSortMenu.onclick = (e) => e.stopPropagation();
      reqSortMenu.querySelectorAll('.req-sort-option').forEach(btn => {
        btn.onclick = () => {
          state.reqSortBy = btn.dataset.sort;
          const opt = REQ_SORT_OPTIONS.find(o => o.key === state.reqSortBy);
          const lbl = document.getElementById('req-sort-label');
          if (lbl && opt) lbl.textContent = opt.label;
          reqSortMenu.querySelectorAll('.req-sort-option').forEach(item => {
            const isAct = item.dataset.sort === state.reqSortBy;
            item.classList.toggle('active', isAct);
            const chk = item.querySelector('.ut-dropdown-check');
            if (chk) chk.innerHTML = isAct ? CHECK_SVG : '';
          });
          closeDropdowns(null);
          refreshRequisitionsTable();
        };
      });
    }

    const reqViewBtn = document.getElementById('req-view-btn');
    const reqViewMenu = document.getElementById('req-view-menu');
    if (reqViewBtn && reqViewMenu) {
      reqViewBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !reqViewMenu.classList.contains('open');
        closeDropdowns(willOpen ? reqViewMenu : null);
        reqViewMenu.classList.toggle('open', willOpen);
        reqViewBtn.classList.toggle('open', willOpen);
      };
      reqViewMenu.onclick = (e) => e.stopPropagation();
      reqViewMenu.querySelectorAll('.req-col-toggle').forEach(btn => {
        btn.onclick = () => {
          const col = btn.dataset.col;
          const currentlyVisible = !state.reqHiddenCols[col];
          const visibleCount = REQ_COLS.filter(c => !state.reqHiddenCols[c.key]).length;
          if (currentlyVisible && visibleCount <= 1) return; // keep at least 1 column
          state.reqHiddenCols[col] = currentlyVisible;
          const chk = btn.querySelector('.ut-dropdown-check');
          if (chk) chk.innerHTML = !state.reqHiddenCols[col] ? CHECK_SVG : '';
          refreshRequisitionsTable();
        };
      });
    }
  };

  /**
   * Action Section 1: Direct "Approve" (no modal; funds are NOT added to wallet until Mark Disbursed)
   */
  Qrew.views.office.directAcceptRequisition = (reqId) => {
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const req = requisitions.find(r => r.id === reqId);
    if (!req) return;

    QrewStore.updateOfficeRequisitionStatus(req.id, 'Approved');
    QrewUI.showToast(`Requisition ${req.requisitionNo} approved. Click "Mark Disbursed" to release funds to ${req.requestedBy}'s wallet.`, 'info');
    state.activeTab = 'requisitions';
    Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
  };

  /**
   * Action Section 2: Direct "Reject" (no modal)
   */
  Qrew.views.office.directRejectRequisition = (reqId) => {
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const req = requisitions.find(r => r.id === reqId);
    if (!req) return;

    QrewStore.rejectOfficeRequisition(req.id, 'Rejected by administration');
    QrewUI.showToast(`Requisition ${req.requisitionNo} rejected.`, 'info');
    state.activeTab = 'requisitions';
    Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
  };

  /**
   * Inline Requisition Amount Editing (in-place, one line, with OK button, no modal)
   */
  Qrew.views.office.startInlineEditRequisitionAmount = (reqId) => {
    state.editingAmountReqId = reqId;
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const filtered = getFilteredRequisitions(requisitions);
    const card = document.getElementById('requisitions-table-card');
    if (card) card.innerHTML = renderRequisitionsTableInner(filtered);
    const input = document.getElementById(`inline-req-amount-${reqId}`);
    if (input) {
      input.focus();
      input.select();
    }
  };

  Qrew.views.office.saveInlineRequisitionAmount = (reqId) => {
    const input = document.getElementById(`inline-req-amount-${reqId}`);
    if (!input) return;
    const val = parseFloat(input.value);
    if (isNaN(val) || val <= 0) {
      input.focus();
      return;
    }
    QrewStore.updateOfficeRequisitionAmount(reqId, val);
    state.editingAmountReqId = null;
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const filtered = getFilteredRequisitions(requisitions);
    const card = document.getElementById('requisitions-table-card');
    if (card) card.innerHTML = renderRequisitionsTableInner(filtered);
  };

  Qrew.views.office.cancelInlineRequisitionAmount = () => {
    state.editingAmountReqId = null;
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const filtered = getFilteredRequisitions(requisitions);
    const card = document.getElementById('requisitions-table-card');
    if (card) card.innerHTML = renderRequisitionsTableInner(filtered);
  };

  /**
   * Direct "Disbursed" Action (no modal)
   * Finalizes disbursement immediately and adds the approved amount to the staff/user's wallet.
   */
  Qrew.views.office.directDisburseRequisition = (reqId) => {
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const req = requisitions.find(r => r.id === reqId);
    if (!req) return;

    const wallets = QrewStore.getOfficeWallets(state.currentOfficeId);
    const selectedWalletName = req.wallet || (wallets.length ? wallets[0].name : 'Operations Petty Cash');

    QrewStore.disburseOfficeRequisition(req.id, req.amount, selectedWalletName, 'Authorized for immediate disbursement.');
    QrewUI.showToast(`Disbursed $${Number(req.amount || 0).toLocaleString()} — added to ${req.requestedBy}'s wallet.`, 'success');
    state.activeTab = 'requisitions';
    Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
  };

  /**
   * Status Action: "Disburse" Modal (retained for optional override use)
   */
  Qrew.views.office.openActionDisburseModal = (reqId) => {
    const requisitions = QrewStore.getOfficeRequisitions(state.currentOfficeId);
    const req = requisitions.find(r => r.id === reqId);
    if (!req) return;

    const wallets = QrewStore.getOfficeWallets(state.currentOfficeId);
    const selectedWalletName = req.wallet || (wallets.length ? wallets[0].name : 'Operations Petty Cash');

    QrewUI.openModal({
      title: `Disburse Funds — ${req.requisitionNo}`,
      bodyHtml: `
        <div class="action-disburse-container" style="font-size: 13px; display: flex; flex-direction: column; gap: 14px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="disburse-amount-input">Disbursement Amount ($ USD)</label>
            <div style="position: relative;">
              <span style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-weight: 700; color: var(--color-text-muted);">$</span>
              <input type="number" step="0.01" min="0.01" id="disburse-amount-input" class="form-input" style="padding-left: 24px; font-size: 15px; font-weight: 700; color: var(--color-text-primary);" value="${req.amount}" required>
            </div>
            <div id="overwrite-notice" style="font-size: 11px; color: var(--color-text-muted); margin-top: 6px;">
              Original: ${formatMoney(req.amount)}
            </div>
          </div>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn" id="btn-final-approve-disburse" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; font-weight: 700; padding: 8px 18px; box-shadow: var(--shadow-sm); display: inline-flex; align-items: center; gap: 6px;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          Disburse
        </button>
      `,
      onOpen: (modalEl) => {
        const amountInput = modalEl.querySelector('#disburse-amount-input');
        const overwriteNotice = modalEl.querySelector('#overwrite-notice');
        const finalApproveBtn = modalEl.querySelector('#btn-final-approve-disburse');

        amountInput.oninput = () => {
          const val = parseFloat(amountInput.value) || 0;
          if (val !== req.amount) {
            overwriteNotice.innerHTML = `<span style="color:#D97706;font-weight:600;">Overwritten:</span> Original ${formatMoney(req.amount)} &rarr; ${formatMoney(val)}`;
          } else {
            overwriteNotice.innerHTML = `Original: ${formatMoney(req.amount)}`;
          }
        };

        finalApproveBtn.onclick = () => {
          const finalVal = parseFloat(amountInput.value);
          if (isNaN(finalVal) || finalVal <= 0) {
            alert('Please enter a valid disbursement amount greater than 0.');
            return;
          }

          QrewStore.disburseOfficeRequisition(req.id, finalVal, selectedWalletName, 'Authorized for immediate disbursement.');

          QrewUI.closeModal();
          QrewUI.showToast(`Disbursed $${finalVal.toLocaleString()} — added to ${req.requestedBy}'s wallet.`, 'success');
          state.activeTab = 'requisitions';
          Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };

  /**
   * Action: Reject Prompt
   */
  Qrew.views.office.rejectRequisitionPrompt = (reqId) => {
    QrewUI.openModal({
      title: 'Reject Requisition',
      bodyHtml: `
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="reject-reason">Rejection Reason (Optional)</label>
          <input type="text" id="reject-reason" class="form-input" placeholder="e.g. Budget ceiling reached / insufficient documentation">
        </div>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn btn-danger" id="btn-confirm-reject">Reject Request</button>
      `,
      onOpen: (modalEl) => {
        const confirmBtn = modalEl.querySelector('#btn-confirm-reject');
        confirmBtn.onclick = () => {
          const reason = modalEl.querySelector('#reject-reason').value.trim() || 'Rejected by administration';
          QrewStore.rejectOfficeRequisition(reqId, reason);
          QrewUI.closeModal();
          QrewUI.showToast('Requisition rejected.', 'info');
          state.activeTab = 'requisitions';
          Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };

  /**
   * Modal: Log Expense
   */
  const openLogExpenseModal = () => {
    const operationalFiles = QrewStore.getOperationalFiles(state.currentOfficeId) || [];
    const currentUser = QrewStore.getCurrentUser();
    const autoSpentBy = (currentUser && currentUser.name) ? currentUser.name : 'Jack Rahman';

    // Build files list: all project files first, General Operation last
    const defaultProjects = [
      'PRJ-CTG-0042 (MV Meghna Harmony)',
      'PRJ-CTG-0041 (MV Northern Diamond)',
      'PRJ-CTG-0039 (MV Ocean Voyager)',
      'PRJ-CTG-0038 (MV Banglar Samriddhi)'
    ];
    const fileList = [];
    operationalFiles.forEach(f => {
      const label = `${f.fileCode} (${f.title})`;
      if (!fileList.includes(label) && !label.toLowerCase().includes('general operation')) {
        fileList.push(label);
      }
    });
    defaultProjects.forEach(p => {
      if (!fileList.includes(p) && !p.toLowerCase().includes('general operation')) {
        fileList.push(p);
      }
    });
    // General Operation MUST be last option
    fileList.push('General Operation');

    const categories = [
      'Port Authority Tariffs',
      'Towage & Harbor Pilotage',
      'Logistics & Transport',
      'Customs & Regulatory',
      'Stevedoring & Heavy Lift',
      'Office & Facilities',
      'Fuel & Bunker',
      'Meals & Operations Welfare',
      'Others'
    ];

    // Current date and time
    const now = new Date();
    const curDate = now.toISOString().split('T')[0];
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const curTime = `${hh}:${min}`;

    QrewUI.openModal({
      title: 'Log New Expense',
      bodyHtml: `
        <form id="log-expense-form" style="display: flex; flex-direction: column; gap: 14px;">
          
          <!-- 1. File (title: File, General Operation is last) -->
          <div class="form-group" id="exp-file-group">
            <label class="form-label" for="exp-file">File *</label>
            <select id="exp-file" class="form-input" required>
              <option value="" disabled selected>Select file...</option>
              ${fileList.map(f => `<option value="${f}">${f}</option>`).join('')}
              <option value="__CUSTOM_NEW__">+New</option>
            </select>
            <div id="exp-custom-file-row" style="display: none; align-items: center; gap: 8px; margin-top: 8px;">
              <label for="exp-custom-file-input" style="font-size: 13px; font-weight: 600; color: var(--color-text-primary); white-space: nowrap; margin: 0;">New:</label>
              <input type="text" id="exp-custom-file-input" class="form-input" placeholder="Type new file name (e.g. PRJ-CTG-0045)..." style="flex: 1;">
            </div>
          </div>

          <!-- 2. Category (with Others dynamic one-line input) -->
          <div class="form-group">
            <label class="form-label" for="exp-category">Category *</label>
            <select id="exp-category" class="form-input" required>
              <option value="" disabled selected>Select category...</option>
              ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
            </select>
            <!-- One line menu where it appears 'Others:' then adding category -->
            <div id="exp-category-others-wrap" style="display: none; align-items: center; gap: 8px; margin-top: 8px;">
              <label style="font-size: 13px; font-weight: 600; color: var(--color-text-primary); white-space: nowrap; margin: 0;">Others:</label>
              <input type="text" id="exp-category-others-input" class="form-input" placeholder="Adding category..." style="flex: 1;">
            </div>
          </div>

          <div class="form-row">
            <!-- 3. Date & Time (auto appears, time can be modified or removed) -->
            <div class="form-group" style="flex: 1.2;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label class="form-label" style="margin: 0;">Date & Time *</label>
                <button type="button" id="btn-toggle-time" style="background: none; border: none; color: var(--color-text-muted); font-size: 11px; font-weight: 500; cursor: pointer; text-decoration: underline; padding: 0;">
                  ✕ Remove Time
                </button>
              </div>
              <div style="display: flex; gap: 8px; align-items: center;">
                <input type="date" id="exp-date" class="form-input" value="${curDate}" required style="flex: 1.2;">
                <div id="exp-time-wrap" style="flex: 1; display: flex; align-items: center;">
                  <input type="time" id="exp-time" class="form-input" value="${curTime}" style="width: 100%;">
                </div>
              </div>
            </div>

            <!-- 4. Amount -->
            <div class="form-group" style="flex: 0.8;">
              <label class="form-label" for="exp-amount">Amount ($ USD) *</label>
              <input type="number" step="0.01" min="0.01" id="exp-amount" class="form-input" placeholder="0.00" required>
            </div>
          </div>

          <!-- 5. Description (MUST BE LAST) -->
          <div class="form-group">
            <label class="form-label" for="exp-desc">Description *</label>
            <input type="text" id="exp-desc" class="form-input" placeholder="What was the expenditure for?" required>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn" id="btn-submit-log-expense" style="background-color: #059669; color: #FFFFFF; border: 1px solid #059669; font-weight: 600;">Save Expense</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#log-expense-form');
        const submitBtn = modalEl.querySelector('#btn-submit-log-expense');
        const fileSelect = modalEl.querySelector('#exp-file');
        const customFileRow = modalEl.querySelector('#exp-custom-file-row');
        const customFileInput = modalEl.querySelector('#exp-custom-file-input');

        const categorySelect = modalEl.querySelector('#exp-category');
        const categoryOthersWrap = modalEl.querySelector('#exp-category-others-wrap');
        const categoryOthersInput = modalEl.querySelector('#exp-category-others-input');

        const expTimeWrap = modalEl.querySelector('#exp-time-wrap');
        const btnToggleTime = modalEl.querySelector('#btn-toggle-time');
        let isTimeActive = true;

        // File interactions: new file option
        fileSelect.onchange = () => {
          if (fileSelect.value === '__CUSTOM_NEW__') {
            customFileRow.style.display = 'flex';
            customFileInput.focus();
          } else {
            customFileRow.style.display = 'none';
            customFileInput.value = '';
          }
        };

        // Category interactions: 'Others' shows dynamic one-line menu
        categorySelect.onchange = () => {
          if (categorySelect.value === 'Others') {
            categoryOthersWrap.style.display = 'flex';
            categoryOthersInput.focus();
          } else {
            categoryOthersWrap.style.display = 'none';
            categoryOthersInput.value = '';
          }
        };

        // Time interactions: removable / modify
        btnToggleTime.onclick = () => {
          isTimeActive = !isTimeActive;
          if (isTimeActive) {
            expTimeWrap.style.display = 'flex';
            btnToggleTime.textContent = '✕ Remove Time';
            btnToggleTime.style.color = 'var(--color-text-muted)';
          } else {
            expTimeWrap.style.display = 'none';
            btnToggleTime.textContent = '+ Add Time';
            btnToggleTime.style.color = 'var(--color-accent, #059669)';
          }
        };

        submitBtn.onclick = () => {
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }

          let fileProject = fileSelect.value;
          if (fileProject === '__CUSTOM_NEW__') {
            fileProject = customFileInput.value.trim();
            if (!fileProject) {
              customFileInput.focus();
              QrewUI.showToast('Please type a file name or select one.', 'warning');
              return;
            }
          }

          let category = categorySelect.value;
          if (category === 'Others') {
            const customCat = categoryOthersInput.value.trim();
            category = customCat ? `Others: ${customCat}` : 'Others';
          }

          const description = document.getElementById('exp-desc').value.trim();
          const datePart = document.getElementById('exp-date').value;
          const timePart = isTimeActive ? document.getElementById('exp-time').value : '';
          const date = (isTimeActive && timePart) ? `${datePart} ${timePart}` : datePart;
          const amount = parseFloat(document.getElementById('exp-amount').value);

          // Spent By is automatically fetched from current user login info
          const spentBy = autoSpentBy;

          // Wallet is automatically detected and deducted by createOfficeExpense
          QrewStore.createOfficeExpense(state.currentOfficeId, {
            fileProject,
            spentBy,
            category,
            description,
            date,
            amount
          });

          QrewUI.closeModal();
          QrewUI.showToast(`Expense of $${amount.toFixed(2)} recorded for "${fileProject}" (Deducted from ${spentBy}'s wallet)`, 'success');
          state.activeTab = 'expenses';
          Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };

  /**
   * Modal: Request Funds
   */
  const openRequestFundsModal = () => {
    const operationalFiles = QrewStore.getOperationalFiles(state.currentOfficeId) || [];
    const currentUser = QrewStore.getCurrentUser();
    const autoRequestedBy = (currentUser && currentUser.name) ? currentUser.name : 'Jack Rahman';

    // Build files list: all project files first, General Operation MUST be last
    const defaultProjects = [
      'PRJ-CTG-0042 (MV Meghna Harmony)',
      'PRJ-CTG-0041 (MV Northern Diamond)',
      'PRJ-CTG-0039 (MV Ocean Voyager)',
      'PRJ-CTG-0038 (MV Banglar Samriddhi)'
    ];
    const fileList = [];
    operationalFiles.forEach(f => {
      const label = `${f.fileCode} (${f.title})`;
      if (!fileList.includes(label) && !label.toLowerCase().includes('general operation')) {
        fileList.push(label);
      }
    });
    defaultProjects.forEach(p => {
      if (!fileList.includes(p) && !p.toLowerCase().includes('general operation')) {
        fileList.push(p);
      }
    });
    fileList.push('General Operation');

    const purposeCategories = [
      'Harbor Tugboat & Towage Advance',
      'Port Authority Berth & Pilotage Tariff',
      'Customs Regulatory Clearance & Manifest Stamp Duty',
      'Container Yard Equipment & Stevedoring Disbursal',
      'Vessel Fresh Water & Bunker Supply Logistics',
      'Emergency Port Security & Line Handlers Advance',
      'Operational Petty Cash Replenishment',
      'Berth Hire & Quay Access Fee'
    ];

    QrewUI.openModal({
      title: 'Request Operational Funds',
      bodyHtml: `
        <form id="request-funds-form" style="display: flex; flex-direction: column; gap: 14px;">
          
          <!-- 1. File (select dropdown, General Operation last + inline Others: custom file) -->
          <div class="form-group">
            <label class="form-label" for="req-file-project">File *</label>
            <select id="req-file-project" class="form-input" required>
              <option value="" disabled selected>Select file...</option>
              ${fileList.map(f => `<option value="${f}">${f}</option>`).join('')}
            </select>
            <!-- Google Forms/Docs style single-line Others: custom file input when General Operation is selected -->
            <div id="req-file-custom-wrap" style="display: none; align-items: center; gap: 8px; margin-top: 8px;">
              <label for="req-file-custom-input" style="font-size: 13px; font-weight: 600; color: var(--color-text-primary); white-space: nowrap; margin: 0;">Others:</label>
              <input type="text" id="req-file-custom-input" class="form-input" placeholder="Create custom file name..." style="flex: 1; border: none; border-bottom: 1.5px solid var(--color-border-strong, #94A3B8); border-radius: 0; padding: 4px 2px; background: transparent; box-shadow: none;">
            </div>
          </div>

          <!-- 2. Purpose (Title: 'Purpose', None opens same-line 'Others: [customized]' like Google Docs/Forms) -->
          <div class="form-group">
            <label class="form-label" for="req-purpose-select">Purpose *</label>
            <select id="req-purpose-select" class="form-input" required>
              <option value="" disabled selected>Select Purpose</option>
              ${purposeCategories.map(p => `<option value="${p}">${p}</option>`).join('')}
              <option value="none">None</option>
            </select>
            <!-- Same-line Google style Others: input when 'None' is selected -->
            <div id="custom-purpose-group" style="display: none; align-items: center; gap: 8px; margin-top: 8px;">
              <label for="req-purpose-custom" style="font-size: 13px; font-weight: 600; color: var(--color-text-primary); white-space: nowrap; margin: 0;">Others:</label>
              <input type="text" id="req-purpose-custom" class="form-input" placeholder="Enter customized purpose..." style="flex: 1; border: none; border-bottom: 1.5px solid var(--color-border-strong, #94A3B8); border-radius: 0; padding: 4px 2px; background: transparent; box-shadow: none;">
            </div>
          </div>

          <!-- 3. Amount Requested (Requested By removed — auto-detected from user login) -->
          <div class="form-group">
            <label class="form-label" for="req-amount">Amount Requested ($ USD) *</label>
            <input type="number" step="0.01" min="1" id="req-amount" class="form-input" placeholder="0.00" required>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" id="btn-submit-req-funds">Submit Requisition</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#request-funds-form');
        const submitBtn = modalEl.querySelector('#btn-submit-req-funds');
        const fileSelect = modalEl.querySelector('#req-file-project');
        const fileCustomWrap = modalEl.querySelector('#req-file-custom-wrap');
        const fileCustomInput = modalEl.querySelector('#req-file-custom-input');
        const purposeSelect = modalEl.querySelector('#req-purpose-select');
        const customPurposeGroup = modalEl.querySelector('#custom-purpose-group');
        const customPurposeInput = modalEl.querySelector('#req-purpose-custom');

        // File select change handler: toggle inline Others: input for General Operation
        fileSelect.onchange = () => {
          if (fileSelect.value === 'General Operation') {
            fileCustomWrap.style.display = 'flex';
            fileCustomInput.focus();
          } else {
            fileCustomWrap.style.display = 'none';
            fileCustomInput.value = '';
          }
        };

        // Toggle same-line 'Others:' input on 'none' selection
        purposeSelect.onchange = () => {
          if (purposeSelect.value === 'none') {
            customPurposeGroup.style.display = 'flex';
            customPurposeInput.setAttribute('required', 'required');
            customPurposeInput.focus();
          } else {
            customPurposeGroup.style.display = 'none';
            customPurposeInput.removeAttribute('required');
            customPurposeInput.value = '';
          }
        };

        submitBtn.onclick = () => {
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }

          let fileProject = fileSelect.value;
          if (fileProject === 'General Operation') {
            const customFile = fileCustomInput.value.trim();
            if (customFile) {
              fileProject = customFile;
            }
          }

          let purpose = purposeSelect.value;
          if (purpose === 'none') {
            purpose = customPurposeInput.value.trim();
            if (!purpose) {
              customPurposeInput.focus();
              alert('Please enter your customized purpose.');
              return;
            }
          }

          const amount = parseFloat(document.getElementById('req-amount').value);
          // Requested By automatically retrieved from logged-in user info
          const requestedBy = autoRequestedBy;

          const req = QrewStore.createOfficeRequisition(state.currentOfficeId, {
            fileProject,
            purpose,
            amount,
            category: purpose,
            requestedBy,
            wallet: 'Operations Petty Cash'
          });

          QrewUI.closeModal();
          QrewUI.showToast(`Fund requisition ${req.requisitionNo} submitted by ${requestedBy}`, 'success');
          state.activeTab = 'requisitions';
          Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };

  /**
   * Action: Delete Expense Prompt
   */
  Qrew.views.office.deleteExpensePrompt = (id) => {
    QrewUI.confirmDialog({
      title: 'Delete Expense Record?',
      message: 'Are you sure you want to delete this expense record? This will remove the voucher from the financial records.',
      confirmLabel: 'Delete Expense',
      confirmVariant: 'danger',
      onConfirm: () => {
        QrewStore.deleteOfficeExpense(id);
        QrewUI.showToast('Expense record deleted.', 'info');
        Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
      }
    });
  };

  /**
   * Modal: Staff Wallet History (opens from My Wallet History button or clicking any Organization Wallets row)
   */
  Qrew.views.office.openWalletHistoryModal = (staffName, staffRole = '', staffEmail = '') => {
    const officeId = state.currentOfficeId || Qrew.state.currentOfficeId || 'off_ctg_port';
    const target = (staffName || '').trim().toLowerCase();
    const wallet = QrewStore.getUserWallet(officeId, staffName);
    const balance = wallet ? Number(wallet.balance || 0) : 0;

    const expenses = QrewStore.getOfficeExpenses(officeId) || [];
    const requisitions = QrewStore.getOfficeRequisitions(officeId) || [];

    const history = [];

    // Credits from disbursed requisitions
    requisitions.forEach(req => {
      if ((req.requestedBy || '').trim().toLowerCase() === target && req.status === 'Disbursed') {
        history.push({
          type: 'Credit',
          date: req.disbursedAt || req.date || '',
          description: `Disbursed funds for Req: ${req.purpose || req.requisitionNo || 'N/A'}`,
          amount: Number(req.amount || 0)
        });
      }
    });

    // Debits from logged expenses
    expenses.forEach(exp => {
      if ((exp.spentBy || '').trim().toLowerCase() === target) {
        history.push({
          type: 'Debit',
          date: exp.date || '',
          description: `Expense logged: ${exp.description || 'N/A'}`,
          amount: Number(exp.amount || 0)
        });
      }
    });

    // Sort newest first by default
    history.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    const colFilters = {};
    let sortBy = 'date_desc';

    const getFilteredHistory = () => {
      return history
        .filter(item => {
          const dispDate = formatDisplayDate(item.date);
          const amtStr = `${item.type === 'Debit' ? '-' : ''}${formatMoney(item.amount)}`;
          const colVals = {
            date: dispDate,
            type: item.type,
            amount: amtStr,
            description: item.description || ''
          };
          return QrewUI.tableFilter.matches(colVals, colFilters);
        })
        .sort((a, b) => {
          switch (sortBy) {
            case 'date_asc': return String(a.date || '').localeCompare(String(b.date || ''));
            case 'type_asc': return String(a.type || '').localeCompare(String(b.type || ''));
            case 'type_desc': return String(b.type || '').localeCompare(String(a.type || ''));
            case 'amount_asc': return (Number(a.amount) || 0) - (Number(b.amount) || 0);
            case 'amount_desc': return (Number(b.amount) || 0) - (Number(a.amount) || 0);
            case 'description_asc': return String(a.description || '').localeCompare(String(b.description || ''));
            case 'description_desc': return String(b.description || '').localeCompare(String(a.description || ''));
            default: return String(b.date || '').localeCompare(String(a.date || ''));
          }
        });
    };

    const renderHistoryTableInner = (rows) => {
      const tf = QrewUI.tableFilter;
      const hl = (val, col) => tf.highlightMatch(val, (colFilters[col] && !colFilters[col].exclude && colFilters[col].value) ? colFilters[col].value : '');
      const cellCls = (col) => `ut-cell-clickable${colFilters[col] && colFilters[col].value ? ' ut-cell-selected' : ''}`;

      return `
        <div class="ut-table-wrap">
          <table class="ut-table" style="min-width: 560px;">
            <thead>
              <tr>
                ${tf.renderTh('Date', 'date', colFilters, 'width: 18%;', 'wh')}
                ${tf.renderTh('Type', 'type', colFilters, 'width: 14%;', 'wh')}
                ${tf.renderTh('Amount', 'amount', colFilters, 'width: 20%;', 'wh')}
                ${tf.renderTh('Description', 'description', colFilters, 'width: 48%;', 'wh')}
              </tr>
            </thead>
            <tbody>
              ${rows.length === 0 ? `
                <tr><td colspan="4" style="padding: 36px 16px; text-align: center; color: var(--color-text-muted);">No matching wallet transactions found.</td></tr>
              ` : rows.map(item => {
                const dispDate = formatDisplayDate(item.date);
                const amtStr = `${item.type === 'Debit' ? '-' : ''}${formatMoney(item.amount)}`;
                return `
                  <tr>
                    <td class="ut-date ${cellCls('date')}" data-filter-col="date" data-filter-val="${QrewUI.escapeHtml(dispDate)}" title="Click to filter by ${QrewUI.escapeHtml(dispDate)}">${hl(dispDate, 'date')}</td>
                    <td class="${cellCls('type')}" data-filter-col="type" data-filter-val="${QrewUI.escapeHtml(item.type)}" style="white-space: nowrap;" title="Click to filter only ${QrewUI.escapeHtml(item.type)}">
                      <span class="ut-cat-pill" style="${item.type === 'Credit' ? 'background:#ECFDF5;color:#059669;' : 'background:#FEF2F2;color:#DC2626;'}">${hl(item.type, 'type')}</span>
                    </td>
                    <td class="ut-amount ${cellCls('amount')}" data-filter-col="amount" data-filter-val="${QrewUI.escapeHtml(amtStr)}" title="Click to filter by ${QrewUI.escapeHtml(amtStr)}">${hl(amtStr, 'amount')}</td>
                    <td class="${cellCls('description')}" data-filter-col="description" data-filter-val="${QrewUI.escapeHtml(item.description)}" style="color: var(--color-text-secondary);" title="Click to filter by ${QrewUI.escapeHtml(item.description)}">${hl(item.description, 'description')}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    };

    QrewUI.openModal({
      title: `Wallet History - ${staffName}`,
      bodyHtml: `
        <div style="display: flex; flex-direction: column; gap: 12px; font-size: 13px;">
          <div style="font-size: 13px; color: var(--color-text-muted, #64748B);">
            Current Balance: <strong style="color: var(--color-text-primary, #0F172A);">${formatMoney(balance)}</strong>
          </div>

          ${history.length === 0 ? `
            <div style="padding: 36px 16px; text-align: center; color: var(--color-text-muted); border: 1px dashed var(--color-border, #CBD5E1); border-radius: 8px;">
              No wallet transactions recorded yet for ${QrewUI.escapeHtml(staffName)}.
            </div>
          ` : `
            <div id="wh-reset-bar-wrap">${QrewUI.tableFilter.renderResetBar(colFilters, '', 'wh')}</div>
            <div class="ut-card" id="wh-table-card" style="max-height: 360px; overflow-y: auto;">
              ${renderHistoryTableInner(getFilteredHistory())}
            </div>
          `}
        </div>
      `,
      onOpen: (modalEl) => {
        const card = modalEl.querySelector('#wh-table-card');
        if (!card) return;

        const bindResetBtn = () => {
          const btn = modalEl.querySelector('#wh-reset-filters');
          if (btn) {
            btn.onclick = () => {
              Object.keys(colFilters).forEach(k => delete colFilters[k]);
              refreshHistoryTable();
            };
          }
        };

        const refreshHistoryTable = (focusCol = null, caretPos = null) => {
          const rows = getFilteredHistory();
          card.innerHTML = renderHistoryTableInner(rows);
          const resetWrap = modalEl.querySelector('#wh-reset-bar-wrap');
          if (resetWrap) {
            resetWrap.innerHTML = QrewUI.tableFilter.renderResetBar(colFilters, '', 'wh');
            bindResetBtn();
          }
          if (focusCol) {
            const inp = card.querySelector(`.ut-th-filter-input[data-col="${focusCol}"]`);
            if (inp) {
              inp.focus();
              const pos = caretPos != null ? caretPos : inp.value.length;
              inp.setSelectionRange(pos, pos);
            }
          }
        };

        bindResetBtn();

        QrewUI.tableFilter.bindTableEvents(card, {
          prefix: 'wh',
          colFilters,
          onToggleCell: (col, val) => {
            if (colFilters[col] && colFilters[col].value === val && !colFilters[col].exclude) {
              delete colFilters[col];
            } else {
              colFilters[col] = { value: val, exclude: false };
            }
            refreshHistoryTable();
          },
          onEditFilter: (col, val, caret) => {
            colFilters[col] = { value: val, exclude: !!(colFilters[col] && colFilters[col].exclude) };
            refreshHistoryTable(col, caret);
          },
          onClearFilter: (col) => {
            delete colFilters[col];
            refreshHistoryTable();
          },
          onToggleExclude: (col) => {
            if (colFilters[col]) {
              colFilters[col].exclude = !colFilters[col].exclude;
              refreshHistoryTable();
            }
          },
          onToggleSort: (col) => {
            const ascKey = `${col}_asc`;
            const descKey = `${col}_desc`;
            sortBy = sortBy === ascKey ? descKey : ascKey;
            refreshHistoryTable();
          }
        });
      }
    });
  };

  /**
   * Action: Top Up Wallet
   */
  Qrew.views.office.topUpWalletPrompt = (id, name) => {
    QrewUI.openModal({
      title: `Top Up ${name}`,
      bodyHtml: `
        <div style="margin-bottom: 12px; font-size: 13px; color: var(--color-text-muted);">
          Allocate additional operating budget to this wallet.
        </div>
        <div class="form-group">
          <label class="form-label" for="topup-amount">Top Up Amount ($ USD) *</label>
          <input type="number" step="100" min="50" id="topup-amount" class="form-input" value="1000" required>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" id="btn-confirm-topup">Add Funds</button>
      `,
      onOpen: (modalEl) => {
        const confirmBtn = modalEl.querySelector('#btn-confirm-topup');
        confirmBtn.onclick = () => {
          const amt = parseFloat(document.getElementById('topup-amount').value);
          if (!amt || amt <= 0) return;
          QrewStore.topUpOfficeWallet(id, amt);
          QrewUI.closeModal();
          QrewUI.showToast(`$${amt.toLocaleString()} added to ${name}`, 'success');
          Qrew.views.office.renderFinancials(state.currentOfficeId, state.currentTenantId);
        };
      }
    });
  };
})();
