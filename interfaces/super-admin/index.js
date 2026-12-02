/**
 * Interface: Super Admin (App.Qrew.com/Admin)
 */
(() => {
  const Qrew = window.Qrew;

  // ─── Platform Access ─────────────────────────────────────────────────────────
  const renderSuperAdminPlatformAccess = () => {
    const users = QrewStore.getPlatformUsers();
    Qrew.dom.mainContent.innerHTML = `
      <div class="page-header" style="margin-bottom:24px;">
        <div class="page-title-group">
          <h1 class="page-title">Platform Access</h1>
          <p class="page-subtitle">Create and manage platform administrator accounts, roles, and authentication security</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" onclick="QrewUI.showToast('Account creation flow coming in full build.','info')">${QrewUI.getIcon('plus')} Create Administrator</button>
        </div>
      </div>

      <div class="metrics-grid" style="margin-bottom:24px;">
        <div class="metric-card">
          <div class="metric-header"><span class="metric-label">Total Administrators</span><div class="metric-icon-wrap">${QrewUI.getIcon('users')}</div></div>
          <div class="metric-value-row"><div class="metric-value">${users.length}</div><div class="metric-subtext">Platform accounts</div></div>
        </div>
        <div class="metric-card">
          <div class="metric-header"><span class="metric-label">Super Admins</span><div class="metric-icon-wrap" style="color:var(--panel-accent);">${QrewUI.getIcon('shield')}</div></div>
          <div class="metric-value-row"><div class="metric-value">${users.filter(u=>u.platformRole==='Platform Owner').length}</div><div class="metric-subtext">Highest authority</div></div>
        </div>
        <div class="metric-card">
          <div class="metric-header"><span class="metric-label">MFA Enrolled</span><div class="metric-icon-wrap" style="color:#22c55e;">${QrewUI.getIcon('check')}</div></div>
          <div class="metric-value-row"><div class="metric-value">${users.length}</div><div class="metric-subtext">100% — mandatory</div></div>
        </div>
        <div class="metric-card">
          <div class="metric-header"><span class="metric-label">Active Accounts</span><div class="metric-icon-wrap">${QrewUI.getIcon('activity')}</div></div>
          <div class="metric-value-row"><div class="metric-value">${users.filter(u=>u.status==='Active').length}</div><div class="metric-subtext">No suspensions</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;gap:12px;">
          <div><h2 class="card-title">Administrator Accounts</h2><p class="card-subtitle">Direct-creation only — no invitations</p></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div style="position:relative;">
              <input type="text" class="form-input" placeholder="Search by name or email…" style="padding-left:30px;width:220px;" oninput="
                const q=this.value.toLowerCase();
                document.querySelectorAll('#sa-pa-table tbody tr').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(q)?'':'none';});
              ">
              <span style="position:absolute;left:9px;top:50%;transform:translateY(-50%);color:var(--color-text-muted);">${QrewUI.getIcon('search')}</span>
            </div>
            <select class="form-input" style="width:150px;font-size:13px;" onchange="
              const v=this.value;
              document.querySelectorAll('#sa-pa-table tbody tr').forEach(r=>{r.style.display=(!v||r.dataset.role===v)?'':'none';});
            ">
              <option value="">All Roles</option>
              <option value="Platform Owner">Platform Owner</option>
              <option value="Platform Admin">Platform Admin</option>
              <option value="Platform User">Platform User</option>
            </select>
          </div>
        </div>
        <div class="table-wrapper" style="border:none;box-shadow:none;">
          <table class="data-table" id="sa-pa-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Assigned Role</th>
                <th>MFA</th>
                <th>Account Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${users.map(u => `
                <tr data-role="${u.platformRole}">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="user-avatar" style="width:30px;height:30px;font-size:12px;background:var(--panel-accent);">${u.name.charAt(0).toUpperCase()}</div>
                      <strong>${QrewUI.escapeHtml(u.name)}</strong>
                    </div>
                  </td>
                  <td style="color:var(--color-text-muted);font-size:13px;">${QrewUI.escapeHtml(u.email)}</td>
                  <td>${QrewUI.roleBadge(u.platformRole, 'platform')}</td>
                  <td><span class="badge badge-active"><span class="badge-dot"></span>Enrolled</span></td>
                  <td>${QrewUI.statusBadge(u.status)}</td>
                  <td style="color:var(--color-text-muted);font-size:13px;">${u.createdAt}</td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      <button class="btn btn-secondary btn-sm" onclick="QrewUI.showToast('Role editor coming in full build.','info')" title="Edit roles">${QrewUI.getIcon('edit')}</button>
                      <button class="btn btn-secondary btn-sm" onclick="QrewUI.showToast('Account actions coming in full build.','info')" title="More actions">${QrewUI.getIcon('moreVertical')}</button>
                    </div>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-top:20px;">
        <div class="card-header"><div><h2 class="card-title">Safety Constraints</h2><p class="card-subtitle">Non-negotiable platform rules</p></div></div>
        <div style="display:flex;flex-direction:column;gap:0;">
          ${[
            ['Platform Owner is the highest authority — no second-administrator approval needed', 'Enforced'],
            ['No invitation workflow — only existing Super Admin creates accounts directly', 'Enforced'],
            ['MFA is mandatory — temporary bypass is prohibited', 'Enforced'],
            ['Platform roles are separate from tenant/office roles', 'Enforced'],
            ['Last usable Super Admin is protected from deletion/suspension', 'Enforced'],
          ].map(([rule, status], i, arr) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 20px;${i<arr.length-1?'border-bottom:1px solid var(--color-border-subtle);':''}">
              <span style="font-size:13px;">${rule}</span>
              <span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:3px;background:var(--color-danger-bg);color:var(--color-danger);border:1px solid var(--color-danger-border);">${status}</span>
            </div>`).join('')}
        </div>
      </div>
    `;
  };

  // ─── Permission Catalog ──────────────────────────────────────────────────────
  const selectedPermKeys = new Set();

  const catalogData = {
    platform: {
      id: 'platform',
      name: 'Platform Permissions',
      scopeLabel: 'Platform Scope',
      desc: 'Root-level platform governance, multi-tenant provisioning, and platform security baselines — Super Admin only',
      icon: 'shield',
      categories: {
        'Tenants Management': [
          { key: 'tenant:view', title: 'View Tenant Directory', scope: 'Platform Directory', type: 'read', description: 'Access root-level tenant directory, organization profiles, and active status.' },
          { key: 'tenant:view_details', title: 'View Tenant Details', scope: 'Tenant Configuration', type: 'read', description: 'Inspect technical contacts, plan quotas, custom domain mappings, and branch counts.' },
          { key: 'tenant:view_sensitive', title: 'View Sensitive Tenant Data', scope: 'Security Audit', type: 'read', description: 'Inspect root API tokens, cryptographic master secrets, and contract terms.' },
          { key: 'tenant:view_archived', title: 'View Archived Tenants', scope: 'Lifecycle Records', type: 'read', description: 'Browse archived and decommissioned tenant organizations and historical records.' },
          { key: 'tenant:create', title: 'Provision Tenant Workspace', scope: 'Multi-Tenant Root', type: 'write', description: 'Provision new isolated tenant organizations and initialize root data partitions.' },
          { key: 'tenant:edit', title: 'Modify Organization Settings', scope: 'Tenant Settings', type: 'write', description: 'Update legal company details, domain mappings, technical contacts, and tiers.' },
          { key: 'tenant:suspend', title: 'Suspend Organization Access', scope: 'Security Lockdown', type: 'danger', description: 'Temporarily freeze all login sessions, staff access, and API credentials.' },
          { key: 'tenant:delete', title: 'Destroy Tenant Organization', scope: 'Irreversible Cascade', type: 'danger', description: 'Permanently purge organization tenant instance, cascading across records.' }
        ],
        'Offices Provisioning': [
          { key: 'office:view', title: 'View Branch Directory', scope: 'Branch Hierarchy', type: 'read', description: 'Browse all operational branch offices, hub facilities, and regional codes.' },
          { key: 'office:view_details', title: 'View Office Details', scope: 'Branch Operations', type: 'read', description: 'Inspect departmental structures, shift schedules, and localized timezone rules.' },
          { key: 'office:view_sensitive', title: 'View Sensitive Office Data', scope: 'Branch Security', type: 'read', description: 'Access restricted branch financial balances, petty cash requisitions, and contracts.' },
          { key: 'office:view_archived', title: 'View Archived Offices', scope: 'Facility History', type: 'read', description: 'Review decommissioned branch facilities and historical operations logs.' },
          { key: 'office:create', title: 'Open Branch Office', scope: 'Branch Expansion', type: 'write', description: 'Establish new operational branch offices or port facilities under verified tenants.' },
          { key: 'office:edit', title: 'Configure Office Hub', scope: 'Branch Management', type: 'write', description: 'Update branch settings, departmental allocations, and local operating codes.' },
          { key: 'office:delete', title: 'Decommission Branch Office', scope: 'Branch Cascade', type: 'danger', description: 'Dismantle an office facility, revoking local operational access and reassigning staff.' }
        ],
        'Platform Governance': [
          { key: 'platform:view', title: 'View Platform Telemetry', scope: 'Platform Operations', type: 'read', description: 'Access platform uptime metrics, microservice telemetry, and server health logs.' },
          { key: 'platform:view_details', title: 'View Platform System Specs', scope: 'Infrastructure Audit', type: 'read', description: 'View detailed server topologies, database cluster status, and load balancer statistics.' },
          { key: 'platform:view_sensitive', title: 'View Root Secrets & Vault', scope: 'Root Security', type: 'read', description: 'Access master TLS certificates, vault secrets, and private signing keys.' },
          { key: 'platform:view_archived', title: 'View Platform Snapshots', scope: 'Deployment History', type: 'read', description: 'Inspect historical system deployments, version migrations, and disaster recovery archives.' },
          { key: 'platform:manage', title: 'Root Platform Administration', scope: 'Root Authority', type: 'write', description: 'Full administrative sovereignty to configure platform policies and administrator roles.' },
          { key: 'platform:reset', title: 'Emergency System Flush', scope: 'Emergency Protocol', type: 'danger', description: 'Force system-wide session termination, token invalidation, and emergency lockdown.' }
        ],
        'Audit & Compliance': [
          { key: 'audit:view', title: 'View Audit Logs', scope: 'Security Compliance', type: 'read', description: 'Inspect chronological, tamper-evident audit events and actor IP addresses.' },
          { key: 'audit:view_details', title: 'View Audit Diff Payloads', scope: 'Forensic Audit', type: 'read', description: 'Inspect before-and-after state mutation diffs, headers, and request parameters.' },
          { key: 'audit:view_sensitive', title: 'View Forensic Privileges', scope: 'Privileged Audit', type: 'read', description: 'Inspect elevated session actions, root actor escalations, and security alerts.' },
          { key: 'audit:view_archived', title: 'View Cold Audit Archives', scope: 'Statutory Retention', type: 'read', description: 'Access sealed cryptographic archives stored for legal compliance and regulators.' },
          { key: 'audit:export', title: 'Export Audit Archives', scope: 'Regulatory Export', type: 'write', description: 'Generate cryptographically verified compliance logs and signed audit archives.' },
          { key: 'audit:purge', title: 'Purge Expired Audit Logs', scope: 'Retention Policy', type: 'danger', description: 'Permanently purge non-statutory audit logs older than standard retention windows.' }
        ],
        'Support Access': [
          { key: 'support:view', title: 'View Support Tickets', scope: 'Support Operations', type: 'read', description: 'Browse incoming tenant support requests, ticket summaries, and status logs.' },
          { key: 'support:view_details', title: 'View Support Session Details', scope: 'Elevation Context', type: 'read', description: 'Inspect support session parameters, requested scopes, and issue descriptions.' },
          { key: 'support:view_sensitive', title: 'View Diagnostic Traces', scope: 'Diagnostic Sandbox', type: 'read', description: 'Access diagnostic traces and error payloads collected during active support.' },
          { key: 'support:view_archived', title: 'View Closed Support Sessions', scope: 'Support History', type: 'read', description: 'Review past support interventions, recorded justifications, and resolution notes.' },
          { key: 'support:request', title: 'Request Support Session', scope: 'Impersonation Gateway', type: 'write', description: 'Request time-boxed elevation to inspect tenant issues with mandatory justification.' },
          { key: 'support:revoke', title: 'Sever Active Support', scope: 'Immediate Lockdown', type: 'danger', description: 'Immediately terminate ongoing platform support sessions and invalidate elevation tokens.' }
        ],
        'Blueprints & Templates': [
          { key: 'catalog:view', title: 'View Blueprint Catalog', scope: 'Template Library', type: 'read', description: 'Browse prebuilt organizational blueprints, workflow templates, and permission bundles.' },
          { key: 'catalog:view_details', title: 'View Blueprint Schemas', scope: 'Schema Inspector', type: 'read', description: 'Inspect JSON schema definitions, workflow transition rules, and default entities.' },
          { key: 'catalog:view_sensitive', title: 'View Proprietary Blueprints', scope: 'IP Protection', type: 'read', description: 'Access proprietary organizational architectures and monetization rule graphs.' },
          { key: 'catalog:view_archived', title: 'View Deprecated Blueprints', scope: 'Template Archive', type: 'read', description: 'Browse deprecated and superseded template blueprints and migration notes.' },
          { key: 'catalog:create', title: 'Create Blueprint Template', scope: 'Template Authoring', type: 'write', description: 'Author and publish reusable organizational blueprint templates platform-wide.' },
          { key: 'catalog:edit', title: 'Modify Blueprint Schema', scope: 'Template Maintenance', type: 'write', description: 'Update blueprint stage sequences, form validations, and default field definitions.' },
          { key: 'catalog:delete', title: 'Delete Blueprint Template', scope: 'Template Removal', type: 'danger', description: 'Remove unused blueprint templates from the platform catalog.' }
        ],
        'Entitlements & Quotas': [
          { key: 'entitlement:view', title: 'View Plan Entitlements', scope: 'Plan Quotas', type: 'read', description: 'Inspect plan feature flags, operational capacity quotas, and tenant allocations.' },
          { key: 'entitlement:view_details', title: 'View Quota Consumption', scope: 'Telemetry Metering', type: 'read', description: 'Inspect real-time API call counts, storage bytes, and active user limits against plans.' },
          { key: 'entitlement:view_sensitive', title: 'View Custom Overrides', scope: 'Contract Pricing', type: 'read', description: 'View custom negotiated feature overrides, pricing arrangements, and SLA tiers.' },
          { key: 'entitlement:view_archived', title: 'View Expired Entitlements', scope: 'Quota History', type: 'read', description: 'Review historical quota expansions and expired promotional feature flags.' },
          { key: 'entitlement:manage', title: 'Override Feature Entitlements', scope: 'Quota Authority', type: 'write', description: 'Grant custom feature overrides, elevate resource limits, and tailor plan capabilities.' },
          { key: 'entitlement:revoke', title: 'Revoke Quota Elevation', scope: 'Quota Reset', type: 'danger', description: 'Revoke custom entitlement grants and return tenant to base subscription limits.' }
        ],
        'Platform Security': [
          { key: 'settings:view', title: 'View Security Baselines', scope: 'Platform Policy', type: 'read', description: 'View global security standards, MFA mandates, and password complexity rules.' },
          { key: 'settings:view_details', title: 'View Auth Configurations', scope: 'Identity Provider', type: 'read', description: 'Inspect OAuth2 client IDs, SAML 2.0 endpoints, and session timeout thresholds.' },
          { key: 'settings:view_sensitive', title: 'View Encryption Keys & Secrets', scope: 'Vault Management', type: 'read', description: 'Inspect SSO client secrets, webhook signature keys, and database encryption salts.' },
          { key: 'settings:view_archived', title: 'View Deprecated Policies', scope: 'Policy Archive', type: 'read', description: 'Review retired cryptographic policies, cipher suites, and past security baselines.' },
          { key: 'settings:manage', title: 'Govern Platform Security', scope: 'Root Governance', type: 'write', description: 'Reconfigure root authentication thresholds, session TTLs, and TLS standards.' },
          { key: 'settings:reset', title: 'Reset Security Defaults', scope: 'Policy Reset', type: 'danger', description: 'Reset platform security configuration to default hardened baselines.' }
        ]
      }
    },
    tenant: {
      id: 'tenant',
      name: 'Tenant Permissions',
      scopeLabel: 'Tenant Scope',
      desc: 'Organization-level administration, billing, branch networks, member pools, and custom RBAC policies',
      icon: 'building',
      categories: {
        'Organization & Billing': [
          { key: 'org:view', title: 'View Organization Profile', scope: 'Organization Identity', type: 'read', description: 'View company details, registered trade names, and primary operational contacts.' },
          { key: 'org:view_details', title: 'View Company Details', scope: 'Legal Registration', type: 'read', description: 'Inspect tax IDs, registered headquarters address, currency, and fiscal year settings.' },
          { key: 'org:view_sensitive', title: 'View Billing & Bank Details', scope: 'Financial Security', type: 'read', description: 'View credit card details, ACH accounts, payment gateways, and invoice statements.' },
          { key: 'org:view_archived', title: 'View Archived Invoices', scope: 'Billing Archives', type: 'read', description: 'Browse archived tax invoices, payment receipts, and closed subscription cycles.' },
          { key: 'org:edit_profile', title: 'Update Organization Profile', scope: 'Organization Settings', type: 'write', description: 'Modify legal business identity, corporate logo, locale, and default preferences.' },
          { key: 'org:manage_billing', title: 'Manage Subscriptions & Billing', scope: 'Organization Owner', type: 'write', description: 'Manage subscription tiers, payment gateways, and quota expansions (Owner only).' },
          { key: 'org:cancel_subscription', title: 'Cancel Organization Subscription', scope: 'Subscription Cancellation', type: 'danger', description: 'Cancel active paid organization subscription at end of billing cycle.' }
        ],
        'Branch Management': [
          { key: 'branch:view', title: 'View Branch Network', scope: 'Multi-Branch Directory', type: 'read', description: 'Access central list of all regional branch offices, operational codes, and statuses.' },
          { key: 'branch:view_details', title: 'View Branch Specifications', scope: 'Branch Operations', type: 'read', description: 'Inspect branch manager contacts, local operating hours, and service departments.' },
          { key: 'branch:view_sensitive', title: 'View Branch Financials', scope: 'Confidential Performance', type: 'read', description: 'View branch profit/loss statements, lease contracts, and local operational margins.' },
          { key: 'branch:view_archived', title: 'View Archived Branches', scope: 'Branch Archives', type: 'read', description: 'Inspect decommissioned or merged regional branch offices and historical ledgers.' },
          { key: 'branch:create', title: 'Commission New Branch', scope: 'Branch Expansion', type: 'write', description: 'Allocate and launch a new branch workspace with initial departmental structure.' },
          { key: 'branch:edit', title: 'Configure Branch Structure', scope: 'Branch Management', type: 'write', description: 'Reassign branch managers, operating hours, and localized service profiles.' },
          { key: 'branch:archive', title: 'Archive Inactive Branch', scope: 'Branch Lifecycle', type: 'danger', description: 'Safely suspend branch activity, lock active transactions, and preserve records.' },
          { key: 'branch:delete', title: 'Delete Empty Branch', scope: 'Branch Decommission', type: 'danger', description: 'Permanently remove an empty decommissioned branch office from the network.' }
        ],
        'Member Pool & Staffing': [
          { key: 'tenant_staff:view', title: 'Browse Member Pool', scope: 'Global Directory', type: 'read', description: 'View organization-wide staff registry, multi-office assignments, and account statuses.' },
          { key: 'tenant_staff:view_details', title: 'View Member Details', scope: 'Employee Records', type: 'read', description: 'View employee designations, linked departmental squads, and contract types.' },
          { key: 'tenant_staff:view_sensitive', title: 'View Member Sensitive Data', scope: 'HR Confidential', type: 'read', description: 'View employee compensation tiers, personal identification documents, and background checks.' },
          { key: 'tenant_staff:view_archived', title: 'View Offboarded Members', scope: 'Staff Archives', type: 'read', description: 'Browse archived records of former employees, contractors, and offboarded staff.' },
          { key: 'tenant_staff:invite', title: 'Invite Members to Pool', scope: 'Onboarding Gateway', type: 'write', description: 'Dispatch organization onboarding invitations and assign initial workspace licenses.' },
          { key: 'tenant_staff:assign_office', title: 'Transfer Staff Across Offices', scope: 'Workforce Allocation', type: 'write', description: 'Deploy staff members to specific branch offices or multi-branch floating squads.' },
          { key: 'tenant_staff:suspend', title: 'Suspend Member Access', scope: 'Account Governance', type: 'danger', description: 'Temporarily deactivate a user account across all tenant branch workspaces.' },
          { key: 'tenant_staff:revoke', title: 'Revoke Tenant Membership', scope: 'Offboarding Cascade', type: 'danger', description: 'Permanently remove a staff member from the organization and reclaim allocated seats.' }
        ],
        'Roles & PBAC Builder': [
          { key: 'role:view', title: 'Inspect Role Registry', scope: 'Access Governance', type: 'read', description: 'View prebuilt system roles, custom role definitions, and assigned permissions.' },
          { key: 'role:view_details', title: 'View Role Details & Grants', scope: 'Permission Inspector', type: 'read', description: 'Inspect exact granular permission grant keys, inheritance, and assigned user counts.' },
          { key: 'role:view_sensitive', title: 'View Privileged Roles', scope: 'Elevated RBAC', type: 'read', description: 'View custom roles with elevated administrative or financial approval privileges.' },
          { key: 'role:view_archived', title: 'View Archived Roles', scope: 'Role Archives', type: 'read', description: 'Review deprecated and decommissioned custom roles and historical assignments.' },
          { key: 'role:create', title: 'Create Custom RBAC Role', scope: 'Policy Authoring', type: 'write', description: 'Construct custom organizational roles with bespoke granular permission assignments.' },
          { key: 'role:edit', title: 'Modify Role Entitlements', scope: 'Policy Enforcement', type: 'write', description: 'Alter existing role titles, descriptions, and dynamic permission grant sets.' },
          { key: 'role:manage', title: 'Manage Custom Roles', scope: 'Full RBAC Authority', type: 'write', description: 'Full administrative management of custom roles across the organization.' },
          { key: 'role:delete', title: 'Delete Custom Role', scope: 'Role Decommission', type: 'danger', description: 'Permanently delete unassigned custom roles from the organizational security registry.' }
        ],
        'Workspace Policies': [
          { key: 'workspace:view', title: 'View Workspace Overview', scope: 'Workspace Baselines', type: 'read', description: 'View workspace settings, default configurations, and organization-wide rules.' },
          { key: 'workspace:view_details', title: 'View Workspace Defaults', scope: 'Operational Defaults', type: 'read', description: 'Inspect default numbering formats, fiscal year calendars, and localized formatting.' },
          { key: 'workspace:view_sensitive', title: 'View Security Rules & IP Filters', scope: 'Security Baseline', type: 'read', description: 'View IP allowlists, SSO enforcement rules, and multi-factor authentication mandates.' },
          { key: 'workspace:view_archived', title: 'View Policy Change Logs', scope: 'Compliance Archives', type: 'read', description: 'Inspect historical snapshots of policy modifications, approvals, and previous schemas.' },
          { key: 'workspace:manage_settings', title: 'Enforce Workspace Policies', scope: 'Governance Rules', type: 'write', description: 'Configure password rotation, IP allowlisting, session timeouts, and MFA enforcement.' },
          { key: 'workspace:manage_fields', title: 'Manage Global Custom Fields', scope: 'Schema Extensions', type: 'write', description: 'Define tenant-wide custom fields for clients, files, and project tracking.' },
          { key: 'workspace:delete_field', title: 'Delete Custom Field', scope: 'Schema Decommission', type: 'danger', description: 'Permanently remove custom field definitions and purge stored values.' }
        ]
      }
    },
    office: {
      id: 'office',
      name: 'Office Permissions',
      scopeLabel: 'Office Scope',
      desc: 'Local branch-level operational permissions — staff rosters, clients CRM, case files, financials, and inventory',
      icon: 'offices',
      categories: {
        'Clients & Parties': [
          { key: 'client:view', title: 'View Client Directory', scope: 'CRM Directory', type: 'read', description: 'View client list and basic organizational contact profiles.' },
          { key: 'client:view_details', title: 'View Client Details', scope: 'CRM Profile', type: 'read', description: 'View detailed non-sensitive client fields, billing addresses, and linked projects.' },
          { key: 'client:view_sensitive', title: 'View Sensitive Client Fields', scope: 'Confidential CRM', type: 'read', description: 'View private client financial data, banking information, and compliance contracts.' },
          { key: 'client:view_archived', title: 'View Archived Clients', scope: 'CRM Archives', type: 'read', description: 'View archived and inactive client profiles and historical audit records.' },
          { key: 'client:create', title: 'Register New Client', scope: 'Client Intake', type: 'write', description: 'Create and onboard new client accounts, billing addresses, and payment terms.' },
          { key: 'client:edit', title: 'Update Client Details', scope: 'CRM Maintenance', type: 'write', description: 'Update client contact persons, corporate identities, addresses, and account notes.' },
          { key: 'client:restore', title: 'Restore Archived Client', scope: 'CRM Restoration', type: 'write', description: 'Reactivate archived client accounts and restore operational associations.' },
          { key: 'client:archive', title: 'Archive Client Account', scope: 'Record Retention', type: 'danger', description: 'Soft-delete / archive client profiles while safeguarding linked file audit trails.' },
          { key: 'client:delete', title: 'Delete Client Record', scope: 'Irreversible Deletion', type: 'danger', description: 'Permanently delete client profiles and purge unlinked contact data.' }
        ],
        'Operational Files & Projects': [
          { key: 'file:view', title: 'View Operational Files', scope: 'File Registry', type: 'read', description: 'View operational files, case dockets, vessel consignments, and project records.' },
          { key: 'file:view_details', title: 'View File Details', scope: 'Docket Inspection', type: 'read', description: 'View detailed non-sensitive file fields, milestones, cargo items, and schedules.' },
          { key: 'file:view_sensitive', title: 'View Sensitive File Fields', scope: 'File Security', type: 'read', description: 'View confidential cargo manifests, high-value contracts, and proprietary dockets.' },
          { key: 'file:view_archived', title: 'View Archived Files', scope: 'File Archives', type: 'read', description: 'View archived and completed operational files, past projects, and sealed dockets.' },
          { key: 'file:create', title: 'Open Operational File', scope: 'Case Initiation', type: 'write', description: 'Create new operational files / projects, assign reference codes, and link clients.' },
          { key: 'file:edit', title: 'Edit Operational File', scope: 'Case Management', type: 'write', description: 'Edit operational details, milestones, cargo specifications, and team assignments.' },
          { key: 'file:advance_status', title: 'Advance Workflow Status', scope: 'Process Pipeline', type: 'write', description: 'Advance a file from one workflow status to another across pipeline gates.' },
          { key: 'file:restore', title: 'Restore Archived File', scope: 'Docket Restoration', type: 'write', description: 'Restore archived operational files back to active operational tracking.' },
          { key: 'file:archive', title: 'Archive Operational File', scope: 'Docket Archival', type: 'danger', description: 'Soft-delete / archive operational files upon job completion or client settlement.' },
          { key: 'file:delete', title: 'Delete Operational File', scope: 'Irreversible Removal', type: 'danger', description: 'Permanently delete operational files and all associated file records.' }
        ],
        'Staff & Rosters': [
          { key: 'staff:view', title: 'View Staff Directory', scope: 'Local Personnel', type: 'read', description: 'View staff directory, local branch member profiles, and active shift rosters.' },
          { key: 'staff:view_details', title: 'View Staff Details', scope: 'HR Overview', type: 'read', description: 'View detailed non-sensitive staff profile fields, skills, and emergency contacts.' },
          { key: 'staff:view_sensitive', title: 'View Sensitive Staff Data', scope: 'HR Confidential', type: 'read', description: 'View sensitive employee records, salary tiers, compensation, and ID scans.' },
          { key: 'staff:view_archived', title: 'View Archived Staff', scope: 'Staff Archives', type: 'read', description: 'View offboarded or transferred branch staff members and historical records.' },
          { key: 'staff:invite', title: 'Invite Office Staff', scope: 'Local Onboarding', type: 'write', description: 'Send email invitations and manage pending onboarding invites for branch.' },
          { key: 'staff:create', title: 'Provision Staff Account', scope: 'Direct Provisioning', type: 'write', description: 'Directly provision and create staff user accounts for local branch office.' },
          { key: 'staff:edit_role', title: 'Change Member Office Role', scope: 'Operational Authority', type: 'write', description: 'Elevate or adjust another member\'s operational role in the local branch office.' },
          { key: 'staff:revoke', title: 'Revoke Office Access', scope: 'Branch Offboarding', type: 'danger', description: 'Revoke access and remove staff from workspace, terminating active credentials.' }
        ],
        'Financials & Wallets': [
          { key: 'finance:view', title: 'View Expenses & Ledgers', scope: 'Cash Tracking', type: 'read', description: 'View expense and requisition histories, receipts, and operational ledger logs.' },
          { key: 'finance:view_details', title: 'View Expense Details', scope: 'Requisition Audit', type: 'read', description: 'View itemized breakdown of file expenses, vendor receipts, and tax calculations.' },
          { key: 'finance:view_sensitive', title: 'View Staff Wallets', scope: 'Wallet Balances', type: 'read', description: 'View staff petty cash wallets, live balances, disbursements, and audit trails.' },
          { key: 'finance:view_archived', title: 'View Closed Fiscal Archives', scope: 'Financial Archives', type: 'read', description: 'View closed fiscal period expenditure ledgers and sealed audit logs.' },
          { key: 'finance:record_expense', title: 'Record File Expense', scope: 'Expense Entry', type: 'write', description: 'Record or edit finalized operational expenses incurred against files.' },
          { key: 'finance:request_funds', title: 'Request Funds (Maker)', scope: 'Fund Requisition', type: 'write', description: 'Submit formal requests for money and cash disbursement against active files.' },
          { key: 'finance:approve_funds', title: 'Approve Funds (Checker)', scope: 'Dual-Custody Approval', type: 'write', description: 'Approve or deny money requests and requisitions (Checker role).' },
          { key: 'finance:manage_wallets', title: 'Manage Staff Wallets', scope: 'Cash Custody', type: 'write', description: 'Manually adjust staff wallet balances and disburse petty cash funds.' },
          { key: 'finance:manage_categories', title: 'Manage Expense Categories', scope: 'Chart of Accounts', type: 'write', description: 'Create, edit, and delete expense categories and cost center allocations.' },
          { key: 'finance:void_expense', title: 'Void Incurred Expense', scope: 'Ledger Reversal', type: 'danger', description: 'Void erroneous finalized expenses with mandatory ledger reversal audit trails.' }
        ],
        'Invoicing & Billing': [
          { key: 'invoice:view', title: 'View Invoices & Drafts', scope: 'Billing Ledger', type: 'read', description: 'View generated customer invoices, drafts, billing previews, and tax summaries.' },
          { key: 'invoice:view_details', title: 'View Invoice Itemization', scope: 'Line Breakdown', type: 'read', description: 'Inspect itemized service rows, rate calculations, discounts, and ledger postings.' },
          { key: 'invoice:view_sensitive', title: 'View Bank Account Details', scope: 'Payment Gateway', type: 'read', description: 'View sensitive client payment details, ACH credentials, and transaction tokens.' },
          { key: 'invoice:view_archived', title: 'View Archived Invoices', scope: 'Billing Archives', type: 'read', description: 'Browse archived customer invoices from past fiscal years and closed tax dockets.' },
          { key: 'invoice:create_draft', title: 'Create Invoice Draft', scope: 'Invoice Authoring', type: 'write', description: 'Create new invoice drafts from completed file milestones and template rules.' },
          { key: 'invoice:fill_values', title: 'Fill Invoice Rates & Quantities', scope: 'Draft Pricing', type: 'write', description: 'Enter manual numbers, rates, currency conversions, and values on drafts.' },
          { key: 'invoice:edit_line_labels', title: 'Customize Line Labels', scope: 'Invoice Presentation', type: 'write', description: 'Customize line item display labels, descriptions, and notes on drafts.' },
          { key: 'invoice:manage_optional_rows', title: 'Manage Optional Services', scope: 'Service Customization', type: 'write', description: 'Add or remove prebuilt optional service line items on invoice drafts.' },
          { key: 'invoice:author_formulas', title: 'Author Custom Formulas', scope: 'Formula Builder', type: 'write', description: 'Use draft builder mode to write custom formulas, ad-hoc rows, and edit constants.' },
          { key: 'invoice:finalize', title: 'Finalize & Issue Invoice', scope: 'Revenue Recognition', type: 'write', description: 'Finalize and freeze invoice drafts into issued invoices (Ready to Bill).' },
          { key: 'invoice:revert', title: 'Revert Invoice to Draft', scope: 'Billing Correction', type: 'write', description: 'Revert frozen or issued invoices back to draft for administrative correction.' },
          { key: 'invoice:void', title: 'Void Issued Invoice', scope: 'Invoice Cancellation', type: 'danger', description: 'Void issued or paid customer invoices with mandatory audit justification.' },
          { key: 'invoice:delete', title: 'Delete Draft Invoice', scope: 'Draft Removal', type: 'danger', description: 'Permanently delete draft invoices prior to financial freeze.' }
        ],
        'Workflows & Transitions': [
          { key: 'workflow:view', title: 'View Workflow Pipelines', scope: 'Process Engineering', type: 'read', description: 'View workflow status graphs, stage sequences, and progression criteria.' },
          { key: 'workflow:view_details', title: 'View Stage Validations', scope: 'Validation Gates', type: 'read', description: 'Inspect stage field assignments, required document uploads, and validation gates.' },
          { key: 'workflow:view_sensitive', title: 'View SLA Escalation Rules', scope: 'Process Rules', type: 'read', description: 'View sensitive workflow SLA deadlines, automated escalation alerts, and bypass rules.' },
          { key: 'workflow:view_archived', title: 'View Deprecated Pipelines', scope: 'Pipeline Archives', type: 'read', description: 'Browse decommissioned workflow status graphs and previous process configurations.' },
          { key: 'workflow:create', title: 'Create Workflow Pipeline', scope: 'Process Authoring', type: 'write', description: 'Design new workflow stage pipelines and status progression paths for office.' },
          { key: 'workflow:manage', title: 'Manage Workflow States', scope: 'Pipeline Maintenance', type: 'write', description: 'Create and edit status nodes, state transitions, and stage form requirements.' },
          { key: 'workflow:delete', title: 'Delete Workflow Schema', scope: 'Process Removal', type: 'danger', description: 'Permanently delete unused workflow schemas and transition definitions.' }
        ],
        'Inventory & Stock': [
          { key: 'inventory:view', title: 'View Stock Balances', scope: 'Stock Ledger', type: 'read', description: 'View live inventory balances, warehouse stock levels, and product catalog.' },
          { key: 'inventory:view_details', title: 'View Stock Specifications', scope: 'Warehouse Bins', type: 'read', description: 'Inspect serial numbers, warehouse storage bin locations, and SKU technical specs.' },
          { key: 'inventory:view_sensitive', title: 'View Cost & Purchase Prices', scope: 'Margin Confidentiality', type: 'read', description: 'View product cost / purchase prices and confidential vendor margin data.' },
          { key: 'inventory:view_archived', title: 'View Archived Inventory', scope: 'Stock Archives', type: 'read', description: 'Browse discontinued products, closed storage warehouses, and legacy parts.' },
          { key: 'inventory:create_product', title: 'Add New Products', scope: 'Catalog Intake', type: 'write', description: 'Add new products and equipment items to the operational catalog.' },
          { key: 'inventory:edit_product', title: 'Edit Product Details', scope: 'Catalog Maintenance', type: 'write', description: 'Edit product specifications, unit pricing, and warehouse storage assignments.' },
          { key: 'inventory:confirm_purchase', title: 'Confirm Purchase Order', scope: 'Warehouse Inward', type: 'write', description: 'Confirm purchase orders and post stock replenishment to warehouse ledgers.' },
          { key: 'inventory:confirm_sale', title: 'Confirm Sales Dispatch', scope: 'Warehouse Outward', type: 'write', description: 'Confirm sales orders and deduct dispatched items from stock ledger.' },
          { key: 'inventory:manage_categories', title: 'Manage Product Categories', scope: 'Category Hierarchy', type: 'write', description: 'Create, edit, and organize product categories, brands, and groupings.' },
          { key: 'inventory:cancel_purchase', title: 'Cancel Purchase Order', scope: 'Stock Reversal', type: 'danger', description: 'Cancel confirmed purchase orders and reverse posted stock ledger entries.' },
          { key: 'inventory:cancel_sale', title: 'Cancel Sales Dispatch', scope: 'Stock Reversal', type: 'danger', description: 'Cancel confirmed sales dispatches and return stock units to inventory.' },
          { key: 'inventory:delete_product', title: 'Delete Product from Catalog', scope: 'Catalog Purge', type: 'danger', description: 'Delete discontinued or obsolete products from the active catalog.' }
        ]
      }
    }
  };

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const ICONS = {
    platform: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    tenant: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/>',
    office: '<path d="M3 21h18M19 21v-4M19 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v17M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'
  };

  const svg = (n, s = 16, sw = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n === 'check' ? 3.5 : sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  const TYPES = [
    { id: 'read', label: 'View', icon: 'eye' },
    { id: 'write', label: 'Modify', icon: 'pen' },
    { id: 'danger', label: 'Destructive', icon: 'alert' }
  ];

  function showToast(message) {
    if (window.QrewUI && window.QrewUI.showToast) {
      window.QrewUI.showToast(message, 'info');
      return;
    }
    const toasts = $('toasts');
    if (!toasts) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = message;
    toasts.appendChild(t);
    void t.offsetWidth;
    t.classList.add('show');
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 250); }, 2200);
  }

  const rowHtml = (p, gid) => `
    <label class="row" data-key="${esc(p.key)}" data-type="${p.type}" data-search="${esc((p.key + ' ' + p.title + ' ' + p.description + ' ' + p.scope).toLowerCase())}">
      <input type="checkbox" class="p-in" value="${esc(p.key)}" data-gid="${gid}" ${selectedPermKeys.has(p.key) ? 'checked' : ''}>
      <span class="box">${svg('check', 12)}</span>
      <span class="main">
        <span class="t">${esc(p.title)}${/sensitive$/.test(p.key) ? `<span class="flag">${svg('lock', 11)}Sensitive</span>` : ''}</span>
        <span class="d">${esc(p.description)}</span>
      </span>
      <span class="meta"><code>${esc(p.key)}</code><span>${esc(p.scope)}</span></span>
    </label>`;

  const C = {
    selectedKeys: selectedPermKeys,
    activeTab: 'platform',
    activeFilter: 'all',
    searchQuery: '',
    catalogData: catalogData,
    io: null,

    getTabPerms(id) {
      return Object.values((catalogData[id] || catalogData.platform).categories).flat();
    },

    init() {
      const tabsEl = $('tabs');
      if (tabsEl) {
        tabsEl.innerHTML = Object.values(catalogData).map(t => `
          <button type="button" class="tab" role="tab" data-tab="${t.id}" aria-selected="false">
            ${svg(t.id, 16)}<span>${esc(t.name.replace(' Permissions', ''))}</span>
            <span class="tc">${C.getTabPerms(t.id).length}</span>
            <span class="ts" id="ts-${t.id}" hidden></span>
          </button>`).join('');

        tabsEl.onclick = e => {
          const b = e.target.closest('.tab');
          if (b) { C.switchTab(b.dataset.tab); }
        };
      }

      const searchInput = $('search');
      if (searchInput) {
        searchInput.oninput = e => C.filterBySearch(e.target.value);
      }

      const segEl = $('seg');
      if (segEl) {
        segEl.onclick = e => {
          const b = e.target.closest('button');
          if (b) C.filterByType(b.dataset.filter);
        };
      }

      const clearF = $('clear-f');
      if (clearF) {
        clearF.onclick = () => {
          if (searchInput) searchInput.value = '';
          C.searchQuery = '';
          C.filterByType('all');
        };
      }

      const railEl = $('rail');
      if (railEl) {
        railEl.onclick = e => {
          const b = e.target.closest('.rail-i');
          if (b) {
            const target = $('cat-' + b.dataset.cat);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        };
      }

      const contentEl = $('content');
      if (contentEl) {
        contentEl.onchange = e => {
          const el = e.target;
          if (el.classList.contains('p-in')) {
            el.checked ? selectedPermKeys.add(el.value) : selectedPermKeys.delete(el.value);
            C.updateUI();
          } else if (el.classList.contains('g-in')) {
            C.setRows(C.visibleRows(el.closest('.group')), el.checked);
          }
        };

        contentEl.onclick = e => {
          const gb = e.target.closest('[data-act="group"]');
          if (gb) {
            const grp = gb.closest('.group');
            const rows = C.visibleRows(grp);
            const on = !rows.every(r => selectedPermKeys.has(r.dataset.key));
            C.setRows(rows, on);
            showToast(`${on ? 'Selected' : 'Deselected'} ${rows.length} ${gb.dataset.label} permissions`);
            return;
          }
          const b = e.target.closest('[data-act="cat"]');
          if (!b) return;
          const sec = b.closest('.cat'), rows = C.visibleRows(sec);
          const on = !rows.every(r => selectedPermKeys.has(r.dataset.key));
          C.setRows(rows, on);
          showToast(`${on ? 'Selected' : 'Deselected'} ${rows.length} in ${sec.querySelector('h2').textContent}`);
        };
      }

      C.switchTab(C.activeTab || 'platform');
    },

    switchTab(id) {
      if (!catalogData[id]) id = 'platform';
      C.activeTab = id;
      document.querySelectorAll('.tab').forEach(b => {
        const on = b.dataset.tab === id;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });

      const sub = $('subtitle');
      if (sub) sub.textContent = catalogData[id].desc;

      C.render(id);
      C.applyFilterAndSearch();
      C.updateUI();
      C.spy();
    },

    render(id) {
      const cats = Object.entries(catalogData[id].categories);
      const railEl = $('rail');
      const contentEl = $('content');
      if (!contentEl) return;

      if (railEl) {
        railEl.innerHTML = cats.map(([c], i) => `
          <button type="button" class="rail-i ${i === 0 ? 'on' : ''}" data-cat="${slug(c)}">
            <span>${esc(c)}</span>
            <span class="rc" data-rc="${slug(c)}"></span>
          </button>`).join('');
      }

      contentEl.innerHTML = cats.map(([c, perms]) => {
        const cs = slug(c);
        return `
        <section class="cat" id="cat-${cs}" data-cat="${cs}" aria-labelledby="h-${cs}">
          <div class="cat-h">
            <h2 id="h-${cs}">${esc(c)}</h2>
            <span class="cat-s"></span>
            <button type="button" class="link" data-act="cat"></button>
          </div>
          ${TYPES.map(T => {
            const ps = perms.filter(p => p.type === T.id);
            if (!ps.length) return '';
            const gid = cs + '-' + T.id;
            return `
            <div class="group ${T.id}">
              <div class="g-h" data-gid="${gid}">
                <label style="display:inline-flex;align-items:center;gap:10px;cursor:pointer;">
                  <input type="checkbox" class="g-in" aria-label="Select all ${T.label.toLowerCase()} permissions in ${esc(c)}">
                  <span class="box">${svg('check', 12)}<i></i></span>
                  <span class="g-t">${svg(T.icon, 15)}${T.label}</span>
                  <span class="g-c">(${ps.length})</span>
                </label>
                <div class="g-act">
                  <span class="g-s"></span>
                  <button type="button" class="g-btn" data-act="group" data-label="${T.label}">Select all ${T.label}</button>
                </div>
              </div>
              ${ps.map(p => rowHtml(p, gid)).join('')}
            </div>`;
          }).join('')}
        </section>`;
      }).join('');
    },

    visibleRows(root) {
      return [...(root || $('content')).querySelectorAll('.row:not([hidden])')];
    },

    setRows(rows, on) {
      rows.forEach(r => {
        const i = r.querySelector('.p-in');
        if (i) {
          i.checked = on;
          on ? selectedPermKeys.add(i.value) : selectedPermKeys.delete(i.value);
        }
      });
      C.updateUI();
    },

    toggleAllInActiveTab() {
      const rows = C.visibleRows();
      const on = !rows.every(r => selectedPermKeys.has(r.dataset.key));
      C.setRows(rows, on);
      showToast(`${on ? 'Selected' : 'Deselected'} ${rows.length} permissions in ${catalogData[C.activeTab].name}`);
    },

    clearAll() {
      selectedPermKeys.clear();
      document.querySelectorAll('.p-in').forEach(i => (i.checked = false));
      C.updateUI();
      showToast('Selection cleared');
    },

    async copyKeys() {
      try {
        await navigator.clipboard.writeText([...selectedPermKeys].join('\n'));
        showToast(`Copied ${selectedPermKeys.size} permission keys`);
      } catch (err) {
        showToast('Copy failed. Check clipboard permissions.');
      }
    },

    filterByType(type) {
      C.activeFilter = type || 'all';
      document.querySelectorAll('#seg button').forEach(b => {
        const on = b.dataset.filter === C.activeFilter;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      C.applyFilterAndSearch();
      C.updateUI();
    },

    filterBySearch(q) {
      C.searchQuery = (q || '').toLowerCase().trim();
      C.applyFilterAndSearch();
      C.updateUI();
    },

    applyFilterAndSearch() {
      const q = C.searchQuery, f = C.activeFilter;
      let shown = 0;
      const contentEl = $('content');
      if (!contentEl) return;

      contentEl.querySelectorAll('.row').forEach(r => {
        const ok = (!q || r.dataset.search.includes(q)) && (f === 'all' || r.dataset.type === f);
        r.hidden = !ok;
        if (ok) shown++;
      });
      contentEl.querySelectorAll('.group').forEach(g => (g.hidden = !g.querySelector('.row:not([hidden])')));
      contentEl.querySelectorAll('.cat').forEach(s => {
        const none = !s.querySelector('.row:not([hidden])');
        s.hidden = none;
        const rb = document.querySelector(`#rail [data-cat="${s.dataset.cat}"]`);
        if (rb) rb.hidden = none;
      });
      const empty = $('empty');
      if (empty) empty.hidden = shown > 0;
    },

    spy() {
      if (C.io) C.io.disconnect();
      if (!window.IntersectionObserver) return;
      C.io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          document.querySelectorAll('.rail-i').forEach(b => b.classList.toggle('on', b.dataset.cat === e.target.dataset.cat));
        });
      }, { rootMargin: '-170px 0px -65% 0px' });
      document.querySelectorAll('.cat').forEach(s => C.io.observe(s));
    },

    updateUI() {
      const S = selectedPermKeys;
      const contentEl = $('content');
      if (!contentEl) return;

      contentEl.querySelectorAll('.cat').forEach(sec => {
        const rows = [...sec.querySelectorAll('.row')];
        const n = rows.filter(r => S.has(r.dataset.key)).length;
        const vis = rows.filter(r => !r.hidden);
        const st = sec.querySelector('.cat-s');
        if (st) {
          st.textContent = `${n} of ${rows.length} selected`;
          st.classList.toggle('on', n > 0);
        }
        const catBtn = sec.querySelector('[data-act="cat"]');
        if (catBtn) {
          catBtn.textContent = vis.length && vis.every(r => S.has(r.dataset.key)) ? 'Deselect all' : 'Select all';
        }
        const rc = document.querySelector(`#rail [data-rc="${sec.dataset.cat}"]`);
        if (rc) {
          rc.textContent = n ? `${n}/${rows.length}` : rows.length;
          rc.classList.toggle('on', n > 0);
        }
      });

      contentEl.querySelectorAll('.group').forEach(g => {
        const rows = [...g.querySelectorAll('.row')];
        const n = rows.filter(r => S.has(r.dataset.key)).length;
        const i = g.querySelector('.g-in');
        if (i) {
          i.checked = n === rows.length && rows.length > 0;
          i.indeterminate = n > 0 && n < rows.length;
        }
        const gs = g.querySelector('.g-s');
        if (gs) {
          gs.textContent = `${n} of ${rows.length} selected`;
          gs.classList.toggle('on', n > 0);
        }
        const gb = g.querySelector('.g-btn');
        if (gb) {
          const allOn = n === rows.length && rows.length > 0;
          gb.classList.toggle('on', allOn);
          gb.textContent = allOn ? `Deselect all ${gb.dataset.label}` : `Select all ${gb.dataset.label}`;
        }
      });

      const tabs = Object.keys(catalogData);
      tabs.forEach(t => {
        const n = C.getTabPerms(t).filter(p => S.has(p.key)).length;
        const b = $('ts-' + t);
        if (b) {
          b.hidden = !n;
          b.textContent = `${n} selected`;
        }
      });

      const perms = C.getTabPerms(C.activeTab);
      const scopeSel = $('scope-sel');
      if (scopeSel) {
        scopeSel.textContent = `${perms.filter(p => S.has(p.key)).length} of ${perms.length} selected`;
      }

      const vis = C.visibleRows();
      const allVis = vis.length > 0 && vis.every(r => S.has(r.dataset.key));
      const filtered = C.searchQuery || C.activeFilter !== 'all';
      const btn = $('btn-all');
      if (btn) {
        btn.disabled = !vis.length;
        btn.textContent = allVis ? 'Deselect all' : filtered ? `Select ${vis.length} shown` : `Select all ${vis.length}`;
      }

      const danger = tabs.flatMap(t => C.getTabPerms(t)).filter(p => p.type === 'danger' && S.has(p.key)).length;
      const barN = $('bar-n');
      const barT = $('bar-t');
      const barD = $('bar-d');
      const bar = $('bar');

      if (barN) barN.textContent = S.size;
      if (barT) barT.textContent = S.size === 1 ? 'permission selected' : 'permissions selected';
      if (barD) {
        barD.hidden = !danger;
        barD.textContent = `${danger} destructive`;
      }
      if (bar) bar.classList.toggle('show', S.size > 0);
    }
  };
  window.QrewPermCatalog = C;

  const renderPermissionCatalog = () => {
    const curTab = catalogData[window.QrewPermCatalog.activeTab] || catalogData.platform;

    Qrew.dom.mainContent.innerHTML = `
      <style id="perm-catalog-custom-styles">
        ${"\n:root{\n  --bg: var(--color-bg, #F8FAFC);\n  --surface: var(--color-surface-white, #FFFFFF);\n  --sub: var(--color-surface, #F1F5F9);\n  --hover: var(--color-surface-hover, #E2E8F0);\n  --ink: var(--color-text-primary, #0F172A);\n  --muted: var(--color-text-muted, #64748B);\n  --line: var(--color-border, #E2E8F0);\n  --line-strong: var(--color-border-strong, #CBD5E1);\n  --accent: var(--panel-accent, #2563EB);\n  --accent-soft: var(--panel-accent-light, #EFF6FF);\n  --on-accent: #FFFFFF;\n  --danger: var(--color-danger, #DC2626);\n  --danger-bg: var(--color-danger-bg, #FEF2F2);\n  --danger-line: var(--color-danger-border, #FECACA);\n  --warn: var(--color-warning, #D97706);\n  --warn-bg: var(--color-warning-bg, #FFFBEB);\n  --bar-danger: #F87171;\n  --sans: var(--font-family, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif);\n  --mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);\n}\n[data-theme=dark], body.dark-mode {\n  --bg: #0B1220;\n  --surface: #151F32;\n  --sub: #1E293B;\n  --hover: #293548;\n  --ink: #F1F5F9;\n  --muted: #94A3B8;\n  --line: #293548;\n  --line-strong: #334155;\n  --accent: #60A5FA;\n  --accent-soft: rgba(96, 165, 250, 0.16);\n  --on-accent: #0B1220;\n  --danger: #EF4444;\n  --danger-bg: rgba(239, 68, 68, 0.16);\n  --danger-line: rgba(239, 68, 68, 0.32);\n  --warn: #F59E0B;\n  --warn-bg: rgba(245, 158, 11, 0.16);\n  --bar-danger: #F87171;\n}\n*{box-sizing:border-box;margin:0;padding:0}\n[hidden]{display:none!important}\n@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\nbody{background:var(--bg);color:var(--ink);font:14px/1.5 var(--sans);-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}\nbutton{font:inherit;color:inherit;cursor:pointer}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.app{max-width:1280px;margin:0 auto;padding:0 24px 120px}\n\n.top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:28px 0 20px}\n.brand{display:flex;align-items:center;gap:14px}\n.logo{width:38px;height:38px;border-radius:10px;background:var(--accent);color:var(--on-accent);display:grid;place-items:center;font-weight:700;font-size:19px}\nh1{font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-.02em}\n.sub{color:var(--muted);font-size:14px;margin-top:2px;max-width:70ch}\n.btn{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border:1px solid var(--line);border-radius:8px;background:var(--surface);font-size:13px;font-weight:600;white-space:nowrap;transition:border-color .15s,background .15s}\n.btn:hover:not(:disabled){border-color:var(--line-strong);background:var(--hover)}\n.btn:disabled{opacity:.5;cursor:default}\n\n.chrome{position:sticky;top:0;z-index:20;margin:0 -24px;padding:0 24px;background:var(--bg);border-bottom:1px solid var(--line)}\n.tabs{display:flex;gap:28px;overflow-x:auto}\n.tab{display:inline-flex;align-items:center;gap:8px;padding:12px 2px 13px;border:0;border-bottom:2px solid transparent;background:none;color:var(--muted);font-weight:600;white-space:nowrap;transition:color .15s}\n.tab:hover{color:var(--ink)}\n.tab.on{color:var(--ink);border-bottom-color:var(--accent)}\n.tab.on>svg{color:var(--accent)}\n.tc{font-size:12px;font-weight:600;padding:0 7px;border-radius:99px;background:var(--hover);color:var(--muted)}\n.ts{font-size:12px;font-weight:600;padding:0 8px;border-radius:99px;background:var(--accent);color:var(--on-accent)}\n.toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 0}\n.search{position:relative;flex:1 1 280px;max-width:420px}\n.search>svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none}\n.search input{width:100%;height:38px;padding:0 36px 0 36px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit;font-size:14px}\n.search input::placeholder{color:var(--muted)}\n.search input:focus{outline:2px solid var(--accent);outline-offset:0;border-color:var(--accent)}\nkbd{position:absolute;right:10px;top:50%;transform:translateY(-50%);font:500 11px var(--mono);color:var(--muted);border:1px solid var(--line);border-radius:4px;padding:0 5px;pointer-events:none}\n.search input:focus~kbd,.search input:not(:placeholder-shown)~kbd{display:none}\n.seg{display:inline-flex;padding:3px;gap:2px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}\n.seg button{border:0;background:none;padding:5px 12px;border-radius:7px;font-size:13px;font-weight:600;color:var(--muted)}\n.seg button:hover{color:var(--ink)}\n.seg button.on{background:var(--ink);color:var(--bg)}\n.tb-end{margin-left:auto;display:flex;align-items:center;gap:12px}\n.muted{color:var(--muted);font-size:13px}\n\n.layout{display:grid;grid-template-columns:minmax(0,1fr) 232px;gap:48px;align-items:start;padding-top:28px}\n.rail{position:sticky;top:calc(var(--chrome-h,112px) + 24px);display:flex;flex-direction:column;gap:1px;max-height:calc(100vh - var(--chrome-h,112px) - 48px);overflow:auto;border-left:1px solid var(--line);padding-left:12px;}\n.rail-i{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border:0;border-left:2px solid var(--line);background:none;color:var(--muted);font-size:13.5px;font-weight:500;text-align:left}\n.rail-i:hover{color:var(--ink);background:var(--hover)}\n.rail-i.on{color:var(--ink);border-left-color:var(--accent);background:var(--hover)}\n.rc{font-size:12px;color:var(--muted)}\n.rc.on{color:var(--accent);font-weight:700}\n\n.cat{margin-bottom:44px;scroll-margin-top:calc(var(--chrome-h,112px) + 20px)}\n.cat-h{display:flex;align-items:baseline;gap:14px;margin-bottom:14px}\nh2{font-size:20px;font-weight:700;letter-spacing:-.015em;line-height:1.3}\n.cat-s{color:var(--muted);font-size:13px}\n.cat-s.on{color:var(--accent);font-weight:600}\n.link{margin-left:auto;border:0;background:none;color:var(--accent);font-size:13px;font-weight:600}\n.link:hover{text-decoration:underline;text-underline-offset:3px}\n\n.group{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-bottom:14px}\n.g-h{display:flex;align-items:center;gap:10px;padding:10px 16px;background:var(--sub);border-bottom:1px solid var(--line);font-size:13px;font-weight:600;cursor:pointer;position:relative}\n.g-t{display:inline-flex;align-items:center;gap:7px}\n.g-c{color:var(--muted);font-weight:500}\n.g-s{margin-left:auto;color:var(--muted);font-weight:500}\n.g-s.on{color:var(--accent);font-weight:600}\n.g-act{margin-left:auto;display:inline-flex;align-items:center;gap:8px;}\n.g-btn{padding:3px 10px;font-size:11.5px;font-weight:600;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;transition:all .15s;}\n.g-btn:hover{border-color:var(--accent);color:var(--accent);background:var(--hover);}\n.group.danger .g-btn{border-color:var(--danger-line);color:var(--danger);}\n.group.danger .g-btn:hover{background:var(--danger-bg);}\n.g-btn.on{background:var(--accent);color:var(--on-accent);border-color:var(--accent);}\n.group.danger .g-btn.on{background:var(--danger);color:#fff;border-color:var(--danger);}\n\n.group.danger{border-color:var(--danger-line)}\n.group.danger .g-h{background:var(--danger-bg);border-color:var(--danger-line);color:var(--danger)}\n.group.danger .g-c,.group.danger .g-s{color:var(--danger);opacity:.85}\n\n.row{position:relative;display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:4px 14px;align-items:start;padding:13px 16px;border-top:1px solid var(--line);cursor:pointer;transition:background .12s}\n.g-h+.row{border-top:0}\n.row:hover{background:var(--hover)}\n.row:has(input:checked){background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}\n.group.danger .row:has(input:checked){background:var(--danger-bg);box-shadow:inset 3px 0 0 var(--danger)}\ninput.p-in,input.g-in{position:absolute;opacity:0;width:18px;height:18px;margin:0}\n.box{width:18px;height:18px;margin-top:1px;border:1.5px solid var(--line-strong);border-radius:5px;background:var(--surface);color:var(--on-accent);display:grid;place-items:center;transition:background .12s,border-color .12s}\n.box svg{opacity:0}\n.box i{display:none;width:8px;height:2px;background:var(--on-accent);border-radius:1px}\ninput:checked+.box{background:var(--accent);border-color:var(--accent)}\ninput:checked+.box svg{opacity:1}\ninput:indeterminate+.box{background:var(--accent);border-color:var(--accent)}\ninput:indeterminate+.box svg{display:none}\ninput:indeterminate+.box i{display:block}\n.group.danger input:checked+.box,.group.danger input:indeterminate+.box{background:var(--danger);border-color:var(--danger)}\ninput:focus-visible+.box{outline:2px solid var(--accent);outline-offset:2px}\n.main{display:flex;flex-direction:column;gap:2px;min-width:0}\n.t{font-weight:600;font-size:14px}\n.d{color:var(--muted);font-size:13px;max-width:68ch}\n.flag{display:inline-flex;align-items:center;gap:4px;margin-left:10px;padding:0 8px;border-radius:99px;background:var(--warn-bg);color:var(--warn);font-size:11.5px;font-weight:600;vertical-align:1px}\n.meta{display:flex;flex-direction:column;align-items:flex-end;gap:1px;font-size:12px;color:var(--muted)}\n.meta code{font:500 12px var(--mono);color:var(--ink)}\n.empty{padding:56px 0;text-align:center;color:var(--muted)}\n.empty .link{display:block;margin:8px auto 0}\n\n.bar{position:fixed;left:50%;bottom:20px;transform:translate(-50%,16px);z-index:30;display:flex;align-items:center;gap:14px;padding:9px 10px 9px 18px;max-width:calc(100vw - 24px);background:var(--ink);color:var(--bg);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.28);opacity:0;visibility:hidden;transition:opacity .2s,transform .2s,visibility 0s .2s}\n.bar.show{opacity:1;visibility:visible;transform:translate(-50%,0);transition-delay:0s}\n.bar b{font-size:15px}\n.bar-d{color:var(--bar-danger);font-weight:600}\n.bar button{border:1px solid rgba(128,128,128,.55);background:none;border-radius:8px;padding:6px 12px;font-size:13px;font-weight:600}\n.bar button.pri{background:var(--bg);color:var(--ink);border-color:var(--bg)}\n.toasts{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);display:flex;flex-direction:column;gap:8px;align-items:center;z-index:40;pointer-events:none}\n.toast{background:var(--ink);color:var(--bg);padding:9px 16px;border-radius:8px;font-size:13px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:0;transform:translateY(8px);transition:opacity .2s,transform .2s}\n.toast.show{opacity:1;transform:none}\n\n@media(max-width:900px){\n.layout{grid-template-columns:1fr;gap:20px}\n.rail{position:static;flex-direction:row;overflow-x:auto;max-height:none;gap:8px;padding-bottom:4px}\n.rail-i{border:1px solid var(--line);border-radius:99px;background:var(--surface);white-space:nowrap}\n.rail-i.on{border-color:var(--accent)}\n}\n@media(max-width:680px){\n.app{padding:0 16px 120px}.chrome{margin:0 -16px;padding:0 16px}\n.tb-end{margin-left:0;width:100%;justify-content:space-between}\n.row{grid-template-columns:20px minmax(0,1fr)}\n.meta{grid-column:2;flex-direction:row;flex-wrap:wrap;align-items:center;gap:4px 12px}\n.bar{gap:10px;padding-left:14px}.bar .hide-s{display:none}\n}\n"}
        .app { padding: 0 0 100px 0; max-width: 1360px; margin: 0 auto; }
        .chrome { top: var(--topbar-height, 60px); }
        .rail { top: calc(var(--topbar-height, 60px) + 24px); }
      </style>

      <div class="app">
        <header class="top">
          <div class="brand">
            <div class="logo" aria-hidden="true">Q</div>
            <div>
              <h1>Permission catalog</h1>
              <p class="sub" id="subtitle">${curTab.desc}</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <a href="/permission-catalog.html" target="_blank" class="btn" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
              ${svg('external', 14)} Open Standalone View
            </a>
          </div>
        </header>

        <div class="chrome" id="chrome">
          <div class="tabs" id="tabs" role="tablist" aria-label="Permission scope"></div>
          <div class="toolbar">
            <div class="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input type="text" id="search" placeholder="Search name, key or description" aria-label="Search permissions" autocomplete="off">
              <kbd>/</kbd>
            </div>
            <div class="seg" id="seg" role="group" aria-label="Filter by access type">
              <button type="button" class="on" data-filter="all" aria-pressed="true">All</button>
              <button type="button" data-filter="read" aria-pressed="false">View</button>
              <button type="button" data-filter="write" aria-pressed="false">Modify</button>
              <button type="button" data-filter="danger" aria-pressed="false">Destructive</button>
            </div>
            <div class="tb-end">
              <span class="muted" id="scope-sel"></span>
              <button type="button" class="btn" id="btn-all" onclick="QrewPermCatalog.toggleAllInActiveTab()"></button>
            </div>
          </div>
        </div>

        <div class="layout" id="panel" role="tabpanel">
          <!-- Left: Main Permission Content -->
          <main>
            <div id="content"></div>
            <div class="empty" id="empty" hidden>
              <p>No permissions match your search or filter.</p>
              <button type="button" class="link" id="clear-f">Clear search and filter</button>
            </div>
          </main>

          <!-- Right: Category Rail Navigation -->
          <nav class="rail" id="rail" aria-label="Categories"></nav>
        </div>
      </div>

      <div class="bar" id="bar" role="region" aria-label="Selection summary">
        <span><b id="bar-n">0</b> <span id="bar-t">selected</span></span>
        <span class="bar-d" id="bar-d" hidden></span>
        <button type="button" onclick="QrewPermCatalog.clearAll()">Clear</button>
        <button type="button" class="pri" onclick="QrewPermCatalog.copyKeys()">Copy keys</button>
      </div>
      <div class="toasts" id="toasts" role="status" aria-live="polite"></div>
    `;

    window.QrewPermCatalog.init();
  };


  // ─── Platform Settings ───────────────────────────────────────────────────────
  const renderSuperAdminPlatformSettings = () => {
    Qrew.dom.mainContent.innerHTML = `
      <div class="page-header" style="margin-bottom:24px;">
        <div class="page-title-group">
          <h1 class="page-title">Platform Settings</h1>
          <p class="page-subtitle">Global Qrew platform policies and security controls — Super Admin only</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" onclick="QrewUI.showToast('Changes saved.','success')">${QrewUI.getIcon('check')} Save Changes</button>
        </div>
      </div>

      <div style="background:var(--color-danger-bg);border:1px solid var(--color-danger-border);border-radius:var(--radius-md);padding:12px 16px;margin-bottom:24px;display:flex;align-items:center;gap:10px;">
        <span style="color:var(--color-danger);">${QrewUI.getIcon('alert')}</span>
        <span style="font-size:13px;color:var(--color-danger);font-weight:600;">Changes here affect all tenants and offices platform-wide. High-impact changes require re-authentication.</span>
      </div>

      ${[
        {
          title: 'Security & Authentication',
          fields: [
            { label: 'MFA Requirement', hint: 'Mandatory for all platform admins', value: 'Mandatory', locked: true },
            { label: 'Reauthentication for sensitive actions', hint: 'Step-up auth required', value: 'Enabled', locked: true },
            { label: 'Failed login lockout threshold', hint: 'Attempts before lockout', value: '5 attempts', locked: false },
            { label: 'Password policy', hint: 'Complexity requirements', value: 'Strong (min 12 chars, mixed)', locked: false },
          ]
        },
        {
          title: 'Sessions & Access Safety',
          fields: [
            { label: 'Admin session lifetime', hint: 'Maximum session duration', value: '8 hours', locked: false },
            { label: 'Idle timeout', hint: 'Inactivity before session ends', value: '30 minutes', locked: false },
            { label: 'Revoke sessions on role change', hint: 'Force re-login after role changes', value: 'Enabled', locked: true },
            { label: 'Concurrent session limit', hint: 'Per administrator account', value: '1 (enforced)', locked: false },
          ]
        },
        {
          title: 'Platform Domains & Custom Domains',
          fields: [
            { label: 'Platform root domain', hint: 'Read-only', value: 'qrew.com', locked: true },
            { label: 'Tenant subdomain format', hint: 'Naming convention enforced', value: '<tenant>.qrew.com', locked: true },
            { label: 'Custom domain verification required', hint: 'DNS verification before activation', value: 'Yes', locked: true },
            { label: 'TLS enforcement', hint: 'All traffic must use TLS', value: 'Mandatory', locked: true },
          ]
        },
        {
          title: 'Audit & Logging',
          fields: [
            { label: 'Core security event logging', hint: 'Cannot be disabled', value: 'Always on', locked: true },
            { label: 'Sensitive action logging', hint: 'Actor, before/after values, outcome', value: 'Enabled', locked: true },
            { label: 'Audit log retention', hint: 'Default retention period', value: '365 days', locked: false },
            { label: 'Admin audit own actions', hint: 'Self-actions are always logged', value: 'Mandatory', locked: true },
          ]
        },
        {
          title: 'Data Retention & Recovery',
          fields: [
            { label: 'Account recovery window', hint: 'Time to restore after deletion', value: 'TBD — pending policy decision', locked: false },
            { label: 'Legal hold support', hint: 'Prevent purge during active holds', value: 'Planned', locked: false },
            { label: 'Tenant archive retention', hint: 'Post-deletion data window', value: 'TBD', locked: false },
          ]
        },
      ].map(section => `
        <div class="card" style="margin-bottom:16px;">
          <div class="card-header">
            <h2 class="card-title">${section.title}</h2>
          </div>
          <div style="display:flex;flex-direction:column;">
            ${section.fields.map((f, i, arr) => `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;${i<arr.length-1?'border-bottom:1px solid var(--color-border-subtle);':''}">
                <div>
                  <div style="font-size:14px;font-weight:600;">${f.label}</div>
                  <div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;">${f.hint}</div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <span style="font-size:13px;">${f.value}</span>
                  ${f.locked
                    ? '<span style="font-size:10px;font-weight:700;padding:2px 6px;border-radius:3px;background:var(--color-danger-bg);color:var(--color-danger);border:1px solid var(--color-danger-border);">LOCKED</span>'
                    : `<button class="btn btn-secondary btn-sm" onclick="QrewUI.showToast('Edit coming in full build.','info')">${QrewUI.getIcon('edit')}</button>`
                  }
                </div>
              </div>`).join('')}
          </div>
        </div>`).join('')}
    `;
  };

  // ─── Interface Registration ──────────────────────────────────────────────────
  Qrew.registerInterface({
    id: 'super-admin',
    brandHome: 'platform',

    getDomainBadge: ({ view }) => {
      const subPath = view ? `/${view}` : '/overview';
      return {
        text: `app.qrew.com/super-admin${subPath}`,
        dotColor: 'var(--panel-accent)'
      };
    },

    getSidebarConfig: ({ view }) => ({
      logoImg: 'assets/logo.png',
      logoText: 'Q',
      logoBg: 'transparent',
      brandName: 'Qrew',
      brandBadge: 'Super Admin',
      brandTitle: 'Go to Platform Landing Page (qrew.com)',
      picker: null,
      navHtml: `
        <div class="nav-section">
          <a class="nav-item ${view === 'overview' ? 'active' : ''}" href="#super-admin/overview">
            <span class="nav-icon">${QrewUI.getIcon('overview')}</span>
            <span class="nav-label">Overview</span>
          </a>

          <div class="nav-divider"></div>

          <a class="nav-item ${view === 'platform-access' ? 'active' : ''}" href="#super-admin/platform-access">
            <span class="nav-icon">${QrewUI.getIcon('users')}</span>
            <span class="nav-label">Platform Access</span>
          </a>
          <a class="nav-item ${view === 'permission-catalog' ? 'active' : ''}" href="#super-admin/permission-catalog">
            <span class="nav-icon">${QrewUI.getIcon('shield')}</span>
            <span class="nav-label">Permission Catalog</span>
          </a>
          <a class="nav-item ${view === 'platform-settings' || view === 'platform-setting' ? 'active' : ''}" href="#super-admin/platform-settings">
            <span class="nav-icon">${QrewUI.getIcon('settings')}</span>
            <span class="nav-label">Platform Settings</span>
          </a>
        </div>
      `,
      footerHtml: `
        <a class="footer-action-link" href="#platform/overview" title="Back to Platform Admin" data-tooltip="Platform Admin">
          <span class="footer-action-icon">${QrewUI.getIcon('chevronLeft')}</span>
          <span class="footer-action-label">&larr; Platform Admin</span>
        </a>
      `
    }),

    render: (view) => {
      switch (view) {
        case 'overview':          return Qrew.renderBlankTitledPage('Overview');
        case 'platform-access':   return renderSuperAdminPlatformAccess();
        case 'permission-catalog':return renderPermissionCatalog();
        case 'platform-settings':
        case 'platform-setting':  return renderSuperAdminPlatformSettings();
        default:                  return Qrew.renderBlankTitledPage('Overview');
      }
    }
  });
})();
