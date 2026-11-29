(() => {
  const chatbotConfigs = {
    landing: {
      id: 'landing',
      name: 'Qrew Guide',
      welcome: 'I can help you understand Qrew, its workspaces, and how teams use the platform.',
      prompts: [
        'What is Qrew?',
        'What features does Qrew offer?',
        'Which businesses can use Qrew?',
        'How does Qrew work?'
      ]
    },
    platform: {
      id: 'platform',
      name: 'Platform Assistant',
      welcome: 'I can guide you through platform tenants, users, and tenant information.',
      prompts: [
        'How do I manage tenants?',
        'How do I manage platform users?',
        'How can I check tenant information?'
      ]
    },
    'super-admin': {
      id: 'super-admin',
      name: 'Governance Assistant',
      welcome: 'I can help with platform access, tenant provisioning, and governance activity.',
      prompts: [
        'How do I manage platform access?',
        'Explain tenant provisioning',
        'How can I monitor platform activity?'
      ]
    },
    'tenant-landing': {
      id: 'tenant-landing',
      name: 'Tenant Guide',
      welcome: 'I can help you find tenant services, workspace access, and support information.',
      prompts: [
        'What services are available?',
        'How do I access my workspace?',
        'Where can I get help?'
      ]
    },
    tenant: {
      id: 'tenant',
      name: 'Tenant Assistant',
      welcome: 'I can help you manage offices, tenant members, and available modules.',
      prompts: [
        'How do I manage offices?',
        'How do I manage tenant members?',
        'How can I check available modules?'
      ]
    },
    'tenant-super-admin': {
      id: 'tenant-super-admin',
      name: 'Tenant Governance Assistant',
      welcome: 'I can help with tenant-level access, office activity, and module availability.',
      prompts: [
        'How do I manage tenant-level access?',
        'How can I monitor office activities?',
        'Explain available modules'
      ]
    },
    office: {
      id: 'office',
      name: 'Office Assistant',
      welcome: 'I can guide you through office clients, files, finance, and staff activities.',
      prompts: [
        'How do I manage clients?',
        'How do I manage office files?',
        'Explain finance management',
        'How do I manage staff activities?'
      ]
    },
    'office-ecommerce': {
      id: 'office-ecommerce',
      name: 'Store Assistant',
      welcome: 'I can help with orders, stock levels, customer reviews, and fulfillment statuses.',
      prompts: [
        'How do I manage orders?',
        'How do I check product stock?',
        'Which products are low in stock?',
        'How do I manage customer reviews?',
        'Explain order statuses'
      ]
    },
    'office-admin': {
      id: 'office-admin',
      name: 'Office Admin Assistant',
      welcome: 'I can help you manage office staff, responsibilities, and operational activity.',
      prompts: [
        'How do I manage office staff?',
        'How do I assign responsibilities?',
        'How do I monitor office activities?'
      ]
    },
    'office-config': {
      id: 'office-config',
      name: 'Configuration Assistant',
      welcome: 'I can guide provider-side module configuration, fields, workflows, navigation, and publishing.',
      prompts: [
        'How do I configure modules?',
        'How do I add custom fields?',
        'How do I configure workflows?',
        'How do I manage office navigation?',
        'How do I preview configuration changes?',
        'How do I publish a configuration?'
      ]
    }
  };

  window.QrewChatbotConfig = {
    get(id) {
      return chatbotConfigs[id] || chatbotConfigs.landing;
    },
    resolve(route) {
      if (!route) return null;
      if (route.workspace === 'landing') return chatbotConfigs.landing;
      if (route.workspace === 'tenant-landing') return chatbotConfigs['tenant-landing'];
      if (route.workspace === 'office' && route.params && route.params.officeId === 'off_ctg_port') {
        return chatbotConfigs['office-ecommerce'];
      }
      if (route.workspace === 'office') return chatbotConfigs.office;
      return chatbotConfigs[route.workspace] || null;
    }
  };
})();
