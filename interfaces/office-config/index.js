/**
 * Interface: Office Configuration Centre (App.Qrew.com/office-config)
 * Single Source of Truth: Forest Green (#4D7C3A / Dark #86C96B)
 */
(() => {
  const Qrew = window.Qrew;

  /**
   * Helper to resolve active office and tenant context safely
   */
  const resolveContext = (ctx) => {
    let officeId = (ctx && ctx.params && ctx.params.officeId) || (ctx && ctx.office && ctx.office.id) || Qrew.state.currentOfficeId;
    let tenantId = (ctx && ctx.params && ctx.params.tenantId) || (ctx && ctx.tenant && ctx.tenant.id) || Qrew.state.currentTenantId;

    let office = officeId ? QrewStore.getOfficeById(officeId) : null;
    let tenant = tenantId ? QrewStore.getTenantById(tenantId) : null;

    if (!office) {
      const allTenants = QrewStore.getTenants();
      for (const t of allTenants) {
        const offices = QrewStore.getOfficesByTenant(t.id);
        if (offices.length > 0) {
          office = offices[0];
          tenant = t;
          officeId = office.id;
          tenantId = t.id;
          break;
        }
      }
    }

    if (!tenant && office) {
      tenant = QrewStore.getTenantById(office.tenantId);
      if (tenant) tenantId = tenant.id;
    }

    if (office) {
      Qrew.state.currentOfficeId = office.id;
      Qrew.state.currentTenantId = office.tenantId;
    }

    return { officeId, tenantId, office, tenant };
  };

  /**
   * Render Configuration Overview
   */
  const renderOverview = (officeId, tenantId, ctx) => {
    const { office, tenant } = resolveContext(ctx);

    if (!office) {
      Qrew.dom.mainContent.innerHTML = QrewUI.emptyState(
        'Office Not Found',
        'The specified office configuration facility could not be found.',
        `<a href="#platform/overview" class="btn btn-secondary">Return to Platform Admin</a>`
      );
      return;
    }

    const cfg = QrewStore.getOfficeConfig(office.id);
    const templates = QrewStore.getInvoiceTemplates(office.id) || [];
    const departments = QrewStore.getDepartments(office.id) || [];
    const staff = QrewStore.getOfficeStaff(office.id) || [];
    const defaultTemplate = templates.find(t => t.isDefault) || templates[0];

    Qrew.dom.mainContent.innerHTML = `
      <div class="config-container">
        <!-- Configuration Header Card -->
        <div class="config-header-card">
          <div class="config-header-main">
            <div class="config-header-meta">
              <span class="config-badge-chip">
                <span class="config-chip-dot"></span>
                Office Configuration
              </span>
              <span class="config-parent-badge">
                ${QrewUI.getIcon('building')} ${QrewUI.escapeHtml(tenant ? tenant.name : 'Platform Tenant')}
              </span>
            </div>
            <div class="config-title-row">
              <h1 class="config-office-title">${QrewUI.escapeHtml(office.name)}</h1>
              ${QrewUI.statusBadge(office.status || 'Active')}
            </div>
            <p class="config-office-desc">
              Facility parameters, dynamic invoice calculation templates, department assignments, and permission profiles for this branch.
            </p>
          </div>
          <div class="config-header-actions">
            <a href="#office-config/invoice-templates?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-primary">
              ${QrewUI.getIcon('invoice')} Launch Template Studio
            </a>
            <a href="#office/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-secondary">
              ${QrewUI.getIcon('expand')} Switch to Office App
            </a>
          </div>
        </div>

        <!-- Metric & Status Summary Grid (3 Cards) -->
        <div class="config-summary-grid">
          <div class="config-summary-card">
            <div class="config-card-header">
              <span class="config-card-icon">${QrewUI.getIcon('mapPin')}</span>
              <span class="config-card-label">Branch Profile</span>
              <span class="config-tag">${QrewUI.escapeHtml(cfg.code || 'BRANCH')}</span>
            </div>
            <div class="config-card-body">
              <div class="config-kv-row">
                <span class="kv-label">Location</span>
                <span class="kv-value">${QrewUI.escapeHtml(office.location || 'Main Facility')}</span>
              </div>
              <div class="config-kv-row">
                <span class="kv-label">Office ID</span>
                <span class="kv-value font-mono">${QrewUI.escapeHtml(office.id)}</span>
              </div>
              <div class="config-kv-row">
                <span class="kv-label">Operating Hours</span>
                <span class="kv-value">${QrewUI.escapeHtml(cfg.operatingHours || '09:00 - 18:00')}</span>
              </div>
            </div>
          </div>

          <div class="config-summary-card">
            <div class="config-card-header">
              <span class="config-card-icon">${QrewUI.getIcon('invoice')}</span>
              <span class="config-card-label">Invoice Billing Studio</span>
              <span class="config-tag">${templates.length} Active</span>
            </div>
            <div class="config-card-body">
              <div class="config-stat-display">
                <span class="stat-number">${templates.length}</span>
                <span class="stat-caption">Spreadsheet Calculation Templates</span>
              </div>
              <div class="config-sub-info">
                <span class="sub-label">Default:</span>
                <span class="sub-value">${defaultTemplate ? QrewUI.escapeHtml(defaultTemplate.name) : 'None assigned'}</span>
              </div>
            </div>
            <div class="config-card-footer">
              <a href="#office-config/invoice-templates?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="config-link-action">
                Open Invoice Studio &rarr;
              </a>
            </div>
          </div>

          <div class="config-summary-card">
            <div class="config-card-header">
              <span class="config-card-icon">${QrewUI.getIcon('users')}</span>
              <span class="config-card-label">Departments & Team</span>
              <span class="config-tag">${departments.length} Depts</span>
            </div>
            <div class="config-card-body">
              <div class="config-stat-display">
                <span class="stat-number">${staff.length}</span>
                <span class="stat-caption">Assigned Staff Members</span>
              </div>
              <div class="config-sub-info">
                <span class="sub-label">Access Control:</span>
                <span class="sub-value">${QrewUI.escapeHtml(cfg.accessControlMode || 'Standard RFID')}</span>
              </div>
            </div>
            <div class="config-card-footer">
              <a href="#office/staff?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="config-link-action">
                View Staff Roster &rarr;
              </a>
            </div>
          </div>
        </div>

        <!-- Configuration Modules Grid (4 Cards) -->
        <div class="config-section-container">
          <div class="config-section-header">
            <div>
              <h2 class="config-section-title">Configuration Modules</h2>
              <p class="config-section-desc">Manage operational parameters, calculation formulas, and permissions for this branch.</p>
            </div>
          </div>

          <div class="config-modules-grid">
            <div class="config-module-card">
              <div class="module-card-top">
                <div class="module-icon-box">
                  ${QrewUI.getIcon('invoice')}
                </div>
                <span class="module-badge">${templates.length} Configured</span>
              </div>
              <h3 class="module-title">Invoice Templates</h3>
              <p class="module-desc">Design custom billing sheets, spreadsheet formulas, rate tokens, and multi-tier tax calculation strips.</p>
              <div class="module-footer">
                <a href="#office-config/invoice-templates?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-outline btn-sm">
                  Configure Templates &rarr;
                </a>
              </div>
            </div>

            <div class="config-module-card">
              <div class="module-card-top">
                <div class="module-icon-box">
                  ${QrewUI.getIcon('shield')}
                </div>
                <span class="module-badge">Branch Roles</span>
              </div>
              <h3 class="module-title">Roles & Permissions</h3>
              <p class="module-desc">Review and manage role assignments, supervisory hierarchies, and operational access privileges.</p>
              <div class="module-footer">
                <a href="#office-config/roles-permissions?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-outline btn-sm">
                  Review Roles &rarr;
                </a>
              </div>
            </div>

            <div class="config-module-card">
              <div class="module-card-top">
                <div class="module-icon-box">
                  ${QrewUI.getIcon('settings')}
                </div>
                <span class="module-badge">Dynamic Schema</span>
              </div>
              <h3 class="module-title">Customize Fields</h3>
              <p class="module-desc">Configure branch-specific custom metadata attributes, operational fields, and input validation schemas.</p>
              <div class="module-footer">
                <a href="#office-config/customize-fields?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-outline btn-sm">
                  Manage Fields &rarr;
                </a>
              </div>
            </div>

            <div class="config-module-card">
              <div class="module-card-top">
                <div class="module-icon-box">
                  ${QrewUI.getIcon('layers')}
                </div>
                <span class="module-badge">${QrewUI.escapeHtml(tenant ? (tenant.tier || 'Enterprise') : 'Standard')}</span>
              </div>
              <h3 class="module-title">Plans & Entitlement</h3>
              <p class="module-desc">View platform subscription parameters, concurrent facility quotas, and enabled feature modules.</p>
              <div class="module-footer">
                <a href="#office-config/plans-entitlements?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-outline btn-sm">
                  View Entitlements &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Facility Parameters & Specifications Card -->
        <div class="config-specs-card">
          <div class="config-specs-header">
            <div>
              <h3 class="specs-title">Facility Specifications & Operational Parameters</h3>
              <p class="specs-desc">Operating guidelines and facility configuration records for ${QrewUI.escapeHtml(office.name)}.</p>
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-edit-specs">
              ${QrewUI.getIcon('edit')} Edit Specifications
            </button>
          </div>
          <div class="config-specs-table-wrapper">
            <table class="config-specs-table">
              <tbody>
                <tr>
                  <td class="spec-label">Facility Tier</td>
                  <td class="spec-value">${QrewUI.escapeHtml(cfg.tier || 'Standard Branch Facility')}</td>
                  <td class="spec-label">Floor Area</td>
                  <td class="spec-value">${QrewUI.escapeHtml(cfg.floorArea || '5,000 sq ft')}</td>
                </tr>
                <tr>
                  <td class="spec-label">Max Occupancy</td>
                  <td class="spec-value">${QrewUI.escapeHtml(cfg.maxOccupancy ? cfg.maxOccupancy + ' Persons' : '50 Persons')}</td>
                  <td class="spec-label">Access Control Mode</td>
                  <td class="spec-value"><span class="spec-chip">${QrewUI.escapeHtml(cfg.accessControlMode || 'Smart Card RFID')}</span></td>
                </tr>
                <tr>
                  <td class="spec-label">Primary Contact</td>
                  <td class="spec-value font-mono">${QrewUI.escapeHtml(cfg.primaryContact || '+880 31 000000')}</td>
                  <td class="spec-label">Emergency Hotline</td>
                  <td class="spec-value font-mono">${QrewUI.escapeHtml(cfg.emergencyContact || '+880 31 999999')}</td>
                </tr>
                <tr>
                  <td class="spec-label">Active Shifts</td>
                  <td class="spec-value">${QrewUI.escapeHtml((cfg.shifts && cfg.shifts.join(', ')) || 'Standard Day (09:00 - 18:00)')}</td>
                  <td class="spec-label">Check-in Grace Period</td>
                  <td class="spec-value">${QrewUI.escapeHtml(cfg.checkInGrace || '15 mins')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Hook edit specs modal
    const editSpecsBtn = document.getElementById('btn-edit-specs');
    if (editSpecsBtn) {
      editSpecsBtn.onclick = () => {
        openEditSpecsModal(office, cfg);
      };
    }
  };

  /**
   * Modal to edit facility specifications
   */
  const openEditSpecsModal = (office, currentCfg) => {
    QrewUI.openModal({
      title: `Edit Facility Specifications — ${office.name}`,
      bodyHtml: `
        <form id="edit-specs-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="form-group">
            <label class="form-label">Facility Tier</label>
            <input type="text" class="form-input" id="spec-tier" value="${QrewUI.escapeHtml(currentCfg.tier || 'Standard Branch Facility')}">
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div class="form-group">
              <label class="form-label">Floor Area</label>
              <input type="text" class="form-input" id="spec-floor" value="${QrewUI.escapeHtml(currentCfg.floorArea || '5,000 sq ft')}">
            </div>
            <div class="form-group">
              <label class="form-label">Max Occupancy</label>
              <input type="number" class="form-input" id="spec-occupancy" value="${currentCfg.maxOccupancy || 50}">
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div class="form-group">
              <label class="form-label">Primary Contact</label>
              <input type="text" class="form-input" id="spec-contact" value="${QrewUI.escapeHtml(currentCfg.primaryContact || '+880 31 000000')}">
            </div>
            <div class="form-group">
              <label class="form-label">Emergency Hotline</label>
              <input type="text" class="form-input" id="spec-emergency" value="${QrewUI.escapeHtml(currentCfg.emergencyContact || '+880 31 999999')}">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Access Control Mode</label>
            <select class="form-select" id="spec-access">
              <option value="Smart Card RFID" ${currentCfg.accessControlMode === 'Smart Card RFID' ? 'selected' : ''}>Smart Card RFID</option>
              <option value="Biometric Fingerprint" ${currentCfg.accessControlMode === 'Biometric Fingerprint' ? 'selected' : ''}>Biometric Fingerprint</option>
              <option value="Facial Recognition" ${currentCfg.accessControlMode === 'Facial Recognition' ? 'selected' : ''}>Facial Recognition</option>
              <option value="PIN Keypad" ${currentCfg.accessControlMode === 'PIN Keypad' ? 'selected' : ''}>PIN Keypad</option>
            </select>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" id="btn-save-specs">Save Specifications</button>
      `,
      onOpen: (modalEl) => {
        const saveBtn = modalEl.querySelector('#btn-save-specs');
        if (saveBtn) {
          saveBtn.onclick = () => {
            const tier = modalEl.querySelector('#spec-tier').value.trim();
            const floorArea = modalEl.querySelector('#spec-floor').value.trim();
            const maxOccupancy = parseInt(modalEl.querySelector('#spec-occupancy').value, 10) || 50;
            const primaryContact = modalEl.querySelector('#spec-contact').value.trim();
            const emergencyContact = modalEl.querySelector('#spec-emergency').value.trim();
            const accessControlMode = modalEl.querySelector('#spec-access').value;

            QrewStore.saveOfficeConfig(office.id, {
              tier,
              floorArea,
              maxOccupancy,
              primaryContact,
              emergencyContact,
              accessControlMode
            });

            QrewUI.closeModal();
            QrewUI.showToast('Facility specifications saved successfully.', 'success');
            renderOverview(office.id, office.tenantId, {});
          };
        }
      }
    });
  };

  /**
   * Render Roles & Permissions Subview
   */
  const renderRolesPermissions = (officeId, tenantId, ctx) => {
    const { office, tenant } = resolveContext(ctx);
    if (!office) return renderOverview(officeId, tenantId, ctx);

    const roles = QrewStore.getRoles('office') || [];
    const staff = QrewStore.getOfficeStaff(office.id) || [];

    Qrew.dom.mainContent.innerHTML = `
      <div class="config-container">
        <!-- Subview Header -->
        <div class="config-subview-header">
          <div class="config-subview-title-group">
            <div class="config-subview-breadcrumbs">
              <a href="#office-config/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}">Office Config</a>
              <span class="breadcrumb-separator">/</span>
              <span>Roles & Permissions</span>
            </div>
            <h1 class="config-subview-title">Roles & Access Hierarchy</h1>
            <p class="config-subview-desc">
              Operational role definitions and access control parameters active for <strong>${QrewUI.escapeHtml(office.name)}</strong>.
            </p>
          </div>
          <div class="config-subview-actions">
            <a href="#office-config/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-secondary">
              &larr; Back to Overview
            </a>
          </div>
        </div>

        <!-- Office Role Cards Grid -->
        <div class="config-roles-grid">
          ${roles.map(role => {
      const assignedCount = staff.filter(s => s.role === role.name).length;
      return `
              <div class="config-role-card">
                <div class="role-card-header">
                  <div class="role-badge-pill">${QrewUI.getIcon('shield')} ${QrewUI.escapeHtml(role.name)}</div>
                  <span class="role-assigned-tag">${assignedCount} Staff Assigned</span>
                </div>
                <p class="role-card-desc">${QrewUI.escapeHtml(role.description)}</p>
                <div class="role-permissions-section">
                  <span class="role-perm-title">Assigned Permissions (${role.permissions.length}):</span>
                  <div class="role-perm-chips">
                    ${role.permissions.map(p => `
                      <span class="role-perm-chip font-mono">${QrewUI.escapeHtml(p)}</span>
                    `).join('')}
                  </div>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  };

  /**
   * Render Customize Fields Subview
   */
  const renderCustomizeFields = (officeId, tenantId, ctx) => {
    const { office, tenant } = resolveContext(ctx);
    if (!office) return renderOverview(officeId, tenantId, ctx);

    const standardFields = [
      { name: 'File Reference ID', key: 'file_id', type: 'Alphanumeric Code', required: true, system: true },
      { name: 'Client Organization', key: 'client_name', type: 'Entity Reference', required: true, system: true },
      { name: 'Operation / Service Category', key: 'service_cat', type: 'Dropdown Select', required: true, system: true },
      { name: 'Filing & Processing Date', key: 'filing_date', type: 'Date (ISO-8601)', required: true, system: true },
      { name: 'Operational Status', key: 'status', type: 'Enum Pill', required: true, system: true },
      { name: 'Total Recorded Expenses', key: 'total_expenses', type: 'Currency (USD)', required: false, system: true }
    ];

    Qrew.dom.mainContent.innerHTML = `
      <div class="config-container">
        <!-- Subview Header -->
        <div class="config-subview-header">
          <div class="config-subview-title-group">
            <div class="config-subview-breadcrumbs">
              <a href="#office-config/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}">Office Config</a>
              <span class="breadcrumb-separator">/</span>
              <span>Customize fields</span>
            </div>
            <h1 class="config-subview-title">Field Schema & Custom Metadata</h1>
            <p class="config-subview-desc">
              Manage input schema, validation constraints, and branch-specific field attributes for <strong>${QrewUI.escapeHtml(office.name)}</strong>.
            </p>
          </div>
          <div class="config-subview-actions">
            <button class="btn btn-primary" id="btn-add-custom-field">
              ${QrewUI.getIcon('plus')} Add Custom Field
            </button>
            <a href="#office-config/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-secondary">
              &larr; Back to Overview
            </a>
          </div>
        </div>

        <!-- Schema Table Card -->
        <div class="config-table-card">
          <div class="config-table-card-header">
            <div>
              <h3 class="table-card-title">Standard Core Fields</h3>
              <p class="table-card-desc">System-defined schema attributes enforced across all office operations.</p>
            </div>
          </div>
          <div class="table-responsive">
            <table class="config-data-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Schema Key</th>
                  <th>Data Type</th>
                  <th>Requirement</th>
                  <th>Scope</th>
                </tr>
              </thead>
              <tbody>
                ${standardFields.map(f => `
                  <tr>
                    <td class="font-semibold">${QrewUI.escapeHtml(f.name)}</td>
                    <td class="font-mono text-muted">${QrewUI.escapeHtml(f.key)}</td>
                    <td><span class="schema-type-tag">${QrewUI.escapeHtml(f.type)}</span></td>
                    <td>
                      ${f.required ? '<span class="req-badge req-yes">Required</span>' : '<span class="req-badge req-no">Optional</span>'}
                    </td>
                    <td><span class="scope-badge">Core System</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Intentional Empty/Readiness State for Custom Extensions -->
        <div class="config-empty-readiness-card">
          <div class="readiness-icon-box">
            ${QrewUI.getIcon('settings')}
          </div>
          <h3 class="readiness-title">No Custom Branch Fields Added Yet</h3>
          <p class="readiness-desc">
            Standard core fields are active. You can create custom metadata fields (e.g. Customs Declaration Number, Vessel IMO, or Port Terminal Code) tailored specifically for ${QrewUI.escapeHtml(office.name)}.
          </p>
          <button class="btn btn-primary" id="btn-add-custom-field-cta">
            ${QrewUI.getIcon('plus')} Create Custom Field
          </button>
        </div>
      </div>
    `;

    const handleAddField = () => {
      QrewUI.openModal({
        title: 'Add Custom Office Field',
        bodyHtml: `
          <form id="add-field-form" style="display:flex;flex-direction:column;gap:14px;">
            <div class="form-group">
              <label class="form-label">Field Label</label>
              <input type="text" class="form-input" id="new-field-name" placeholder="e.g. Vessel IMO Number" required>
            </div>
            <div class="form-group">
              <label class="form-label">Field Identifier Key</label>
              <input type="text" class="form-input font-mono" id="new-field-key" placeholder="e.g. vessel_imo">
            </div>
            <div class="form-group">
              <label class="form-label">Data Type</label>
              <select class="form-select" id="new-field-type">
                <option value="Text (Single Line)">Text (Single Line)</option>
                <option value="Number (Decimal / Integer)">Number (Decimal / Integer)</option>
                <option value="Date (Calendar)">Date (Calendar)</option>
                <option value="Dropdown Selection">Dropdown Selection</option>
                <option value="Boolean Checkbox">Boolean Checkbox</option>
              </select>
            </div>
            <div class="form-group">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                <input type="checkbox" id="new-field-required">
                <span>Make this field mandatory</span>
              </label>
            </div>
          </form>
        `,
        footerHtml: `
          <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
          <button class="btn btn-primary" id="btn-save-new-field">Add Field to Schema</button>
        `,
        onOpen: (modalEl) => {
          const saveBtn = modalEl.querySelector('#btn-save-new-field');
          if (saveBtn) {
            saveBtn.onclick = () => {
              const label = modalEl.querySelector('#new-field-name').value.trim();
              if (!label) {
                QrewUI.showToast('Please specify a field label.', 'warning');
                return;
              }
              QrewUI.closeModal();
              QrewUI.showToast(`Custom field "${label}" added to schema.`, 'success');
            };
          }
        }
      });
    };

    const addBtn = document.getElementById('btn-add-custom-field');
    const addBtnCta = document.getElementById('btn-add-custom-field-cta');
    if (addBtn) addBtn.onclick = handleAddField;
    if (addBtnCta) addBtnCta.onclick = handleAddField;
  };

  /**
   * Render Plans & Entitlements Subview
   */
  const renderPlansEntitlements = (officeId, tenantId, ctx) => {
    const { office, tenant } = resolveContext(ctx);
    if (!office) return renderOverview(officeId, tenantId, ctx);

    const templates = QrewStore.getInvoiceTemplates(office.id) || [];
    const staff = QrewStore.getOfficeStaff(office.id) || [];

    const planTier = tenant ? (tenant.tier || 'Enterprise Plan') : 'Enterprise Plan';

    Qrew.dom.mainContent.innerHTML = `
      <div class="config-container">
        <!-- Subview Header -->
        <div class="config-subview-header">
          <div class="config-subview-title-group">
            <div class="config-subview-breadcrumbs">
              <a href="#office-config/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}">Office Config</a>
              <span class="breadcrumb-separator">/</span>
              <span>Plans & Entitlement</span>
            </div>
            <h1 class="config-subview-title">Subscription Tier & Facility Quotas</h1>
            <p class="config-subview-desc">
              Platform capabilities and resource allocations for <strong>${QrewUI.escapeHtml(office.name)}</strong> under <strong>${QrewUI.escapeHtml(tenant ? tenant.name : 'Tenant')}</strong>.
            </p>
          </div>
          <div class="config-subview-actions">
            <a href="#office-config/overview?tenantId=${tenant ? tenant.id : ''}&officeId=${office.id}" class="btn btn-secondary">
              &larr; Back to Overview
            </a>
          </div>
        </div>

        <!-- Plan Banner -->
        <div class="config-plan-banner">
          <div class="plan-banner-icon">${QrewUI.getIcon('layers')}</div>
          <div class="plan-banner-content">
            <div class="plan-banner-tier">${QrewUI.escapeHtml(planTier)}</div>
            <p class="plan-banner-desc">
              Active enterprise contract with high-availability clustering, unlimited custom invoice templates, and multi-tier role hierarchies.
            </p>
          </div>
          <span class="badge badge-active"><span class="badge-dot"></span> Active Subscription</span>
        </div>

        <!-- Quota Allocation Cards (3 Cards) -->
        <div class="config-summary-grid">
          <div class="config-summary-card">
            <div class="config-card-header">
              <span class="config-card-icon">${QrewUI.getIcon('invoice')}</span>
              <span class="config-card-label">Invoice Templates Quota</span>
            </div>
            <div class="config-card-body">
              <div class="config-stat-display">
                <span class="stat-number">${templates.length} <span style="font-size:16px;color:var(--color-text-muted);">/ Unlimited</span></span>
                <span class="stat-caption">Spreadsheet Calculation Models</span>
              </div>
              <div class="quota-progress-track">
                <div class="quota-progress-bar" style="width: 25%;"></div>
              </div>
            </div>
          </div>

          <div class="config-summary-card">
            <div class="config-card-header">
              <span class="config-card-icon">${QrewUI.getIcon('users')}</span>
              <span class="config-card-label">Staff Allocation</span>
            </div>
            <div class="config-card-body">
              <div class="config-stat-display">
                <span class="stat-number">${staff.length} <span style="font-size:16px;color:var(--color-text-muted);">/ 50 Assigned</span></span>
                <span class="stat-caption">Active Staff Seats</span>
              </div>
              <div class="quota-progress-track">
                <div class="quota-progress-bar" style="width: ${(staff.length / 50) * 100}%;"></div>
              </div>
            </div>
          </div>

          <div class="config-summary-card">
            <div class="config-card-header">
              <span class="config-card-icon">${QrewUI.getIcon('shield')}</span>
              <span class="config-card-label">Audit Retention</span>
            </div>
            <div class="config-card-body">
              <div class="config-stat-display">
                <span class="stat-number">365 Days</span>
                <span class="stat-caption">Compliance Activity History</span>
              </div>
              <div class="quota-progress-track">
                <div class="quota-progress-bar" style="width: 100%;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature Entitlements Matrix -->
        <div class="config-table-card">
          <div class="config-table-card-header">
            <div>
              <h3 class="table-card-title">Enabled Feature Modules</h3>
              <p class="table-card-desc">Capabilities authorized for this branch under the active tenant contract.</p>
            </div>
          </div>
          <div class="table-responsive">
            <table class="config-data-table">
              <thead>
                <tr>
                  <th>Feature Capability</th>
                  <th>Category</th>
                  <th>Availability</th>
                  <th>Access Tier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="font-semibold">Spreadsheet Formula Calculation Studio</td>
                  <td>Billing Engine</td>
                  <td><span class="badge badge-active"><span class="badge-dot"></span> Enabled</span></td>
                  <td>Enterprise Core</td>
                </tr>
                <tr>
                  <td class="font-semibold">Dynamic Custom Field Attributes</td>
                  <td>Metadata Schema</td>
                  <td><span class="badge badge-active"><span class="badge-dot"></span> Enabled</span></td>
                  <td>Enterprise Core</td>
                </tr>
                <tr>
                  <td class="font-semibold">Branch Supervisory Role Overrides</td>
                  <td>Security & Access</td>
                  <td><span class="badge badge-active"><span class="badge-dot"></span> Enabled</span></td>
                  <td>Enterprise Core</td>
                </tr>
                <tr>
                  <td class="font-semibold">Multi-Currency Global Exchange Tokens</td>
                  <td>Financial Modules</td>
                  <td><span class="badge badge-active"><span class="badge-dot"></span> Enabled</span></td>
                  <td>Enterprise Core</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  };

  /**
   * Interface Registration
   */
  Qrew.registerInterface({
    id: 'office-config',
    brandHome: 'platform',

    getDomainBadge: ({ view }) => {
      const subPath = view ? `/${view}` : '';
      return {
        text: `app.qrew.com/office-config${subPath}`,
        dotColor: 'var(--panel-accent)'
      };
    },

    getSidebarConfig: ({ state, view, tenant, office }) => {
      const tenantId = tenant ? tenant.id : state.currentTenantId;
      const officeId = office ? office.id : state.currentOfficeId;
      const allOffices = [];
      QrewStore.getTenants().forEach(t => {
        QrewStore.getOfficesByTenant(t.id).forEach(o => {
          allOffices.push({ ...o, tenantName: t.name });
        });
      });

      return {
        logoHtml: `<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:#fff;">${QrewUI.getIcon('settings')}</span>`,
        logoText: 'C',
        logoBg: 'var(--panel-accent)',
        brandName: office ? office.name : 'Office Config',
        brandBadge: 'Configuration Centre',
        brandTitle: 'Go to Platform Landing Page (qrew.com)',
        picker: {
          label: '',
          optionsHtml: allOffices.map(o => `
            <option value="${o.id}" ${office && o.id === office.id ? 'selected' : ''}>${QrewUI.escapeHtml(o.name)}</option>
          `).join(''),
          onChange: (e) => {
            Qrew.state.currentOfficeId = e.target.value;
            const targetOffice = QrewStore.getOfficeById(Qrew.state.currentOfficeId);
            if (targetOffice) Qrew.state.currentTenantId = targetOffice.tenantId;
            Qrew.navigateTo(`#office-config?tenantId=${Qrew.state.currentTenantId}&officeId=${Qrew.state.currentOfficeId}`);
          }
        },
        navHtml: `
          <div class="nav-section">
            <a class="nav-item ${view === 'overview' || !view ? 'active' : ''}" href="#office-config/overview?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('overview')}</span>
              <span class="nav-label">Overview</span>
            </a>

            <div class="nav-divider"></div>

            <a class="nav-item ${view === 'invoice-templates' ? 'active' : ''}" href="#office-config/invoice-templates?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('invoice')}</span>
              <span class="nav-label">Invoice Templates</span>
            </a>
            <a class="nav-item ${view === 'roles-permissions' || view === 'roles' ? 'active' : ''}" href="#office-config/roles-permissions?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('shield')}</span>
              <span class="nav-label">Roles and Permissions</span>
            </a>

            <div class="nav-divider"></div>

            <a class="nav-item ${view === 'customize-fields' ? 'active' : ''}" href="#office-config/customize-fields?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('settings')}</span>
              <span class="nav-label">Customize fields</span>
            </a>
            <a class="nav-item ${view === 'plans-entitlements' || view === 'plans' ? 'active' : ''}" href="#office-config/plans-entitlements?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('layers')}</span>
              <span class="nav-label">Plans and Entitlement</span>
            </a>
          </div>
        `,
        footerHtml: `
          <a class="footer-action-link" href="#platform/overview" title="Back to Platform Admin" data-tooltip="Platform Admin">
            <span class="footer-action-icon">${QrewUI.getIcon('chevronLeft')}</span>
            <span class="footer-action-label">&larr; Platform Admin</span>
          </a>
        `
      };
    },

    render: (view, ctx) => {
      const { officeId, tenantId } = resolveContext(ctx);

      if (view !== 'invoice-templates') {
        if (Qrew.dom && Qrew.dom.mainContent) {
          Qrew.dom.mainContent.classList.remove('studio-mode');
        }
      }

      switch (view) {
        case 'overview':
          return renderOverview(officeId, tenantId, ctx);
        case 'invoice-templates':
          if (Qrew.views['office-config'] && Qrew.views['office-config'].renderInvoiceTemplates) {
            return Qrew.views['office-config'].renderInvoiceTemplates(officeId, tenantId, ctx);
          }
          return renderOverview(officeId, tenantId, ctx);
        case 'roles-permissions':
        case 'roles':
          return renderRolesPermissions(officeId, tenantId, ctx);
        case 'customize-fields':
          return renderCustomizeFields(officeId, tenantId, ctx);
        case 'plans-entitlements':
        case 'plans':
          if (Qrew.views.platform && Qrew.views.platform.renderPlansAndEntitlements) {
            return Qrew.views.platform.renderPlansAndEntitlements();
          }
          return Qrew.renderBlankTitledPage('Plans and Entitlement');
        default:
          return renderOverview(officeId, tenantId, ctx);
      }
    }
  });
})();
