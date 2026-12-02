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
    const proTenants = allTenants.filter(t => (t.plan || '').toLowerCase() === 'professional').length;
    const enterpriseTenants = allTenants.filter(t => (t.plan || 'enterprise').toLowerCase() === 'enterprise').length;
    const otherTenants = Math.max(0, totalTenants - enterpriseTenants - proTenants);
    const customPlansCount = plans.filter(p => p.isCustom).length;
    const tierNamesSummary = plans.map(p => QrewUI.escapeHtml(p.name)).join(' &bull; ');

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
              Manage subscription pricing tiers, feature gates, and operational quotas across all enterprise tenants. Add bespoke custom tiers, adjust monthly and annual rates, or fine-tune seat and office allocations with instant global synchronization.
            </p>
          </div>

          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <button class="btn btn-secondary" onclick="Qrew.actions.resetSubscriptionPlansPrompt()" title="Reset to default baseline tiers" style="font-size:13px;height:38px;">
              ${QrewUI.getIcon('refresh')}
              <span>Reset Defaults</span>
            </button>
            <button class="btn btn-secondary" onclick="Qrew.actions.openEditPlanModal('${plans[0] ? (plans.find(p => p.id === 'plan_professional') || plans[0]).id : 'plan_professional'}')" style="font-size:13px;height:38px;">
              ${QrewUI.getIcon('edit')}
              <span>Edit Quick Pricing</span>
            </button>
            <button class="btn btn-primary" onclick="Qrew.actions.openCreatePlanModal()" style="font-size:13px;height:38px;background:var(--color-secondary);border-color:var(--color-secondary);color:#ffffff;">
              ${QrewUI.getIcon('plus')}
              <span>Add Custom Tier</span>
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
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${plans.map(p => QrewUI.escapeHtml(p.name)).join(', ')}">
              ${customPlansCount > 0 ? `${plans.length - customPlansCount} Standard &bull; ${customPlansCount} Custom` : tierNamesSummary}
            </div>
          </div>

          <div class="card" style="padding:16px 20px;border-radius:var(--radius-md);background:var(--color-surface-white);border:1px solid var(--color-border);box-shadow:var(--shadow-xs);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:600;color:var(--color-text-muted);text-transform:uppercase;letter-spacing:0.03em;">Tenant Adoption</span>
              <span style="color:var(--color-accent-orange);">${QrewUI.getIcon('tenants')}</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <span style="font-size:24px;font-weight:700;color:var(--color-text-primary);line-height:1.2;">${totalTenants} Tenants</span>
            </div>
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">${enterpriseTenants} Enterprise &bull; ${proTenants} Pro &bull; ${otherTenants} Other</div>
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
          <div style="display:flex;align-items:center;gap:10px;background:var(--color-surface-white);padding:4px 8px;border-radius:var(--radius-sm);border:1px solid var(--color-border);user-select:none;">
            <button type="button" class="btn btn-ghost" onclick="Qrew.actions.toggleBillingCycle(false)" style="padding:0;height:auto;font-size:13px;font-weight:${billingCycle === 'monthly' ? '600' : '400'};color:${billingCycle === 'monthly' ? 'var(--color-text-primary)' : 'var(--color-text-muted)'};cursor:pointer;">
              Monthly
            </button>
            <label class="switch-toggle" style="position:relative;display:inline-block;width:44px;height:24px;margin:0;cursor:pointer;">
              <input type="checkbox" id="plans-billing-toggle" ${billingCycle === 'annual' ? 'checked' : ''} onchange="Qrew.actions.toggleBillingCycle(this.checked)" style="opacity:0;width:0;height:0;position:absolute;" />
              <span style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:${billingCycle === 'annual' ? 'var(--color-secondary)' : 'var(--color-border-strong)'};transition:.2s;border-radius:24px;pointer-events:none;"></span>
              <span style="position:absolute;content:'';height:18px;width:18px;left:3px;bottom:3px;background-color:white;transition:.2s;border-radius:50%;transform:${billingCycle === 'annual' ? 'translateX(20px)' : 'translateX(0)'};pointer-events:none;"></span>
            </label>
            <button type="button" class="btn btn-ghost" onclick="Qrew.actions.toggleBillingCycle(true)" style="padding:0;height:auto;font-size:13px;font-weight:${billingCycle === 'annual' ? '600' : '400'};color:${billingCycle === 'annual' ? 'var(--color-text-primary)' : 'var(--color-text-muted)'};display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
              <span>Annual</span>
              <span class="badge" style="background:var(--color-success-bg);color:var(--color-success);border:1px solid var(--color-success-border);font-size:11px;font-weight:600;padding:1px 6px;">
                Save ~20%
              </span>
            </button>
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
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 4px 0;">
                        <h3 style="font-size:20px;font-weight:700;color:var(--color-text-primary);margin:0;">
                          ${QrewUI.escapeHtml(plan.name)}
                        </h3>
                        ${plan.isCustom ? `
                          <span class="badge" style="background:var(--color-surface-nested);color:var(--color-secondary);border:1px solid var(--color-border);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;padding:2px 7px;">
                            Custom
                          </span>
                        ` : ''}
                      </div>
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
                  ${plan.isCustom ? `
                    <button class="btn btn-ghost" onclick="Qrew.actions.confirmDeletePlan('${plan.id}')" style="width:100%;height:32px;font-size:12px;color:var(--color-danger);border:1px solid rgba(220,38,38,0.22);justify-content:center;">
                      ${QrewUI.getIcon('trash')}
                      <span>Remove Custom Tier</span>
                    </button>
                  ` : ''}
                </div>

              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderEntitlementMatrix(plans) {
    // Core rows + any additional custom entitlements defined on any plan
    const featureNames = [
      { category: 'Offices & Locations', name: 'Max Regional Offices / Ports', getter: p => p.quotas.offices >= 999 ? 'Unlimited' : p.quotas.offices },
      { category: 'User Management', name: 'Staff & Operational Seats', getter: p => p.quotas.staff >= 999 ? 'Unlimited' : p.quotas.staff },
      { category: 'Storage & Files', name: 'Operational Document Storage', getter: p => p.quotas.storageGB >= 1000 ? (p.quotas.storageGB / 1000) + ' TB' : p.quotas.storageGB + ' GB' },
      { category: 'Billing & Invoicing', name: 'Invoices Generated / Month', getter: p => p.quotas.invoicesPerMonth >= 9999 ? 'Unlimited' : formatPrice(p.quotas.invoicesPerMonth) },
      { category: 'Billing & Invoicing', name: 'Dynamic Formula Invoicing', entitlement: 'Advanced Dynamic Formula Invoicing' },
      { category: 'Billing & Invoicing', name: 'Multi-Currency & FX Engine', entitlement: 'Multi-Currency & Real-Time FX Conversion' },
      { category: 'Security & Access', name: 'Granular RBAC Matrix Builder', entitlement: 'Custom RBAC Role Matrix Builder' },
      { category: 'Security & Access', name: 'Audit Trail Retention', getter: p => p.auditRetention || (p.key === 'Starter' ? '30 Days' : p.key === 'Standard' ? '90 Days' : p.key === 'Professional' ? '1 Year' : 'Unlimited Vault') },
      { category: 'Integration & API', name: 'REST API & Webhooks Access', entitlement: 'REST API & Webhooks Access' },
      { category: 'Branding & SLA', name: 'Custom Domain & White-labeling', entitlement: 'Custom Domain & Tenant White-labeling' },
      { category: 'Support & SLA', name: 'Support Response SLA', getter: p => p.supportSla || (p.key === 'Starter' ? '24h Standard' : p.key === 'Standard' ? '8h Business' : p.key === 'Professional' ? '2h Expedited' : '15m Dedicated TAM') }
    ];

    const baselineCanonicalNames = [
      'up to ',
      'staff seats',
      'standard invoice',
      'standard & sectioned',
      'unlimited custom',
      'operational files',
      'dedicated secure cloud',
      'standard email',
      'priority support',
      'expedited 24/7',
      'dedicated technical account',
      '30-day audit',
      '90-day audit',
      '1-year comprehensive',
      'unlimited immutable audit',
      'dedicated account manager',
      '99.99% uptime',
      'full rest api',
      'custom domain, ssl',
      ...featureNames.filter(f => f.entitlement).map(f => f.entitlement.toLowerCase())
    ];

    const extraEntitlements = [];
    const seenExtra = new Set();
    plans.forEach(p => {
      (p.entitlements || []).forEach(ent => {
        const lower = (ent.name || '').trim().toLowerCase();
        if (!lower || seenExtra.has(lower)) return;
        const isBaseline = baselineCanonicalNames.some(prefix => lower.includes(prefix));
        if (!isBaseline) {
          seenExtra.add(lower);
          extraEntitlements.push({
            category: 'Custom Capability',
            name: ent.name,
            entitlement: ent.name
          });
        }
      });
    });

    const allMatrixRows = [...featureNames, ...extraEntitlements];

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
                <th style="padding:12px 18px;font-weight:600;color:var(--color-text-primary);min-width:240px;">Feature / Capability</th>
                ${plans.map(p => `
                  <th style="padding:12px 16px;font-weight:700;color:var(--color-text-primary);text-align:center;min-width:130px;${p.isPopular ? 'background:var(--color-surface-hover);' : ''}">
                    <div>${QrewUI.escapeHtml(p.name)}</div>
                    <div style="font-size:11.5px;font-weight:500;color:var(--color-text-muted);">$${p.monthlyPrice}/mo</div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${allMatrixRows.map((feat, idx) => {
                return `
                  <tr style="border-bottom:1px solid var(--color-border-subtle);background:${idx % 2 === 0 ? 'transparent' : 'var(--color-surface-nested)'};">
                    <td style="padding:12px 18px;color:var(--color-text-primary);font-weight:500;">
                      <div>${QrewUI.escapeHtml(feat.name)}</div>
                      <div style="font-size:11px;color:var(--color-text-muted);">${QrewUI.escapeHtml(feat.category)}</div>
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

  function getBaselineEntitlementsForNewTier() {
    const plans = window.QrewStore ? window.QrewStore.getSubscriptionPlans() : [];
    const starter = plans.find(p => p.key === 'Starter') || plans[0];
    if (starter && Array.isArray(starter.entitlements) && starter.entitlements.length > 0) {
      return starter.entitlements.map((e, idx) => ({
        name: e.name,
        included: idx < 6
      }));
    }
    return [
      { name: 'Advanced Dynamic Formula Invoicing', included: true },
      { name: 'Multi-Currency & Real-Time FX Conversion', included: true },
      { name: 'Custom RBAC Role Matrix Builder', included: true },
      { name: 'REST API & Webhooks Access', included: false },
      { name: 'Custom Domain & Tenant White-labeling', included: false },
      { name: 'Dedicated Account Manager & 99.99% SLA', included: false }
    ];
  }

  // Shared Admin Modal to Create a Custom Tier or Edit Any Plan
  function openPlanEditorModal(existingPlan) {
    if (!window.QrewStore) return;
    const isCreate = !existingPlan;
    const plan = existingPlan ? JSON.parse(JSON.stringify(existingPlan)) : {
      id: '',
      key: '',
      name: '',
      tagline: '',
      badge: 'Custom Tier',
      monthlyPrice: 249,
      annualPrice: 199,
      isPopular: false,
      isCustom: true,
      auditRetention: '1 Year',
      supportSla: '4h Priority',
      quotas: {
        offices: 10,
        staff: 50,
        storageGB: 250,
        invoicesPerMonth: 2500
      },
      entitlements: getBaselineEntitlementsForNewTier()
    };

    const canEditName = isCreate || !!plan.isCustom;
    const entitlementsState = (plan.entitlements || []).map(e => ({ name: e.name, included: !!e.included }));

    const modalBodyHtml = `
      <form id="plan-editor-form" onsubmit="event.preventDefault();" style="display:flex;flex-direction:column;gap:18px;width:100%;box-sizing:border-box;">
        ${!isCreate ? `
          <div style="background:var(--color-surface-nested);padding:14px 18px;border-radius:var(--radius-sm);border:1px solid var(--color-border);display:flex;align-items:center;justify-content:space-between;gap:12px;box-sizing:border-box;">
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--color-text-muted);letter-spacing:0.04em;">
                ${plan.isCustom ? 'Custom Subscription Tier' : 'Subscription Tier'}
              </div>
              <div style="font-size:17px;font-weight:700;color:var(--color-text-primary);">${QrewUI.escapeHtml(plan.name)}</div>
            </div>
            <span class="badge" style="background:var(--color-surface);color:var(--color-text-muted);border:1px solid var(--color-border);font-size:11.5px;font-weight:600;">
              ID: ${QrewUI.escapeHtml(plan.id)}
            </span>
          </div>
        ` : `
          <div style="background:var(--color-surface-nested);padding:12px 16px;border-radius:var(--radius-sm);border:1px solid var(--color-border);font-size:12.5px;color:var(--color-text-muted);line-height:1.45;">
            Define a custom commercial tier with its own pricing, resource limits, SLA guarantees, and unlocked feature entitlements.
          </div>
        `}

        <!-- Tier Name & Tagline -->
        <div style="display:grid;grid-template-columns:${canEditName ? '1fr 1.5fr' : '1fr'};gap:14px;">
          ${canEditName ? `
            <div>
              <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
                Tier Name <span style="color:var(--color-danger);">*</span>
              </label>
              <input type="text" id="plan-form-name" class="form-input" value="${QrewUI.escapeHtml(plan.name)}" placeholder="e.g. Maritime VIP, Custom Fleet" style="width:100%;box-sizing:border-box;font-size:13.5px;font-weight:600;" required />
            </div>
          ` : ''}
          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Tier Description & Target Audience
            </label>
            <input type="text" id="plan-form-tagline" class="form-input" value="${QrewUI.escapeHtml(plan.tagline || '')}" placeholder="e.g. Tailored for high-volume port operators." style="width:100%;box-sizing:border-box;font-size:13px;" />
          </div>
        </div>

        <!-- Pricing Fields -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Monthly Price (USD) <span style="color:var(--color-danger);">*</span>
            </label>
            <div style="position:relative;display:flex;align-items:center;">
              <span style="position:absolute;left:12px;color:var(--color-text-muted);font-weight:600;font-size:14px;">$</span>
              <input type="number" id="plan-form-monthly-price" class="form-input" value="${plan.monthlyPrice}" min="0" max="99999" step="1" style="padding-left:28px;width:100%;box-sizing:border-box;font-size:15px;font-weight:600;" required />
            </div>
            <div class="form-hint" style="margin-top:4px;">Billed every month</div>
          </div>

          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Annual Rate (USD/mo) <span style="color:var(--color-danger);">*</span>
            </label>
            <div style="position:relative;display:flex;align-items:center;">
              <span style="position:absolute;left:12px;color:var(--color-text-muted);font-weight:600;font-size:14px;">$</span>
              <input type="number" id="plan-form-annual-price" class="form-input" value="${plan.annualPrice}" min="0" max="99999" step="1" style="padding-left:28px;width:100%;box-sizing:border-box;font-size:15px;font-weight:600;" required />
            </div>
            <div class="form-hint" style="margin-top:4px;">Discounted annual rate (per month)</div>
          </div>
        </div>

        <!-- Badge & Popular Check -->
        <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;align-items:center;">
          <div>
            <label class="form-label" style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);display:block;margin-bottom:6px;">
              Badge Label (optional)
            </label>
            <input type="text" id="plan-form-badge" class="form-input" value="${QrewUI.escapeHtml(plan.badge || '')}" placeholder="e.g. Custom Tier, Most Popular, Best Value" style="width:100%;box-sizing:border-box;font-size:13px;" />
          </div>
          <div style="padding-top:22px;">
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;cursor:pointer;user-select:none;">
              <input type="checkbox" id="plan-form-popular" ${plan.isPopular ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer;" />
              <span>Mark Popular</span>
            </label>
          </div>
        </div>

        <!-- Resource Quotas -->
        <div style="padding-top:14px;border-top:1px solid var(--color-border);">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--color-text-muted);margin-bottom:12px;">
            Resource Limits & Quotas
          </div>
          <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:12px;">
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Max Offices
              </label>
              <input type="number" id="plan-form-offices" class="form-input" value="${plan.quotas.offices}" min="1" max="999" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Max Staff Seats
              </label>
              <input type="number" id="plan-form-staff" class="form-input" value="${plan.quotas.staff}" min="1" max="9999" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Storage (GB)
              </label>
              <input type="number" id="plan-form-storage" class="form-input" value="${plan.quotas.storageGB}" min="1" max="10000" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
            <div>
              <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                Invoices / mo
              </label>
              <input type="number" id="plan-form-invoices" class="form-input" value="${plan.quotas.invoicesPerMonth || 1000}" min="1" max="99999" style="width:100%;box-sizing:border-box;font-size:13px;" />
            </div>
          </div>

          ${plan.isCustom ? `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px;">
              <div>
                <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                  Audit Trail Retention
                </label>
                <input type="text" id="plan-form-audit-retention" class="form-input" value="${QrewUI.escapeHtml(plan.auditRetention || '1 Year')}" placeholder="e.g. 1 Year, Unlimited Vault" style="width:100%;box-sizing:border-box;font-size:13px;" />
              </div>
              <div>
                <label class="form-label" style="font-size:12px;font-weight:500;color:var(--color-text-muted);display:block;margin-bottom:4px;">
                  Support Response SLA
                </label>
                <input type="text" id="plan-form-support-sla" class="form-input" value="${QrewUI.escapeHtml(plan.supportSla || '4h Priority')}" placeholder="e.g. 2h Expedited, 15m Dedicated TAM" style="width:100%;box-sizing:border-box;font-size:13px;" />
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Feature Entitlements Checklist & Toggles -->
        <div style="padding-top:16px;border-top:1px solid var(--color-border);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--color-text-muted);">
                Feature & Capability Entitlements
              </div>
              <div style="font-size:11.5px;color:var(--color-text-muted);margin-top:2px;">
                Toggle capabilities or add custom feature lines for this tier.
              </div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-ghost" id="btn-select-all-features" style="height:26px;font-size:11px;padding:0 8px;">Check All</button>
              <button type="button" class="btn btn-ghost" id="btn-deselect-all-features" style="height:26px;font-size:11px;padding:0 8px;">Uncheck All</button>
            </div>
          </div>

          <div id="plan-entitlements-list" style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;background:var(--color-surface-nested);padding:14px;border-radius:var(--radius-sm);border:1px solid var(--color-border);max-height:240px;overflow-y:auto;"></div>

          <div style="display:flex;gap:8px;margin-top:10px;">
            <input type="text" id="new-entitlement-input" class="form-input" placeholder="Add custom feature / entitlement (e.g. Dedicated VPN Tunnel)" style="flex:1;font-size:12.5px;height:34px;" />
            <button type="button" class="btn btn-secondary" id="btn-add-entitlement" style="height:34px;font-size:12px;white-space:nowrap;">
              ${QrewUI.getIcon('plus')}
              <span>Add Feature</span>
            </button>
          </div>
        </div>
      </form>
    `;

    const modalFooterHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;">
        <div>
          ${!isCreate && plan.isCustom ? `
            <button type="button" class="btn btn-ghost" id="delete-plan-modal-btn" style="color:var(--color-danger);border:1px solid rgba(220,38,38,0.25);font-size:12.5px;">
              ${QrewUI.getIcon('trash')}
              <span>Remove Tier</span>
            </button>
          ` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
          <button class="btn btn-primary" id="save-plan-btn" style="background:var(--color-secondary);border-color:var(--color-secondary);color:#ffffff;">
            ${QrewUI.getIcon('check')}
            <span>${isCreate ? 'Create Custom Tier' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    `;

    QrewUI.openModal({
      title: isCreate ? 'Add Custom Subscription Tier' : `Edit Subscription Plan: ${plan.name}`,
      bodyHtml: modalBodyHtml,
      footerHtml: modalFooterHtml,
      maxWidth: '700px',
      className: 'modal-lg',
      onOpen: (modalEl) => {
        const listEl = modalEl.querySelector('#plan-entitlements-list');

        const renderEntitlementsChecklist = () => {
          if (!listEl) return;
          listEl.innerHTML = entitlementsState.map((ent, idx) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:var(--radius-xs);background:var(--color-surface-white);border:1px solid var(--color-border-subtle);">
              <label style="display:flex;align-items:flex-start;gap:9px;font-size:12.5px;color:var(--color-text-primary);cursor:pointer;flex:1;user-select:none;">
                <input type="checkbox" class="plan-entitlement-checkbox" data-index="${idx}" ${ent.included ? 'checked' : ''} style="width:16px;height:16px;cursor:pointer;margin-top:2px;flex-shrink:0;" />
                <span style="line-height:1.35;font-weight:${ent.included ? '600' : '400'};">${QrewUI.escapeHtml(ent.name)}</span>
              </label>
              ${plan.isCustom ? `
                <button type="button" class="btn btn-ghost btn-remove-entitlement" data-index="${idx}" title="Remove feature line" style="padding:2px 4px;height:auto;color:var(--color-text-muted);flex-shrink:0;">
                  ${QrewUI.getIcon('close')}
                </button>
              ` : ''}
            </div>
          `).join('');

          listEl.querySelectorAll('.plan-entitlement-checkbox').forEach(cb => {
            cb.onchange = () => {
              const i = parseInt(cb.getAttribute('data-index'), 10);
              if (!Number.isNaN(i) && entitlementsState[i]) {
                entitlementsState[i].included = cb.checked;
              }
            };
          });

          listEl.querySelectorAll('.btn-remove-entitlement').forEach(btn => {
            btn.onclick = () => {
              const i = parseInt(btn.getAttribute('data-index'), 10);
              if (!Number.isNaN(i)) {
                entitlementsState.splice(i, 1);
                renderEntitlementsChecklist();
              }
            };
          });
        };

        renderEntitlementsChecklist();

        const selectAllBtn = modalEl.querySelector('#btn-select-all-features');
        const deselectAllBtn = modalEl.querySelector('#btn-deselect-all-features');
        if (selectAllBtn) {
          selectAllBtn.onclick = () => {
            entitlementsState.forEach(e => { e.included = true; });
            renderEntitlementsChecklist();
          };
        }
        if (deselectAllBtn) {
          deselectAllBtn.onclick = () => {
            entitlementsState.forEach(e => { e.included = false; });
            renderEntitlementsChecklist();
          };
        }

        const newFeatureInput = modalEl.querySelector('#new-entitlement-input');
        const addFeatureBtn = modalEl.querySelector('#btn-add-entitlement');
        const addCustomFeature = () => {
          const val = newFeatureInput ? newFeatureInput.value.trim() : '';
          if (!val) return;
          if (entitlementsState.some(e => e.name.toLowerCase() === val.toLowerCase())) {
            QrewUI.showToast('That feature is already in the list', 'warning');
            return;
          }
          entitlementsState.push({ name: val, included: true });
          newFeatureInput.value = '';
          renderEntitlementsChecklist();
          if (listEl) listEl.scrollTop = listEl.scrollHeight;
        };
        if (addFeatureBtn) addFeatureBtn.onclick = addCustomFeature;
        if (newFeatureInput) {
          newFeatureInput.onkeydown = (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addCustomFeature();
            }
          };
        }

        const deleteBtn = modalEl.querySelector('#delete-plan-modal-btn');
        if (deleteBtn && !isCreate && plan.isCustom) {
          deleteBtn.onclick = () => {
            QrewUI.closeModal();
            setTimeout(() => confirmDeletePlan(plan.id), 220);
          };
        }

        const saveBtn = modalEl.querySelector('#save-plan-btn');
        if (saveBtn) {
          saveBtn.onclick = () => {
            const nameInput = modalEl.querySelector('#plan-form-name');
            const name = nameInput ? nameInput.value.trim() : plan.name;
            if (canEditName && !name) {
              QrewUI.showToast('Please enter a tier name', 'danger');
              if (nameInput) nameInput.focus();
              return;
            }

            const monthlyRaw = parseFloat(modalEl.querySelector('#plan-form-monthly-price').value);
            const annualRaw = parseFloat(modalEl.querySelector('#plan-form-annual-price').value);
            const monthlyPrice = Number.isFinite(monthlyRaw) ? Math.max(0, monthlyRaw) : 0;
            const annualPrice = Number.isFinite(annualRaw) ? Math.max(0, annualRaw) : 0;
            const tagline = modalEl.querySelector('#plan-form-tagline').value.trim();
            const badge = modalEl.querySelector('#plan-form-badge').value.trim();
            const isPopular = modalEl.querySelector('#plan-form-popular').checked;
            const offices = Math.max(1, parseInt(modalEl.querySelector('#plan-form-offices').value, 10) || 1);
            const staff = Math.max(1, parseInt(modalEl.querySelector('#plan-form-staff').value, 10) || 1);
            const storageGB = Math.max(1, parseInt(modalEl.querySelector('#plan-form-storage').value, 10) || 1);
            const invoicesPerMonth = Math.max(1, parseInt(modalEl.querySelector('#plan-form-invoices').value, 10) || 100);
            const auditRetentionEl = modalEl.querySelector('#plan-form-audit-retention');
            const supportSlaEl = modalEl.querySelector('#plan-form-support-sla');

            const payload = {
              ...(canEditName ? { name, key: name } : {}),
              monthlyPrice,
              annualPrice,
              tagline,
              badge,
              isPopular,
              ...(auditRetentionEl ? { auditRetention: auditRetentionEl.value.trim() || '1 Year' } : {}),
              ...(supportSlaEl ? { supportSla: supportSlaEl.value.trim() || '4h Priority' } : {}),
              quotas: {
                offices,
                staff,
                storageGB,
                invoicesPerMonth
              },
              entitlements: entitlementsState.map(e => ({ name: e.name, included: !!e.included }))
            };

            try {
              if (isCreate) {
                const created = window.QrewStore.createSubscriptionPlan(payload);
                QrewUI.closeModal();
                QrewUI.showToast(`Created custom tier "${created.name}" ($${created.monthlyPrice}/mo)`, 'success');
              } else {
                window.QrewStore.updateSubscriptionPlan(plan.id, payload);
                QrewUI.closeModal();
                QrewUI.showToast(`Updated pricing, quotas & features for ${name} ($${monthlyPrice}/mo)`, 'success');
              }
              refreshView();
            } catch (err) {
              QrewUI.showToast(err.message || 'Could not save subscription tier', 'danger');
            }
          };
        }
      }
    });
  }

  function openCreatePlanModal() {
    openPlanEditorModal(null);
  }

  function openEditPlanModal(planIdOrKey) {
    if (!window.QrewStore) return;
    const plan = window.QrewStore.getSubscriptionPlan(planIdOrKey);
    if (!plan) {
      QrewUI.showToast('Subscription plan not found', 'danger');
      return;
    }
    openPlanEditorModal(plan);
  }

  function confirmDeletePlan(planIdOrKey) {
    if (!window.QrewStore) return;
    const plan = window.QrewStore.getSubscriptionPlan(planIdOrKey);
    if (!plan) {
      QrewUI.showToast('Subscription plan not found', 'danger');
      return;
    }
    if (!plan.isCustom) {
      QrewUI.showToast('Built-in subscription tiers cannot be removed.', 'warning');
      return;
    }

    const allPlans = window.QrewStore.getSubscriptionPlans();
    const remainingPlans = allPlans.filter(p => p.id !== plan.id);
    const enrolledTenants = getTenantsUsingPlan(plan.key);
    const defaultFallback = (remainingPlans.find(p => p.key === 'Enterprise') || remainingPlans[0] || { key: 'Enterprise' }).key;

    QrewUI.openModal({
      title: `Remove Custom Tier: ${plan.name}`,
      bodyHtml: `
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;gap:12px;align-items:flex-start;">
            <div style="color:var(--color-danger);flex-shrink:0;margin-top:2px;">
              ${QrewUI.getIcon('alert')}
            </div>
            <div style="font-size:13.5px;color:var(--color-text-primary);line-height:1.5;">
              Are you sure you want to remove the custom tier <strong>${QrewUI.escapeHtml(plan.name)}</strong> ($${formatPrice(plan.monthlyPrice)}/mo)? This action removes the tier from the catalog.
            </div>
          </div>
          ${enrolledTenants.length > 0 ? `
            <div style="background:var(--color-surface-nested);border:1px solid var(--color-border);border-radius:var(--radius-sm);padding:12px 14px;">
              <div style="font-size:12.5px;font-weight:600;color:var(--color-text-primary);margin-bottom:6px;">
                ${enrolledTenants.length} ${enrolledTenants.length === 1 ? 'tenant is' : 'tenants are'} currently assigned to this tier
              </div>
              <label class="form-label" style="font-size:12px;color:var(--color-text-muted);display:block;margin-bottom:6px;">
                Reassign affected tenant${enrolledTenants.length === 1 ? '' : 's'} to:
              </label>
              <select id="delete-plan-fallback-select" class="form-select" style="width:100%;">
                ${remainingPlans.map(p => `
                  <option value="${QrewUI.escapeHtml(p.key)}" ${p.key === defaultFallback ? 'selected' : ''}>
                    ${QrewUI.escapeHtml(p.name)} ($${formatPrice(p.monthlyPrice)}/mo)
                  </option>
                `).join('')}
              </select>
            </div>
          ` : ''}
        </div>
      `,
      footerHtml: `
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;width:100%;">
          <button class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
          <button class="btn btn-danger" id="confirm-delete-plan-btn">
            ${QrewUI.getIcon('trash')}
            <span>Remove Custom Tier</span>
          </button>
        </div>
      `,
      maxWidth: '500px',
      onOpen: (modalEl) => {
        const confirmBtn = modalEl.querySelector('#confirm-delete-plan-btn');
        if (confirmBtn) {
          confirmBtn.onclick = () => {
            const fallbackEl = modalEl.querySelector('#delete-plan-fallback-select');
            const fallbackKey = fallbackEl ? fallbackEl.value : defaultFallback;
            try {
              const res = window.QrewStore.deleteSubscriptionPlan(plan.id, fallbackKey);
              QrewUI.closeModal();
              if (res && res.reassignedCount > 0) {
                QrewUI.showToast(`Removed "${plan.name}" and reassigned ${res.reassignedCount} tenant(s) to ${res.fallbackPlanKey}`, 'success');
              } else {
                QrewUI.showToast(`Removed custom tier "${plan.name}"`, 'success');
              }
              refreshView();
            } catch (err) {
              QrewUI.showToast(err.message || 'Could not remove tier', 'danger');
            }
          };
        }
      }
    });
  }

  function resetSubscriptionPlansPrompt() {
    const plans = window.QrewStore ? window.QrewStore.getSubscriptionPlans() : [];
    const customCount = plans.filter(p => p.isCustom).length;
    const customNotice = customCount > 0
      ? ` This will also remove ${customCount} custom ${customCount === 1 ? 'tier' : 'tiers'}.`
      : '';

    QrewUI.confirmDialog({
      title: 'Reset Subscription Pricing Tiers?',
      message: `This will reset all 4 baseline pricing tiers (Starter, Standard, Professional, Enterprise) and their feature quotas back to factory defaults.${customNotice} Existing tenants will remain unaffected.`,
      confirmText: 'Reset to Factory Defaults',
      confirmClass: 'btn-danger',
      icon: 'refresh',
      onConfirm: () => {
        if (window.QrewStore) {
          window.QrewStore.resetSubscriptionPlans();
          QrewUI.showToast('Subscription pricing tiers reset to defaults', 'success');
          refreshView();
        }
      }
    });
  }

  function refreshView() {
    renderPlansAndEntitlements();
  }

  // Action handlers
  window.Qrew.actions = window.Qrew.actions || {};
  window.Qrew.actions.toggleBillingCycle = function(isAnnual) {
    billingCycle = isAnnual ? 'annual' : 'monthly';
    refreshView();
  };

  window.Qrew.actions.switchPlansTab = function(tabName) {
    activeTab = tabName;
    refreshView();
  };

  window.Qrew.actions.openCreatePlanModal = openCreatePlanModal;
  window.Qrew.actions.openEditPlanModal = openEditPlanModal;
  window.Qrew.actions.confirmDeletePlan = confirmDeletePlan;
  window.Qrew.actions.resetSubscriptionPlansPrompt = resetSubscriptionPlansPrompt;
  window.Qrew.actions.viewTenantsOnPlan = function(planKey) {
    activeTab = 'tenants';
    refreshView();
  };

  // Export view
  window.Qrew.views.platform.renderPlansAndEntitlements = renderPlansAndEntitlements;

})();
