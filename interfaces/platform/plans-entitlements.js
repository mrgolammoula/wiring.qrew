/**
 * Qrew - Platform Plans and Entitlements Management View
 * Full commercial tier matrix, dynamic admin pricing edits, quota overrides, and entitlement breakdowns.
 */

window.Qrew = window.Qrew || {};
window.Qrew.views = window.Qrew.views || {};
window.Qrew.views.platform = window.Qrew.views.platform || {};

(function() {
  'use strict';

  // Local state for the plans view
  let billingCycle = 'monthly'; // 'monthly' | 'annual'
  let activeTab = 'tiers'; // 'tiers' | 'matrix' | 'tenants'

  function formatPrice(amount) {
    if (amount === undefined || amount === null) return '0';
    return Number(amount).toLocaleString('en-US');
  }

  function getTenantsUsingPlan(planKey) {
    if (!window.QrewStore) return [];
    const tenants = window.QrewStore.getTenants ? window.QrewStore.getTenants() : [];
    return tenants.filter(t => (t.plan || 'Enterprise').toLowerCase() === (planKey || '').toLowerCase());
  }

  function renderPlansAndEntitlements() {
    const plans = window.QrewStore ? window.QrewStore.getSubscriptionPlans() : [];
    const allTenants = window.QrewStore ? window.QrewStore.getTenants() : [];

    // Global summary numbers
    const totalTenants = allTenants.length;
    const starterTenants = allTenants.filter(t => (t.plan || '').toLowerCase() === 'starter').length;
    const standardTenants = allTenants.filter(t => (t.plan || '').toLowerCase() === 'standard').length;
    const proTenants = allTenants.filter(t => (t.plan || '').toLowerCase() === 'professional').length;
    const enterpriseTenants = allTenants.filter(t => (t.plan || 'enterprise').toLowerCase() === 'enterprise').length;

    // Monthly recurring estimate
    let estimatedMRR = 0;
    allTenants.forEach(t => {
      const p = plans.find(plan => plan.key.toLowerCase() === (t.plan || 'enterprise').toLowerCase());
      if (p) estimatedMRR += (p.monthlyPrice || 0);
    });

    const html = `
      <div class="plans-entitlements-container" style="max-width:1440px;margin:0 auto;padding:24px 28px 60px;">
        
        <!-- Top Editorial Header & Stats Bar -->
        <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid var(--color-border);">
          <div>
            <div style="display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:var(--color-secondary);margin-bottom:6px;">
              <span>Platform Commercial Catalog</span>
              <span style="font-size:10px;padding:2px 8px;border-radius:var(--radius-full);background:var(--color-surface);color:var(--color-text-muted);border:1px solid var(--color-border);">Live Pricing Engine</span>
            </div>
            <h1 style="font-size:28px;font-weight:700;color:var(--color-text-primary);letter-spacing:-0.02em;margin:0 0 8px 0;line-height:1.2;">
              Plans & Entitlements
            </h1>
            <p style="font-size:14px;color:var(--color-text-muted);max-width:760px;margin:0;line-height:1.5;">
              Manage subscription pricing tiers, feature gates, and operational quotas across all enterprise tenants. Adjust baseline monthly and annual rates or fine-tune seat and office allocations with instant global synchronization.
            </p>
          </div>

          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <button class="btn btn-secondary" onclick="Qrew.actions.resetSubscriptionPlansPrompt()" title="Reset to default baseline tiers" style="font-size:13px;height:38px;">
              ${QrewUI.getIcon('refresh')}
              <span>Reset Defaults</span>
            </button>
            <button class="btn btn-primary" onclick="Qrew.actions.openEditPlanModal('plan_professional')" style="font-size:13px;height:38px;background:var(--color-secondary);border-color:var(--color-secondary);color:#ffffff;">
              ${QrewUI.getIcon('edit')}
              <span>Edit Quick Pricing</span>
            </button>
          </div>
        </div>

        <!-- Metric KPI Cards -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:32px;">
          <div class="card" style="padding:16px 20px;border-radius:var(--radius-md);background:var(--color-surface-white);border:1px solid var(--color-border);box-shadow:var(--shadow-xs);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:600;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.03em;">Estimated MRR</span>
              <span style="color:var(--color-primary);">${QrewUI.getIcon('dollar')}</span>
            </div>
            <div style="font-size:24px;font-weight:700;color:var(--color-text-primary);line-height:1.2;">$${formatPrice(estimatedMRR)}</div>
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">Across ${totalTenants} enrolled tenants</div>
          </div>

          <div class="card" style="padding:16px 20px;border-radius:var(--radius-md);background:var(--color-surface-white);border:1px solid var(--color-border);box-shadow:var(--shadow-xs);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:600;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.03em;">Active Tiers</span>
              <span style="color:var(--color-secondary);">${QrewUI.getIcon('layers')}</span>
            </div>
            <div style="font-size:24px;font-weight:700;color:var(--color-text-primary);line-height:1.2;">${plans.length} Tiers</div>
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">Starter &bull; Standard &bull; Pro &bull; Enterprise</div>
          </div>

          <div class="card" style="padding:16px 20px;border-radius:var(--radius-md);background:var(--color-surface-white);border:1px solid var(--color-border);box-shadow:var(--shadow-xs);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:600;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.03em;">Tenant Adoption</span>
              <span style="color:var(--color-accent-orange);">${QrewUI.getIcon('tenants')}</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <span style="font-size:24px;font-weight:700;color:var(--color-text-primary);line-height:1.2;">${totalTenants} Tenants</span>
            </div>
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">${enterpriseTenants} Enterprise &bull; ${proTenants} Pro &bull; ${standardTenants + starterTenants} Other</div>
          </div>

          <div class="card" style="padding:16px 20px;border-radius:var(--radius-md);background:var(--color-surface-white);border:1px solid var(--color-border);box-shadow:var(--shadow-xs);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:600;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.03em;">Enforcement Status</span>
              <span style="color:var(--color-success);">${QrewUI.getIcon('shield')}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="badge" style="background:var(--color-success-bg);color:var(--color-success);border:1px solid var(--color-success-border);font-size:12px;font-weight:600;padding:2px 10px;">
                Active & Enforced
              </span>
            </div>
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">Strict quota checks on offices & seats</div>
          </div>
        </div>

        <!-- Controls: Sub-tabs + Billing Cycle Switcher -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:28px;">
          <!-- View Sub-tabs -->
          <div style="display:inline-flex;align-items:center;background:var(--color-surface);padding:4px;border-radius:var(--radius-sm);border:1px solid var(--color-border);">
            <button class="btn ${activeTab === 'tiers' ? 'btn-secondary' : 'btn-ghost'}" onclick="Qrew.actions.switchPlansTab('tiers')" style="height:32px;font-size:13px;padding:0 14px;border-radius:var(--radius-xs);font-weight:${activeTab === 'tiers' ? '600' : '500'};background:${activeTab === 'tiers' ? 'var(--color-surface-white)' : 'transparent'};box-shadow:${activeTab === 'tiers' ? 'var(--shadow-xs)' : 'none'};">
              Pricing Tier Cards
            </button>
            <button class="btn ${activeTab === 'matrix' ? 'btn-secondary' : 'btn-ghost'}" onclick="Qrew.actions.switchPlansTab('matrix')" style="height:32px;font-size:13px;padding:0 14px;border-radius:var(--radius-xs);font-weight:${activeTab === 'matrix' ? '600' : '500'};background:${activeTab === 'matrix' ? 'var(--color-surface-white)' : 'transparent'};box-shadow:${activeTab === 'matrix' ? 'var(--shadow-xs)' : 'none'};">
              Entitlements Matrix
            </button>
            <button class="btn ${activeTab === 'tenants' ? 'btn-secondary' : 'btn-ghost'}" onclick="Qrew.actions.switchPlansTab('tenants')" style="height:32px;font-size:13px;padding:0 14px;border-radius:var(--radius-xs);font-weight:${activeTab === 'tenants' ? '600' : '500'};background:${activeTab === 'tenants' ? 'var(--color-surface-white)' : 'transparent'};box-shadow:${activeTab === 'tenants' ? 'var(--shadow-xs)' : 'none'};">
              Tenants Distribution (${totalTenants})
            </button>
          </div>

          <!-- Billing Frequency Toggle -->
          <div style="display:flex;align-items:center;gap:10px;background:var(--color-surface-white);padding:4px 8px;border-radius:var(--radius-sm);border:1px solid var(--color-border);">
            <span style="font-size:13px;font-weight:500;color:${billingCycle === 'monthly' ? 'var(--color-text-primary)' : 'var(--color-text-muted)'};">
              Monthly
            </span>
            <label class="switch-toggle" style="position:relative;display:inline-block;width:44px;height:24px;margin:0;cursor:pointer;">
              <input type="checkbox" id="plans-billing-toggle" ${billingCycle === 'annual' ? 'checked' : ''} onchange="Qrew.actions.toggleBillingCycle(this.checked)" style="opacity:0;width:0;height:0;" />
              <span style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:${billingCycle === 'annual' ? 'var(--color-secondary)' : 'var(--color-border-strong)'};transition:.2s;border-radius:24px;"></span>
              <span style="position:absolute;content:'';height:18px;width:18px;left:3px;bottom:3px;background-color:white;transition:.2s;border-radius:50%;transform:${billingCycle === 'annual' ? 'translateX(20px)' : 'translateX(0)'};"></span>
            </label>
            <span style="font-size:13px;font-weight:500;color:${billingCycle === 'annual' ? 'var(--color-text-primary)' : 'var(--color-text-muted)'};display:flex;align-items:center;gap:6px;">
              <span>Annual</span>
              <span class="badge" style="background:var(--color-success-bg);color:var(--color-success);border:1px solid var(--color-success-border);font-size:11px;font-weight:600;padding:1px 6px;">
                Save ~20%
              </span>
            </span>
          </div>
        </div>

        <!-- TAB 1: Pricing Tier Cards -->
        ${activeTab === 'tiers' ? renderTierCards(plans, billingCycle) : ''}

        <!-- TAB 2: Entitlement Comparison Matrix -->
        ${activeTab === 'matrix' ? renderEntitlementMatrix(plans) : ''}

        <!-- TAB 3: Tenants on Plans Distribution -->
        ${activeTab === 'tenants' ? renderTenantsDistribution(plans, allTenants) : ''}

      </div>
    `;

    if (window.Qrew && window.Qrew.dom && window.Qrew.dom.mainContent) {
      window.Qrew.dom.mainContent.innerHTML = html;
    } else {
      const mainEl = document.getElementById('main-content');
      if (mainEl) mainEl.innerHTML = html;
    }
    return html;
  }

  function renderTierCards(plans, billingCycle) {
    return `
      <style>
        .pricing-tier-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
          align-items: stretch;
          padding-top: 14px;
        }
        .pricing-tier-card-wrapper {
          flex: 0 1 calc(25% - 18px);
          min-width: 280px;
          max-width: 380px;
          display: flex;
        }
        @media (max-width: 1240px) {
          .pricing-tier-card-wrapper {
            flex: 0 1 calc(50% - 16px);
            max-width: 440px;
          }
        }
        @media (max-width: 640px) {
          .pricing-tier-card-wrapper {
            flex: 1 1 100%;
            max-width: 100%;
          }
        }
      </style>
      <div class="pricing-tier-grid">
        ${plans.map(plan => {
          const isPop = !!plan.isPopular;
          const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
          const billingSuffix = billingCycle === 'annual' ? '/mo (billed annually)' : '/mo (billed monthly)';
          const tenantsCount = getTenantsUsingPlan(plan.key).length;

          return `
            <div class="pricing-tier-card-wrapper">
              <div class="card pricing-tier-card" style="
                display:flex;
                flex-direction:column;
                justify-content:space-between;
                width:100%;
                background:var(--color-surface-white);
                border:${isPop ? '2px solid var(--color-secondary)' : '1px solid var(--color-border)'};
                border-radius:var(--radius-lg);
                padding:28px 24px;
                position:relative;
                box-shadow:${isPop ? 'var(--shadow-md)' : 'var(--shadow-xs)'};
                transition:var(--transition-normal);
                overflow:visible;
              ">
                ${isPop ? `
                  <div style="
                    position:absolute;
                    top:-13px;
                    left:50%;
                    transform:translateX(-50%);
                    background:var(--color-secondary);
                    color:#FFFFFF;
                    font-size:11px;
                    font-weight:700;
                    text-transform:uppercase;
                    letter-spacing:0.06em;
                    padding:3px 14px;
                    border-radius:var(--radius-full);
                    box-shadow:var(--shadow-xs);
                  ">
                    ${QrewUI.escapeHtml(plan.badge || 'Most Popular')}
                  </div>
                ` : (plan.badge ? `
                  <div style="
                    position:absolute;
                    top:-12px;
                    left:20px;
                    background:var(--color-surface);
                    color:var(--color-text-muted);
                    border:1px solid var(--color-border);
                    font-size:10.5px;
                    font-weight:600;
                    text-transform:uppercase;
                    letter-spacing:0.04em;
                    padding:2px 10px;
                    border-radius:var(--radius-full);
                  ">
                    ${QrewUI.escapeHtml(plan.badge)}
                  </div>
                ` : '')}

                <!-- Tier Header -->
                <div>
                  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px;margin-top:${isPop ? '6px' : '0'};">
                    <div>
                      <h3 style="font-size:20px;font-weight:700;color:var(--color-text-primary);margin:0 0 4px 0;">
                        ${QrewUI.escapeHtml(plan.name)}
                      </h3>
                      <div style="font-size:12.5px;color:var(--color-text-muted);min-height:36px;line-height:1.4;">
                        ${QrewUI.escapeHtml(plan.tagline || '')}
                      </div>
                    </div>
                    <span class="badge" style="background:var(--color-surface);color:var(--color-text-muted);border:1px solid var(--color-border);font-size:11px;font-weight:500;padding:2px 8px;white-space:nowrap;">
                      ${tenantsCount} ${tenantsCount === 1 ? 'tenant' : 'tenants'}
                    </span>
                  </div>

                  <!-- Price Box -->
                  <div style="margin:20px 0 24px;padding:16px 18px;border-radius:var(--radius-md);background:var(--color-surface-nested);border:1px solid var(--color-border-subtle);">
                    <div style="display:flex;align-items:baseline;gap:4px;">
                      <span style="font-size:18px;font-weight:600;color:var(--color-text-primary);">$</span>
                      <span style="font-size:36px;font-weight:800;color:var(--color-text-primary);letter-spacing:-0.03em;line-height:1;">
                        ${formatPrice(price)}
                      </span>
                      <span style="font-size:13px;font-weight:500;color:var(--color-text-muted);margin-left:4px;">
                        ${billingSuffix}
                      </span>
                    </div>
                    ${billingCycle === 'annual' ? `
                      <div style="font-size:11.5px;color:var(--color-success);font-weight:500;margin-top:6px;">
                        $${formatPrice(price * 12)} billed annually (Save $${formatPrice((plan.monthlyPrice - plan.annualPrice) * 12)}/yr)
                      </div>
                    ` : `
                      <div style="font-size:11.5px;color:var(--color-text-muted);margin-top:6px;">
                        Annual rate available at $${formatPrice(plan.annualPrice)}/mo
                      </div>
                    `}
                  </div>

                  <!-- Quick Quota Chips -->
                  <div style="margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--color-border);">
                    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--color-text-muted);margin-bottom:10px;">
                      Resource Allocations & Quotas
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;font-size:12.5px;">
                      <div style="display:flex;align-items:center;gap:6px;color:var(--color-text-primary);">
                        <span style="color:var(--color-text-muted);">${QrewUI.getIcon('offices')}</span>
                        <span><strong>${plan.quotas.offices >= 999 ? 'Unlimited' : plan.quotas.offices}</strong> Offices</span>
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;color:var(--color-text-primary);">
                        <span style="color:var(--color-text-muted);">${QrewUI.getIcon('users')}</span>
                        <span><strong>${plan.quotas.staff >= 999 ? 'Unlimited' : plan.quotas.staff}</strong> Seats</span>
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;color:var(--color-text-primary);">
                        <span style="color:var(--color-text-muted);">${QrewUI.getIcon('folder')}</span>
                        <span><strong>${plan.quotas.storageGB >= 1000 ? (plan.quotas.storageGB / 1000) + ' TB' : plan.quotas.storageGB + ' GB'}</strong> Storage</span>
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;color:var(--color-text-primary);">
                        <span style="color:var(--color-text-muted);">${QrewUI.getIcon('invoice')}</span>
                        <span><strong>${plan.quotas.invoicesPerMonth >= 9999 ? 'Unlimited' : plan.quotas.invoicesPerMonth}</strong> Invoices/mo</span>
                      </div>
                    </div>
                  </div>

                  <!-- Feature Entitlements List -->
                  <div>
                    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--color-text-muted);margin-bottom:12px;">
                      Included Features & Entitlements
                    </div>
                    <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:9px;">
                      ${plan.entitlements.map(item => `
                        <li style="display:flex;align-items:flex-start;gap:8px;font-size:13px;line-height:1.4;color:${item.included ? 'var(--color-text-primary)' : 'var(--color-text-muted)'};opacity:${item.included ? '1' : '0.65'};">
                          <span style="color:${item.included ? 'var(--color-success)' : 'var(--color-text-muted)'};flex-shrink:0;margin-top:1px;display:flex;align-items:center;justify-content:center;">
                            ${item.included ? QrewUI.getIcon('check') : '<span style="display:inline-block;width:14px;text-align:center;">&minus;</span>'}
                          </span>
                          <span style="${!item.included ? 'text-decoration:line-through;' : ''}">${QrewUI.escapeHtml(item.name)}</span>
                        </li>
                      `).join('')}
                    </ul>
                  </div>
                </div>

                <!-- Admin Action Footer -->
                <div style="margin-top:28px;padding-top:18px;border-top:1px solid var(--color-border);display:flex;flex-direction:column;gap:8px;">
                  <button class="btn ${isPop ? 'btn-primary' : 'btn-secondary'}" onclick="Qrew.actions.openEditPlanModal('${plan.id}')" style="width:100%;height:38px;font-size:13px;font-weight:600;justify-content:center;${isPop ? 'background:var(--color-secondary);border-color:var(--color-secondary);color:#ffffff;' : ''}">
                    ${QrewUI.getIcon('edit')}
                    <span>Edit Pricing & Quotas</span>
                  </button>
                  <button class="btn btn-ghost" onclick="Qrew.actions.viewTenantsOnPlan('${plan.key}')" style="width:100%;height:32px;font-size:12px;color:var(--color-text-muted);justify-content:center;">
                    <span>View ${tenantsCount} Enrolled Tenant${tenantsCount === 1 ? '' : 's'} &rarr;</span>
                  </button>
                </div>

              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderEntitlementMatrix(plans) {
    // Unique list of features across all plans
    const featureNames = [
      { category: 'Offices & Locations', name: 'Max Regional Offices / Ports', getter: p => p.quotas.offices >= 999 ? 'Unlimited' : p.quotas.offices },
      { category: 'User Management', name: 'Staff & Operational Seats', getter: p => p.quotas.staff >= 999 ? 'Unlimited' : p.quotas.staff },
      { category: 'Storage & Files', name: 'Operational Document Storage', getter: p => p.quotas.storageGB >= 1000 ? (p.quotas.storageGB / 1000) + ' TB' : p.quotas.storageGB + ' GB' },
      { category: 'Billing & Invoicing', name: 'Invoices Generated / Month', getter: p => p.quotas.invoicesPerMonth >= 9999 ? 'Unlimited' : formatPrice(p.quotas.invoicesPerMonth) },
      { category: 'Billing & Invoicing', name: 'Dynamic Formula Invoicing', entitlement: 'Advanced Dynamic Formula Invoicing' },
      { category: 'Billing & Invoicing', name: 'Multi-Currency & FX Engine', entitlement: 'Multi-Currency & Real-Time FX Conversion' },
      { category: 'Security & Access', name: 'Granular RBAC Matrix Builder', entitlement: 'Custom RBAC Role Matrix Builder' },
      { category: 'Security & Access', name: 'Audit Trail Retention', getter: p => p.key === 'Starter' ? '30 Days' : p.key === 'Standard' ? '90 Days' : p.key === 'Professional' ? '1 Year' : 'Unlimited Vault' },
      { category: 'Integration & API', name: 'REST API & Webhooks Access', entitlement: 'REST API & Webhooks Access' },
      { category: 'Branding & SLA', name: 'Custom Domain & White-labeling', entitlement: 'Custom Domain & Tenant White-labeling' },
      { category: 'Support & SLA', name: 'Support Response SLA', getter: p => p.key === 'Starter' ? '24h Standard' : p.key === 'Standard' ? '8h Business' : p.key === 'Professional' ? '2h Expedited' : '15m Dedicated TAM' }
    ];

    return `
      <div class="card" style="background:var(--color-surface-white);border:1px solid var(--color-border);border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-xs);">
        <div style="padding:16px 20px;border-bottom:1px solid var(--color-border);display:flex;align-items:center;justify-content:space-between;background:var(--color-surface-nested);">
          <div>
            <h3 style="font-size:16px;font-weight:700;color:var(--color-text-primary);margin:0 0 2px 0;">Entitlements & Feature Comparison Matrix</h3>
            <p style="font-size:12.5px;color:var(--color-text-muted);margin:0;">Side-by-side comparison of quotas, security entitlements, and service tier SLA guarantees.</p>
          </div>
        </div>

        <div class="table-responsive">
          <table style="width:100%;border-collapse:collapse;text-align:left;font-size:13px;">
            <thead>
              <tr style="border-bottom:1px solid var(--color-border);background:var(--color-surface);">
                <th style="padding:12px 18px;font-weight:600;color:var(--color-text-primary);width:32%;">Feature / Capability</th>
                ${plans.map(p => `
                  <th style="padding:12px 16px;font-weight:700;color:var(--color-text-primary);text-align:center;width:17%;${p.isPopular ? 'background:var(--color-surface-hover);' : ''}">
                    <div>${QrewUI.escapeHtml(p.name)}</div>
                    <div style="font-size:11.5px;font-weight:500;color:var(--color-text-muted);">$${p.monthlyPrice}/mo</div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${featureNames.map((feat, idx) => {
                return `
                  <tr style="border-bottom:1px solid var(--color-border-subtle);background:${idx % 2 === 0 ? 'transparent' : 'var(--color-surface-nested)'};">
                    <td style="padding:12px 18px;color:var(--color-text-primary);font-weight:500;">
                      <div>${feat.name}</div>
                      <div style="font-size:11px;color:var(--color-text-muted);">${feat.category}</div>
                    </td>
                    ${plans.map(p => {
                      let cellContent = '';
                      if (feat.getter) {
                        cellContent = `<span style="font-weight:600;color:var(--color-text-primary);">${feat.getter(p)}</span>`;
                      } else if (feat.entitlement) {
                        const ent = p.entitlements.find(e => e.name.toLowerCase().includes(feat.entitlement.toLowerCase()));
                        const isInc = ent ? ent.included : false;
                        cellContent = isInc 
                          ? `<span style="color:var(--color-success);display:inline-flex;align-items:center;gap:4px;font-weight:600;">${QrewUI.getIcon('check')} Included</span>`
                          : `<span style="color:var(--color-text-muted);">&minus;</span>`;
                      }
                      return `
                        <td style="padding:12px 16px;text-align:center;${p.isPopular ? 'background:rgba(37,99,235,0.02);' : ''}">
                          ${cellContent}
                        </td>
                      `;
                    }).join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderTenantsDistribution(plans, tenants) {
    return `
      <div class="card" style="background:var(--color-surface-white);border:1px solid var(--color-border);border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-xs);">
        <div style="padding:16px 20px;border-bottom:1px solid var(--color-border);display:flex;align-items:center;justify-content:space-between;background:var(--color-surface-nested);">
          <div>
            <h3 style="font-size:16px;font-weight:700;color:var(--color-text-primary);margin:0 0 2px 0;">Tenant Plan Allocations</h3>
            <p style="font-size:12.5px;color:var(--color-text-muted);margin:0;">List of all active tenants and their assigned subscription tier and quotas.</p>
          </div>
          <button class="btn btn-secondary" onclick="location.hash='#platform/tenants'" style="font-size:12.5px;height:32px;">
            <span>Manage Tenants &rarr;</span>
          </button>
        </div>

        <div class="table-responsive">
          <table style="width:100%;border-collapse:collapse;text-align:left;font-size:13px;">
            <thead>
              <tr style="border-bottom:1px solid var(--color-border);background:var(--color-surface);">
                <th style="padding:12px 18px;font-weight:600;color:var(--color-text-primary);">Tenant Organization</th>
                <th style="padding:12px 16px;font-weight:600;color:var(--color-text-primary);">Assigned Plan</th>
                <th style="padding:12px 16px;font-weight:600;color:var(--color-text-primary);">Effective Monthly Fee</th>
                <th style="padding:12px 16px;font-weight:600;color:var(--color-text-primary);">Resource Quota</th>
                <th style="padding:12px 16px;font-weight:600;color:var(--color-text-primary);">Status</th>
                <th style="padding:12px 18px;font-weight:600;color:var(--color-text-primary);text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${tenants.map(t => {
                const planKey = t.plan || 'Enterprise';
                const p = plans.find(plan => plan.key.toLowerCase() === planKey.toLowerCase()) || plans[plans.length - 1];
                return `
                  <tr style="border-bottom:1px solid var(--color-border-subtle);">
                    <td style="padding:12px 18px;">
                      <div style="font-weight:600;color:var(--color-text-primary);">${QrewUI.escapeHtml(t.name)}</div>
                      <div style="font-size:11.5px;color:var(--color-text-muted);">${QrewUI.escapeHtml(t.ownerEmail || t.ownerName || '')}</div>
                    </td>
                    <td style="padding:12px 16px;">
                      <span class="badge" style="background:${p.isPopular ? 'var(--color-secondary)' : 'var(--color-surface)'};color:${p.isPopular ? '#FFFFFF' : 'var(--color-text-primary)'};border:1px solid var(--color-border);font-weight:600;padding:3px 10px;font-size:11.5px;">
                        ${QrewUI.escapeHtml(p.name)}
                      </span>
                    </td>
                    <td style="padding:12px 16px;font-weight:600;color:var(--color-text-primary);">
                      $${formatPrice(p.monthlyPrice)}/mo
                    </td>
                    <td style="padding:12px 16px;font-size:12px;color:var(--color-text-muted);">
                      ${p.quotas.offices >= 999 ? 'Unlimited' : p.quotas.offices} Offices &bull; ${p.quotas.staff >= 999 ? 'Unlimited' : p.quotas.staff} Seats
                    </td>
                    <td style="padding:12px 16px;">
                      <span class="badge badge-success" style="font-size:11px;padding:2px 8px;">
                        ${QrewUI.escapeHtml(t.status || 'Active')}
                      </span>
                    </td>
                    <td style="padding:12px 18px;text-align:right;">
                      <button class="btn btn-ghost" onclick="Qrew.actions.openEditPlanModal('${p.id}')" title="Configure plan pricing" style="height:30px;padding:0 8px;font-size:12px;">
                        ${QrewUI.getIcon('edit')}
                        <span>Edit Tier</span>
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Admin Modal to Edit Plan Pricing & Quotas
  function openEditPlanModal(planIdOrKey) {
    if (!window.QrewStore) return;
    const plan = window.QrewStore.getSubscriptionPlan(planIdOrKey);
    if (!plan) {
      QrewUI.showToast('Subscription plan not found', 'danger');
      return;
    }

    const modalBodyHtml = `
      <form id="edit-plan-form" onsubmit="event.preventDefault();" style="display:flex;flex-direction:column;gap:18px;width:100%;box-sizing:border-box;">
        <div style="background:var(--color-surface-nested);padding:14px 18px;border-radius:var(--radius-sm);border:1px solid var(--color-border);display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;">
          <div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--color-text-muted);letter-spacing:0.04em;">Subscription Tier</div>
            <div style="font-size:17px;font-weight:700;color:var(--color-text-primary);">${QrewUI.escapeHtml(plan.name)}</div>
          </div>
          <span class="badge" style="background:var(--color-surface);color:var(--color-text-muted);border:1px solid var(--color-border);font-size:11.5px;font-weight:600;">
            ID: ${plan.id}
          </span>
        </div>

        <!-- Pricing Fields -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Monthly Price (USD) <span style="color:var(--color-danger);">*</span>
            </label>
            <div style="position:relative;display:flex;align-items:center;">
              <span style="position:absolute;left:12px;color:var(--color-text-muted);font-weight:600;font-size:14px;">$</span>
              <input type="number" id="edit-plan-monthly-price" class="form-input" value="${plan.monthlyPrice}" min="0" max="99999" step="1" style="padding-left:28px;width:100%;box-sizing:border-box;font-size:15px;font-weight:600;" required />
            </div>
            <div class="form-hint" style="margin-top:4px;">Billed every month</div>
          </div>

          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Annual Rate (USD/mo) <span style="color:var(--color-danger);">*</span>
            </label>
            <div style="position:relative;display:flex;align-items:center;">
              <span style="position:absolute;left:12px;color:var(--color-text-muted);font-weight:600;font-size:14px;">$</span>
              <input type="number" id="edit-plan-annual-price" class="form-input" value="${plan.annualPrice}" min="0" max="99999" step="1" style="padding-left:28px;width:100%;box-sizing:border-box;font-size:15px;font-weight:600;" required />
            </div>
            <div class="form-hint" style="margin-top:4px;">Discounted annual rate (per month)</div>
          </div>
        </div>

        <!-- Tagline / Description -->
        <div>
          <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
            Tier Description & Target Audience
          </label>
          <input type="text" id="edit-plan-tagline" class="form-input" value="${QrewUI.escapeHtml(plan.tagline || '')}" style="width:100%;box-sizing:border-box;font-size:13px;" />
        </div>

        <!-- Badge & Popular Check -->
        <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;align-items:center;">
          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Badge Label (optional)
            </label>
            <input type="text" id="edit-plan-badge" class="form-input" value="${QrewUI.escapeHtml(plan.badge || '')}" placeholder="e.g. Most Popular, Best Value" style="width:100%;box-sizing:border-box;font-size:13px;" />
          </div>
          <div style="padding-top:22px;">
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;cursor:pointer;user-select:none;">
              <input type="checkbox" id="edit-plan-popular" ${plan.isPopular ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer;" />
              <span>Mark Popular</span>
            </label>
          </div>
        </div>

        <!-- Resource Quotas -->
        <div style="padding-top:14px;border-top:1px solid var(--color-border);">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--color-text-muted);margin-bottom:12px;">
            Resource Limits & Quotas
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Max Offices
              </label>
              <input type="number" id="edit-plan-offices" class="form-input" value="${plan.quotas.offices}" min="1" max="999" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Max Staff Seats
              </label>
              <input type="number" id="edit-plan-staff" class="form-input" value="${plan.quotas.staff}" min="1" max="9999" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Storage (GB)
              </label>
              <input type="number" id="edit-plan-storage" class="form-input" value="${plan.quotas.storageGB}" min="1" max="10000" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
          </div>
        </div>

        <!-- Feature Entitlements Checklist & Toggles -->
        <div style="padding-top:16px;border-top:1px solid var(--color-border);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--color-text-muted);">
                Feature & Capability Entitlements
              </div>
              <div style="font-size:11.5px;color:var(--color-text-muted);margin-top:2px;">
                Toggle which system capabilities are unlocked for this subscription tier.
              </div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-ghost" id="btn-select-all-features" style="height:26px;font-size:11px;padding:0 8px;">Check All</button>
              <button type="button" class="btn btn-ghost" id="btn-deselect-all-features" style="height:26px;font-size:11px;padding:0 8px;">Uncheck All</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;background:var(--color-surface-nested);padding:14px;border-radius:var(--radius-sm);border:1px solid var(--color-border);max-height:260px;overflow-y:auto;">
            ${(plan.entitlements || []).map((ent, idx) => `
              <label style="display:flex;align-items:flex-start;gap:9px;font-size:12.5px;color:var(--color-text-primary);cursor:pointer;padding:6px 8px;border-radius:var(--radius-xs);background:var(--color-surface-white);border:1px solid var(--color-border-subtle);transition:var(--transition-fast);user-select:none;">
                <input type="checkbox" class="plan-entitlement-checkbox" data-index="${idx}" ${ent.included ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer;margin-top:2px;flex-shrink:0;" />
                <span style="line-height:1.35;font-weight:${ent.included ? '600' : '400'};">${QrewUI.escapeHtml(ent.name)}</span>
              </label>
            `).join('')}
          </div>
        </div>
      </form>
    `;

    const modalFooterHtml = `
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;width:100%;">
        <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" id="save-plan-btn" style="background:var(--color-secondary);border-color:var(--color-secondary);color:#ffffff;">
          ${QrewUI.getIcon('check')}
          <span>Save Changes</span>
        </button>
      </div>
    `;

    QrewUI.openModal({
      title: `Edit Subscription Plan: ${plan.name}`,
      bodyHtml: modalBodyHtml,
      footerHtml: modalFooterHtml,
      maxWidth: '680px',
      className: 'modal-lg',
      onOpen: (modalEl) => {
        const selectAllBtn = modalEl.querySelector('#btn-select-all-features');
        const deselectAllBtn = modalEl.querySelector('#btn-deselect-all-features');
        const checkboxes = modalEl.querySelectorAll('.plan-entitlement-checkbox');

        if (selectAllBtn) {
          selectAllBtn.onclick = () => {
            checkboxes.forEach(cb => { cb.checked = true; });
          };
        }
        if (deselectAllBtn) {
          deselectAllBtn.onclick = () => {
            checkboxes.forEach(cb => { cb.checked = false; });
          };
        }

        const saveBtn = modalEl.querySelector('#save-plan-btn');
        if (saveBtn) {
          saveBtn.onclick = () => {
            const monthlyPrice = parseFloat(modalEl.querySelector('#edit-plan-monthly-price').value) || 0;
            const annualPrice = parseFloat(modalEl.querySelector('#edit-plan-annual-price').value) || 0;
            const tagline = modalEl.querySelector('#edit-plan-tagline').value.trim();
            const badge = modalEl.querySelector('#edit-plan-badge').value.trim();
            const isPopular = modalEl.querySelector('#edit-plan-popular').checked;
            const offices = parseInt(modalEl.querySelector('#edit-plan-offices').value, 10) || 1;
            const staff = parseInt(modalEl.querySelector('#edit-plan-staff').value, 10) || 1;
            const storageGB = parseInt(modalEl.querySelector('#edit-plan-storage').value, 10) || 1;

            // Gather updated entitlements
            const updatedEntitlements = (plan.entitlements || []).map((ent, idx) => {
              const cb = modalEl.querySelector(`.plan-entitlement-checkbox[data-index="${idx}"]`);
              return {
                ...ent,
                included: cb ? cb.checked : ent.included
              };
            });

            window.QrewStore.updateSubscriptionPlan(plan.id, {
              monthlyPrice,
              annualPrice,
              tagline,
              badge,
              isPopular,
              quotas: {
                offices,
                staff,
                storageGB
              },
              entitlements: updatedEntitlements
            });

            QrewUI.closeModal();
            QrewUI.showToast(`Updated pricing, quotas & features for ${plan.name} ($${monthlyPrice}/mo)`, 'success');

            // Re-render view reactively
            if (window.Qrew && window.Qrew.router) {
              window.Qrew.router.navigate(window.location.hash.slice(1));
            }
          };
        }
      }
    });
  }

  function resetSubscriptionPlansPrompt() {
    QrewUI.confirmDialog({
      title: 'Reset Subscription Pricing Tiers?',
      message: 'This will reset all 4 pricing tiers (Starter, Standard, Professional, Enterprise) and their feature quotas back to the initial commercial baseline values. Existing tenants will remain unaffected.',
      confirmText: 'Reset to Factory Defaults',
      confirmClass: 'btn-danger',
      icon: 'refresh',
      onConfirm: () => {
        if (window.QrewStore) {
          window.QrewStore.resetSubscriptionPlans();
          QrewUI.showToast('Subscription pricing tiers reset to defaults', 'success');
          if (window.Qrew && window.Qrew.router) {
            window.Qrew.router.navigate(window.location.hash.slice(1));
          }
        }
      }
    });
  }

  // Action handlers
  window.Qrew.actions = window.Qrew.actions || {};
  window.Qrew.actions.toggleBillingCycle = function(isAnnual) {
    billingCycle = isAnnual ? 'annual' : 'monthly';
    const container = document.querySelector('.plans-entitlements-container');
    if (container && window.Qrew && window.Qrew.router) {
      window.Qrew.router.navigate(window.location.hash.slice(1));
    }
  };

  window.Qrew.actions.switchPlansTab = function(tabName) {
    activeTab = tabName;
    if (window.Qrew && window.Qrew.router) {
      window.Qrew.router.navigate(window.location.hash.slice(1));
    }
  };

  window.Qrew.actions.openEditPlanModal = openEditPlanModal;
  window.Qrew.actions.resetSubscriptionPlansPrompt = resetSubscriptionPlansPrompt;
  window.Qrew.actions.viewTenantsOnPlan = function(planKey) {
    activeTab = 'tenants';
    if (window.Qrew && window.Qrew.router) {
      window.Qrew.router.navigate(window.location.hash.slice(1));
    }
  };

  // Export view
  window.Qrew.views.platform.renderPlansAndEntitlements = renderPlansAndEntitlements;

})();
