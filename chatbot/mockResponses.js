(() => {
  const exact = {
    'What is Qrew?': 'Qrew is a multi-tenant operations platform organized across platform, tenant, office, department, and member levels.',
    'What features does Qrew offer?': 'Qrew includes workspace navigation, tenant and office management, role controls, configuration tools, records, and operational views.',
    'Which businesses can use Qrew?': 'Qrew can support organizations that need coordinated operations across multiple offices, teams, or tenant entities.',
    'How does Qrew work?': 'Each user works within a defined workspace context. Platform, tenant, office, and configuration areas keep navigation and responsibilities separated.',
    'How do I manage tenants?': 'Open the Tenants area to review tenant details, manage access status, and inspect associated offices and members.',
    'How do I manage platform users?': 'Use the Platform Access area to review platform users and role assignments. Changes should remain within authorized platform administration.',
    'How can I check tenant information?': 'Open a tenant from the Tenants directory to review its profile, offices, members, and operational status.',
    'How do I manage platform access?': 'Use Platform Access and the permission catalog to review authorized roles and governance assignments.',
    'Explain tenant provisioning': 'Tenant provisioning creates the tenant context, then assigns its offices, administrative roles, and enabled modules.',
    'How can I monitor platform activity?': 'Use audit logs and system health views to review recorded platform activity and operational status.',
    'What services are available?': 'Available services depend on the tenant and enabled modules. Use the tenant navigation to find active offices and services.',
    'How do I access my workspace?': 'Use the Tenant Admin Panel or sign in through the tenant entry point, then select the workspace assigned to your role.',
    'Where can I get help?': 'Use this assistant for general navigation guidance or contact the tenant support channel shown in your workspace.',
    'How do I manage offices?': 'Open Offices to review existing locations, add or update office details, and confirm tenant assignments.',
    'How do I manage tenant members?': 'Open Members to review the tenant member list and manage their office or role assignments.',
    'How can I check available modules?': 'Open Settings or Modules where available to review which tenant features are enabled.',
    'How do I manage tenant-level access?': 'Use tenant access controls to review administrative roles and assign permissions within the tenant boundary.',
    'How can I monitor office activities?': 'Use office activity and audit views to review recent operational changes and assigned responsibilities.',
    'Explain available modules': 'Available modules are the tenant-enabled features configured for each office and workspace.',
    'How do I manage clients?': 'Open the Clients view to review and maintain office client records.',
    'How do I manage office files?': 'Open Files to organize and review documents associated with the office.',
    'Explain finance management': 'Use the Financials view to review office transactions and finance activity within the available mock workspace.',
    'How do I manage staff activities?': 'Open Staffs or department views to review assignments and operational activities.',
    'How do I manage orders?': 'Open Orders to review customer orders and update their fulfillment status.',
    'How do I check product stock?': 'Open Products & Stock to review quantities and availability for each product.',
    'Which products are low in stock?': 'The low-stock view shows Sundarban Honey and Jute Market Tote in the current mock catalog.',
    'How do I manage customer reviews?': 'Open the Reviews area to inspect customer feedback and take an authorized administrative action.',
    'Explain order statuses': 'Pending is awaiting processing, Processing is being prepared, Shipped is in transit, and Delivered is complete. Cancelled orders are stopped.',
    'How do I manage office staff?': 'Open Staff Management to review staff records and update authorized office assignments.',
    'How do I assign responsibilities?': 'Open Staff or Department views to assign roles and responsibilities within the office structure.',
    'How do I monitor office activities?': 'Use the Activity view to review operational events and recent office changes.',
    'How do I configure modules?': 'Open Module Configuration to enable or review the provider-defined features available to offices.',
    'How do I add custom fields?': 'Open Customize Fields, choose the relevant module, and define the field with its validation and display settings.',
    'How do I configure workflows?': 'Open Workflow settings to define stages, transitions, and the responsibilities at each step.',
    'How do I manage office navigation?': 'Open navigation configuration to arrange enabled modules and determine where each office feature appears.',
    'How do I preview configuration changes?': 'Use the configuration preview or preview mode before applying a publish action.',
    'How do I publish a configuration?': 'Review the configuration and use Publish only after verifying that the enabled modules and fields match the tenant requirements.'
  };

  window.QrewChatbotMock = {
    respond(configId, text) {
      const direct = exact[text];
      if (direct) return direct;

      const question = text.toLowerCase();
      const keywords = [
        ['tenant', 'Tenant tools are available in the tenant directory and tenant workspace. Review the relevant office, member, or access view for the task.'],
        ['office', 'Office tools are separated into workplace operations, administration, and provider-side configuration. The available option depends on the active context.'],
        ['module', 'Module availability is controlled by provider configuration and tenant entitlements.'],
        ['stock', 'Open Products & Stock to review quantities. Items marked low stock need attention.'],
        ['order', 'Open Orders to review the order list and update fulfillment status.'],
        ['staff', 'Open Staff or Staff Management to review team assignments and responsibilities.'],
        ['field', 'Custom fields are configured in Office Config under Customize Fields.'],
        ['workflow', 'Workflow stages and transitions can be configured in the Office Config workflow area.'],
        ['publish', 'Publishing applies a reviewed provider configuration to the configured office scope.'],
        ['access', 'Access controls should be reviewed only in the role or permission area for the active workspace.'],
        ['help', 'Describe the area or task you need help with, and I can point you to the matching workspace view.']
      ];
      for (const [keyword, response] of keywords) {
        if (question.includes(keyword)) return response;
      }
      return 'I can help with navigation and general guidance in this workspace. Try one of the suggested prompts or ask about a specific feature.';
    }
  };
})();
