/**
 * Qrew Core — Namespace, Shared State, Domain Helpers, Interface Registry
 */
(() => {
  const PANEL_THEMES = {
    // 1. Platform Super Admin (Deep Teal)
    'super-admin': {
      name: 'Platform Super Admin',
      primaryAccent: '#247C73',
      darkAccent: '#4EC2B4',
      lightAccent: 'rgba(36, 124, 115, 0.12)',
      hoverAccent: 'rgba(36, 124, 115, 0.22)',
      darkLightAccent: 'rgba(78, 194, 180, 0.18)',
      darkHoverAccent: 'rgba(78, 194, 180, 0.30)'
    },
    // 2. Platform Admin (Muted Blue)
    'platform': {
      name: 'Platform Admin Panel',
      primaryAccent: '#4779B8',
      darkAccent: '#7DAAE0',
      lightAccent: 'rgba(71, 121, 184, 0.12)',
      hoverAccent: 'rgba(71, 121, 184, 0.22)',
      darkLightAccent: 'rgba(125, 170, 224, 0.18)',
      darkHoverAccent: 'rgba(125, 170, 224, 0.30)'
    },
    // 3. Tenant Workspace (Muted Violet)
    'tenant': {
      name: 'Tenant Workspace',
      primaryAccent: '#8871AC',
      darkAccent: '#B8A5D6',
      lightAccent: 'rgba(136, 113, 172, 0.12)',
      hoverAccent: 'rgba(136, 113, 172, 0.22)',
      darkLightAccent: 'rgba(184, 165, 214, 0.18)',
      darkHoverAccent: 'rgba(184, 165, 214, 0.30)'
    },
    // 4. Tenant Admin (Muted Cyan)
    'tenant-super-admin': {
      name: 'Tenant Super Admin',
      primaryAccent: '#438A9C',
      darkAccent: '#72B9CB',
      lightAccent: 'rgba(67, 138, 156, 0.12)',
      hoverAccent: 'rgba(67, 138, 156, 0.22)',
      darkLightAccent: 'rgba(114, 185, 203, 0.18)',
      darkHoverAccent: 'rgba(114, 185, 203, 0.30)'
    },
    'tenant-admin': {
      name: 'Tenant Admin',
      primaryAccent: '#438A9C',
      darkAccent: '#72B9CB',
      lightAccent: 'rgba(67, 138, 156, 0.12)',
      hoverAccent: 'rgba(67, 138, 156, 0.22)',
      darkLightAccent: 'rgba(114, 185, 203, 0.18)',
      darkHoverAccent: 'rgba(114, 185, 203, 0.30)'
    },
    // 5. Office Workspace (Sage Green)
    'office': {
      name: 'Office Workspace',
      primaryAccent: '#47856C',
      darkAccent: '#79BFA4',
      lightAccent: 'rgba(71, 133, 108, 0.12)',
      hoverAccent: 'rgba(71, 133, 108, 0.22)',
      darkLightAccent: 'rgba(121, 191, 164, 0.18)',
      darkHoverAccent: 'rgba(121, 191, 164, 0.30)'
    },
    'department': {
      name: 'Department Queue',
      primaryAccent: '#47856C',
      darkAccent: '#79BFA4',
      lightAccent: 'rgba(71, 133, 108, 0.12)',
      hoverAccent: 'rgba(71, 133, 108, 0.22)',
      darkLightAccent: 'rgba(121, 191, 164, 0.18)',
      darkHoverAccent: 'rgba(121, 191, 164, 0.30)'
    },
    'member': {
      name: 'Member Space',
      primaryAccent: '#47856C',
      darkAccent: '#79BFA4',
      lightAccent: 'rgba(71, 133, 108, 0.12)',
      hoverAccent: 'rgba(71, 133, 108, 0.22)',
      darkLightAccent: 'rgba(121, 191, 164, 0.18)',
      darkHoverAccent: 'rgba(121, 191, 164, 0.30)'
    },
    // 6. Office Admin Panel (Muted Amber)
    'office-admin': {
      name: 'Office Admin Panel',
      primaryAccent: '#B38A4C',
      darkAccent: '#E2B877',
      lightAccent: 'rgba(179, 138, 76, 0.12)',
      hoverAccent: 'rgba(179, 138, 76, 0.22)',
      darkLightAccent: 'rgba(226, 184, 119, 0.18)',
      darkHoverAccent: 'rgba(226, 184, 119, 0.30)'
    },
    // 7. Office Config (Dusty Rose)
    'office-config': {
      name: 'Office Config',
      primaryAccent: '#EA580C',
      darkAccent: '#FB923C',
      lightAccent: '#FFF7ED',
      hoverAccent: '#FFEDD5',
      darkLightAccent: 'rgba(251, 146, 60, 0.18)',
      darkHoverAccent: 'rgba(251, 146, 60, 0.30)'
    },
    'ui-components': {
      name: 'UI Components',
      primaryAccent: '#0F766E',
      darkAccent: '#2DD4BF',
      lightAccent: '#F0FDFA',
      hoverAccent: '#CCFBF1',
      darkLightAccent: 'rgba(45, 212, 191, 0.18)',
      darkHoverAccent: 'rgba(45, 212, 191, 0.30)'
    }
  };

  const Qrew = {
    state: {
      activeWorkspace: 'platform',
      currentRoute: 'platform/overview',
      currentView: 'overview',
      routeParams: {},
      sidebarCollapsed: false,
      selectedRoleLevel: 'platform',
      selectedRoleId: 'role_plt_owner',
      currentTenantId: 'ten_sst',
      currentOfficeId: 'off_ctg_port',
      currentDeptId: 'dept_ctg_ops',
      currentMemberId: 'usr_nusrat'
    },

    dom: {},
    interfaces: {},
    views: {
      platform: {},
      tenant: {},
      'office-config': {}
    },
    actions: {},
    shell: {},
    wireframe: {},

    initDom() {
      this.dom = {
        mainContent: document.getElementById('main-content'),
        sidebar: document.getElementById('sidebar'),
        sidebarHeader: document.getElementById('sidebar-header'),
        sidebarBrandLogo: document.getElementById('sidebar-brand-logo'),
        sidebarBrandName: document.getElementById('sidebar-brand-name'),
        sidebarBrandBadge: document.getElementById('sidebar-brand-badge'),
        sidebarContextPicker: document.getElementById('sidebar-context-picker'),
        sidebarContextLabel: document.getElementById('sidebar-context-label'),
        sidebarContextSelect: document.getElementById('sidebar-context-select'),
        sidebarNav: document.getElementById('sidebar-nav'),
        sidebarFooter: document.getElementById('sidebar-footer') || document.querySelector('.sidebar-footer'),
        sidebarResizer: document.getElementById('sidebar-resizer'),
        sidebarToggle: document.getElementById('sidebar-toggle-btn'),
        mobileMenuBtn: document.getElementById('mobile-menu-btn'),
        userDropdownTrigger: document.getElementById('user-profile-trigger'),
        userDropdownMenu: document.getElementById('user-dropdown-menu'),
        notificationsTrigger: document.getElementById('notifications-trigger'),
        notificationsPopover: document.getElementById('notifications-popover')
      };
    },

    registerInterface(def) {
      if (def && def.id) {
        this.interfaces[def.id] = def;
      }
    },

    getTenantDomain(tenantId) {
      const targetId = (!tenantId || tenantId === 'ten_ctg') ? (this.state.currentTenantId || 'ten_sst') : tenantId;
      const tenant = (typeof QrewStore !== 'undefined' && QrewStore.getTenantById)
        ? (QrewStore.getTenantById(targetId) || QrewStore.getTenants()[0])
        : null;
      if (tenant && tenant.domain) return tenant.domain;
      return 'sst.com';
    },

    getOfficeDomain(office) {
      const isMongla = office && (office.id === 'off_mgl_port' || (office.name && office.name.toLowerCase().includes('mongla')));
      return isMongla ? 'sst.mgl.com' : 'sst.ctg.com';
    },

    hexToRgb(hex) {
      if (!hex || typeof hex !== 'string') return '37, 99, 235';
      let c = hex.replace('#', '');
      if (c.length === 3) c = c.split('').map(x => x + x).join('');
      const num = parseInt(c, 16);
      if (isNaN(num)) return '37, 99, 235';
      const r = (num >> 16) & 255;
      const g = (num >> 8) & 255;
      const b = num & 255;
      return `${r}, ${g}, ${b}`;
    },

    getAccentHover(hex, isDark) {
      const ACCENT_HOVER_MAP = {
        // 1. Platform Super Admin (Deep Teal)
        '#247C73': { light: '#1C645C', dark: '#35968C' },
        '#4EC2B4': { light: '#247C73', dark: '#6ED3C7' },
        // 2. Platform Admin (Muted Blue)
        '#4779B8': { light: '#396399', dark: '#5C8EC9' },
        '#7DAAE0': { light: '#4779B8', dark: '#9BBCF0' },
        // 3. Tenant Workspace (Muted Violet)
        '#8871AC': { light: '#705A93', dark: '#9C86BF' },
        '#B8A5D6': { light: '#8871AC', dark: '#CDBFE4' },
        // 4. Tenant Admin (Muted Cyan)
        '#438A9C': { light: '#356F7E', dark: '#549EAF' },
        '#72B9CB': { light: '#438A9C', dark: '#8DCADB' },
        // 5. Office Workspace (Sage Green)
        '#47856C': { light: '#386B56', dark: '#599C80' },
        '#79BFA4': { light: '#47856C', dark: '#94CFB9' },
        // 6. Office Admin Panel (Muted Amber)
        '#B38A4C': { light: '#946F38', dark: '#C79D5C' },
        '#E2B877': { light: '#B38A4C', dark: '#ECC88F' },
        // 7. Office Config (Dusty Rose)
        '#B66F79': { light: '#995962', dark: '#C7818B' },
        '#E49FA8': { light: '#B66F79', dark: '#EEB2BB' },
        // Semantic & Legacy Fallbacks
        '#0F766E': { light: '#115E59', dark: '#14B8A6' },
        '#2DD4BF': { light: '#0F766E', dark: '#5EEAD4' },
        '#1D4ED8': { light: '#1E40AF', dark: '#3B82F6' },
        '#60A5FA': { light: '#1D4ED8', dark: '#93C5FD' },
        '#4D7C3A': { light: '#3E642E', dark: '#68A64F' },
        '#86C96B': { light: '#4D7C3A', dark: '#A5DC90' },
        '#B54770': { light: '#99355B', dark: '#D8668F' },
        '#F08AAE': { light: '#B54770', dark: '#F6B2CB' },
        '#6D28D9': { light: '#5B21B6', dark: '#8B5CF6' },
        '#C084FC': { light: '#6D28D9', dark: '#DDD6FE' },
        '#B45309': { light: '#92400E', dark: '#D97706' },
        '#FB923C': { light: '#B45309', dark: '#FDBA74' },
        '#8A6500': { light: '#715200', dark: '#A17700' },
        '#FACC15': { light: '#8A6500', dark: '#FDE047' },
        '#059669': { light: '#047857', dark: '#10B981' }
      };
      if (!hex || typeof hex !== 'string') return isDark ? '#7DAAE0' : '#4779B8';
      const upper = hex.toUpperCase();
      for (const [key, val] of Object.entries(ACCENT_HOVER_MAP)) {
        if (key.toUpperCase() === upper) {
          return isDark ? val.dark : val.light;
        }
      }
      let c = hex.replace('#', '');
      if (c.length === 3) c = c.split('').map(x => x + x).join('');
      let num = parseInt(c, 16);
      if (isNaN(num)) return isDark ? '#7DAAE0' : '#4779B8';
      let factor = isDark ? 28 : -28;
      let r = Math.min(255, Math.max(0, ((num >> 16) & 255) + factor));
      let g = Math.min(255, Math.max(0, ((num >> 8) & 255) + factor));
      let b = Math.min(255, Math.max(0, (num & 255) + factor));
      return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
    },

    applyPanelTheme(workspace) {
      const theme = PANEL_THEMES[workspace] || PANEL_THEMES['platform'];
      document.body.setAttribute('data-workspace', workspace);
      document.body.classList.remove('ws-platform', 'ws-super-admin', 'ws-tenant', 'ws-office', 'ws-office-admin', 'ws-office-config', 'ws-ui-components');
      document.body.classList.add(`ws-${workspace}`);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const secondaryCustom = localStorage.getItem('qrew_ui_secondary') || localStorage.getItem('qrew_ui_accent');

      const targets = [document.documentElement, document.body].filter(Boolean);
      if (secondaryCustom && secondaryCustom !== 'default') {
        const rgb = this.hexToRgb(secondaryCustom);
        const lightTint = isDark ? `rgba(${rgb}, 0.2)` : `rgba(${rgb}, 0.12)`;
        const hoverTint = isDark ? `rgba(${rgb}, 0.32)` : `rgba(${rgb}, 0.2)`;
        const accentHover = this.getAccentHover(secondaryCustom, isDark);

        targets.forEach(el => {
          el.style.setProperty('--color-secondary', secondaryCustom);
          el.style.setProperty('--panel-accent', secondaryCustom);
          el.style.setProperty('--panel-accent-light', lightTint);
          el.style.setProperty('--panel-accent-hover', hoverTint);
          el.style.setProperty('--color-accent', secondaryCustom);
          el.style.setProperty('--color-accent-hover', accentHover);
        });
      } else {
        targets.forEach(el => {
          el.style.removeProperty('--color-secondary');
          el.style.removeProperty('--panel-accent');
          el.style.removeProperty('--panel-accent-light');
          el.style.removeProperty('--panel-accent-hover');
          el.style.removeProperty('--color-accent');
          el.style.removeProperty('--color-accent-hover');
        });
      }
    },

    renderBlankTitledPage(title) {
      if (!this.dom.mainContent) return;
      this.dom.mainContent.innerHTML = `
        <div class="page-header" style="margin-bottom: 24px;">
          <div class="page-title-group">
            <h1 class="page-title" style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 0;">${QrewUI.escapeHtml(title)}</h1>
          </div>
        </div>
      `;
    }
  };

  window.Qrew = Qrew;
})();
