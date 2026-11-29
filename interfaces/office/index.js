/**
 * Interface: Office Workspace (SST.CTG.com / SST.MGL.com)
 */
(() => {
  const Qrew = window.Qrew;
  const ECOMMERCE_OFFICE_ID = 'off_ctg_port';
  const orderStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const reviews = Qrew.officeReviewData;
  const orders = [
    {
      id: 'ORD-1048',
      customer: 'Nadia Rahman',
      email: 'nadia.rahman@example.com',
      phone: '+880 1712-345678',
      date: '2026-11-25',
      items: [{ product: 'Sundarban Honey', quantity: 2 }],
      total: 1850,
      paymentStatus: 'Paid',
      paymentReference: 'TXN-7K42Q',
      status: 'Pending',
      address: 'House 18, Road 7, Dhanmondi, Dhaka 1205',
      shippingMethod: 'Standard courier',
      shippingReference: 'Awaiting dispatch'
    },
    {
      id: 'ORD-1047',
      customer: 'Imran Chowdhury',
      email: 'imran.c@example.com',
      phone: '+880 1811-234567',
      date: '2026-11-24',
      items: [{ product: 'Chittagong Tea', quantity: 3 }],
      total: 2400,
      paymentStatus: 'Cash on delivery',
      paymentReference: 'COD',
      status: 'Processing',
      address: 'Flat 4B, 22 Agrabad C/A, Chattogram 4100',
      shippingMethod: 'Express courier',
      shippingReference: 'QW-883104'
    },
    {
      id: 'ORD-1046',
      customer: 'Farzana Islam',
      email: 'farzana.islam@example.com',
      phone: '+880 1915-987654',
      date: '2026-11-23',
      items: [{ product: 'Jute Market Tote', quantity: 1 }, { product: 'Sundarban Honey', quantity: 1 }],
      total: 1550,
      paymentStatus: 'Paid',
      paymentReference: 'TXN-3P91M',
      status: 'Delivered',
      address: '12/B Khulna Road, Sonadanga, Khulna 9100',
      shippingMethod: 'Standard courier',
      shippingReference: 'QW-883021'
    },
    {
      id: 'ORD-1045',
      customer: 'Sabbir Ahmed',
      email: 'sabbir.a@example.com',
      phone: '+880 1610-456789',
      date: '2026-11-22',
      items: [{ product: 'Bamboo Desk Organizer', quantity: 2 }],
      total: 1900,
      paymentStatus: 'Payment due',
      paymentReference: 'INV-1045',
      status: 'Pending',
      address: 'House 9, Block C, Bashundhara R/A, Dhaka 1229',
      shippingMethod: 'Standard courier',
      shippingReference: 'Awaiting dispatch'
    },
    {
      id: 'ORD-1044',
      customer: 'Tania Sultana',
      email: 'tania.s@example.com',
      phone: '+880 1777-112233',
      date: '2026-11-21',
      items: [{ product: 'Chittagong Tea', quantity: 1 }, { product: 'Jute Market Tote', quantity: 1 }],
      total: 1450,
      paymentStatus: 'Paid',
      paymentReference: 'TXN-8D13R',
      status: 'Shipped',
      address: '3 Lake Drive, Sonadanga, Khulna 9100',
      shippingMethod: 'Express courier',
      shippingReference: 'QW-882794'
    }
  ];
  const products = [
    { name: 'Sundarban Honey', sku: 'QW-HNY-250', price: 850, stock: 4, minimum: 5, image: 'honey' },
    { name: 'Chittagong Tea', sku: 'QW-TEA-100', price: 800, stock: 28, minimum: 6, image: 'tea' },
    { name: 'Jute Market Tote', sku: 'QW-JUT-014', price: 700, stock: 3, minimum: 5, image: 'tote' },
    { name: 'Bamboo Desk Organizer', sku: 'QW-BAM-022', price: 950, stock: 12, minimum: 4, image: 'bamboo' }
  ];

  const isEcommerceOffice = (office) => office && office.id === ECOMMERCE_OFFICE_ID;
  const escapeHtml = (value) => QrewUI.escapeHtml(String(value));
  const formatMoney = (amount) => new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    maximumFractionDigits: 0
  }).format(amount);
  const formatDate = (date) => new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const statusClass = (status) => status.toLowerCase().replace(/\s+/g, '-');
  const statusBadge = (status) => `<span class="ec-status ec-status-${statusClass(status)}">${escapeHtml(status)}</span>`;
  const reviewsForOrder = (orderId) => reviews.filter((review) => review.orderId === orderId);
  const reviewsForProduct = (productName) => reviews.filter((review) => review.product === productName);
  const publishedReviews = () => reviews.filter((review) => review.status === 'Published');
  const reviewMetrics = (productName) => {
    const productReviews = publishedReviews().filter((review) => review.product === productName);
    return {
      count: productReviews.length,
      average: productReviews.length
        ? productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length
        : 0
    };
  };
  const ratingStars = (rating) => `
    <span class="ec-rating-stars" role="img" aria-label="${rating.toFixed(1)} out of 5 stars">
      ${Array.from({ length: 5 }, (_, index) => `<span class="${rating >= index + 1 ? 'is-filled' : rating > index ? 'is-half' : ''}" aria-hidden="true">★</span>`).join('')}
    </span>
  `;
  const productRatingMarkup = (product) => {
    const metrics = reviewMetrics(product.name);
    return `<div class="ec-product-rating">${metrics.count ? ratingStars(metrics.average) : '<span class="ec-no-rating">No published rating</span>'}<span>${metrics.count ? metrics.average.toFixed(1) : '—'} · ${metrics.count} published ${metrics.count === 1 ? 'review' : 'reviews'}</span></div>`;
  };
  const reviewCard = (review) => `
    <article class="ec-review-card">
      <div class="ec-review-header">
        <div class="ec-review-author">
          <strong>${escapeHtml(review.customer)}</strong>
          <div class="ec-review-rating">${ratingStars(review.rating)}<span>${review.rating}.0</span></div>
        </div>
        <div class="ec-review-meta">${statusBadge(review.status)}<time datetime="${escapeHtml(review.date)}">${formatDate(review.date)}</time></div>
      </div>
      <p>${escapeHtml(review.comment)}</p>
    </article>
  `;
  const syncFeedbackSummary = () => {
    const currentPublishedReviews = publishedReviews();
    const average = currentPublishedReviews.length
      ? currentPublishedReviews.reduce((sum, review) => sum + review.rating, 0) / currentPublishedReviews.length
      : 0;
    const averageEl = Qrew.dom.mainContent.querySelector('[data-feedback-average]');
    const starsEl = Qrew.dom.mainContent.querySelector('[data-feedback-stars]');
    const countEl = Qrew.dom.mainContent.querySelector('[data-feedback-count]');
    if (averageEl) averageEl.textContent = currentPublishedReviews.length ? average.toFixed(1) : '—';
    if (starsEl) starsEl.innerHTML = ratingStars(average);
    if (countEl) countEl.textContent = `${currentPublishedReviews.length} published ${currentPublishedReviews.length === 1 ? 'review' : 'reviews'}`;
  };
  const productImage = (kind) => {
    const art = {
      honey: '<rect x="34" y="18" width="32" height="10" rx="3" fill="#46634B"/><path d="M37 28h26l5 8v34a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V36z" fill="#D9A64C"/><rect x="36" y="43" width="28" height="17" rx="3" fill="#F5E9C9"/><path d="M43 49h14M43 54h14" stroke="#99723D" stroke-width="2" stroke-linecap="round"/>',
      tea: '<rect x="29" y="18" width="42" height="56" rx="4" fill="#526C50"/><path d="M36 26h28v39H36z" fill="#E8DFC5"/><path d="M50 33c-9 5-9 12 0 17 9-5 9-12 0-17z" fill="#70885A"/><path d="M50 36v12" stroke="#E8DFC5" stroke-width="1.5"/><path d="M41 57h18" stroke="#9B8760" stroke-width="2" stroke-linecap="round"/>',
      tote: '<path d="M30 37h40l-4 36H34z" fill="#C5A982"/><path d="M40 38v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#8E7552" stroke-width="4"/><path d="M42 49h16M42 56h16M42 63h10" stroke="#A08762" stroke-width="2" stroke-linecap="round"/>',
      bamboo: '<rect x="28" y="29" width="44" height="43" rx="5" fill="#B99560"/><path d="M33 35h34v13H33z" fill="#E2C58E"/><path d="M33 53h15v14H33zM52 53h15v14H52z" fill="#D0AE73"/><path d="M39 39h22" stroke="#9A7745" stroke-width="2" stroke-linecap="round"/>'
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#F1F3F0"/>${art[kind]}</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };

  const orderForId = (id) => orders.find((order) => order.id === id);
  const toggleReviewStatus = (id) => {
    const review = reviews.find((item) => item.id === id);
    if (!review) return;
    review.status = review.status === 'Published' ? 'Hidden' : 'Published';
    syncFeedbackSummary();
    showOrderDetails(review.orderId);
  };
  const changeOrderStatus = (id, status) => {
    const order = orderForId(id);
    if (!order || !orderStatuses.includes(status)) return;
    order.status = status;
    document.querySelectorAll('[data-order-status]').forEach((select) => {
      if (select.dataset.orderStatus === id) select.value = status;
    });
    const detailStatus = document.querySelector('[data-order-status-label]');
    if (detailStatus && detailStatus.dataset.orderStatusLabel === id) {
      detailStatus.className = `ec-status ec-status-${statusClass(status)}`;
      detailStatus.textContent = status;
    }
    QrewUI.showToast(`${id} status updated to ${status}.`, 'success');
  };

  const bindOrderActions = () => {
    const container = Qrew.dom.mainContent;
    container.querySelectorAll('[data-order-details]').forEach((button) => {
      button.addEventListener('click', () => showOrderDetails(button.dataset.orderDetails));
    });
    container.querySelectorAll('[data-order-status]').forEach((select) => {
      select.addEventListener('change', () => changeOrderStatus(select.dataset.orderStatus, select.value));
    });
  };

  const showOrderDetails = (id) => {
    const order = orderForId(id);
    if (!order) return;
    const orderReviews = reviewsForOrder(order.id);
    const items = order.items.map((item) => `
      <div class="ec-detail-item"><span>${escapeHtml(item.product)} <span class="ec-muted">× ${item.quantity}</span></span></div>
    `).join('');
    QrewUI.openModal({
      title: `Order ${escapeHtml(order.id)}`,
      size: 'lg',
      bodyHtml: `
        <div class="ec-detail-grid">
          <section class="ec-detail-section">
            <h4>Customer</h4>
            <strong>${escapeHtml(order.customer)}</strong>
            <span>${escapeHtml(order.email)}</span>
            <span>${escapeHtml(order.phone)}</span>
          </section>
          <section class="ec-detail-section">
            <h4>Delivery address</h4>
            <span>${escapeHtml(order.address)}</span>
          </section>
          <section class="ec-detail-section">
            <h4>Shipping</h4>
            <span>${escapeHtml(order.shippingMethod)}</span>
            <span>Reference: ${escapeHtml(order.shippingReference)}</span>
          </section>
          <section class="ec-detail-section">
            <h4>Payment</h4>
            <span>${statusBadge(order.paymentStatus)}</span>
            <span>Reference: ${escapeHtml(order.paymentReference)}</span>
          </section>
        </div>
        <section class="ec-detail-section ec-detail-items">
          <h4>Items</h4>
          ${items}
          <div class="ec-detail-total"><span>Total</span><strong>${formatMoney(order.total)}</strong></div>
        </section>
        <section class="ec-detail-section ec-review-section">
          <div class="ec-review-section-heading">
            <div><h3>Customer Reviews</h3><p>Feedback for items in this order</p></div>
          </div>
          ${orderReviews.length ? `<div class="ec-review-list">${orderReviews.map((review) => `
            <div class="ec-review-entry">
              ${reviewCard(review)}
              <div class="ec-review-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-review-toggle="${escapeHtml(review.id)}" aria-label="${review.status === 'Published' ? 'Hide' : 'Publish'} review by ${escapeHtml(review.customer)}">
                  ${review.status === 'Published' ? 'Hide review' : 'Publish review'}
                </button>
              </div>
            </div>
          `).join('')}</div>` : `
            <div class="ec-review-empty">
              <strong>No reviews yet</strong>
              <span>Customer feedback for this order will appear here.</span>
            </div>
          `}
        </section>
        <label class="ec-status-control ec-modal-status">
          <span>Order status</span>
          <select class="ec-status-select" data-order-status="${escapeHtml(order.id)}" aria-label="Update status for ${escapeHtml(order.id)}">
            ${orderStatuses.map((status) => `<option value="${status}" ${status === order.status ? 'selected' : ''}>${status}</option>`).join('')}
          </select>
          <span data-order-status-label="${escapeHtml(order.id)}" class="ec-status ec-status-${statusClass(order.status)}">${escapeHtml(order.status)}</span>
        </label>
      `,
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>',
      onOpen: (modalEl) => {
        const statusSelect = modalEl.querySelector('[data-order-status]');
        if (statusSelect) statusSelect.addEventListener('change', () => changeOrderStatus(order.id, statusSelect.value));
        modalEl.querySelectorAll('[data-review-toggle]').forEach((button) => {
          button.addEventListener('click', () => toggleReviewStatus(button.dataset.reviewToggle));
        });
      }
    });
  };

  const showProductDetails = (productName) => {
    const product = products.find((item) => item.name === productName);
    if (!product) return;
    const productReviews = reviewsForProduct(product.name);
    const metrics = reviewMetrics(product.name);
    QrewUI.openModal({
      title: `${escapeHtml(product.name)} details`,
      size: 'lg',
      bodyHtml: `
        <div class="ec-product-detail">
          <div class="ec-product-detail-header">
            <img class="ec-product-image" src="${productImage(product.image)}" alt="">
            <div>
              <h3>${escapeHtml(product.name)}</h3>
              <span class="ec-product-sku">SKU ${escapeHtml(product.sku)}</span>
              <div class="ec-product-meta"><strong>${formatMoney(product.price)}</strong><span>${product.stock} in stock</span></div>
              <div class="ec-product-detail-rating">
                ${metrics.count ? `${ratingStars(metrics.average)}<span>${metrics.average.toFixed(1)} · ${metrics.count} published ${metrics.count === 1 ? 'review' : 'reviews'}</span>` : '<span>No published reviews yet</span>'}
              </div>
            </div>
          </div>
          <section class="ec-product-reviews">
            <div class="ec-review-section-heading"><div><h3>Customer Reviews</h3><p>Published and hidden feedback for this product.</p></div></div>
            ${productReviews.length
              ? `<div class="ec-review-list">${productReviews.map(reviewCard).join('')}</div>`
              : '<div class="ec-review-empty"><strong>No reviews yet</strong><span>Customer feedback for this product will appear here.</span></div>'}
          </section>
        </div>
      `,
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>'
    });
  };

  const orderCard = (order) => `
    <article class="ec-order-card">
      <div class="ec-order-field ec-order-id"><span class="ec-field-label">Order</span><strong>${escapeHtml(order.id)}</strong></div>
      <div class="ec-order-field"><span class="ec-field-label">Customer</span><span>${escapeHtml(order.customer)}</span></div>
      <div class="ec-order-field"><span class="ec-field-label">Date</span><span>${formatDate(order.date)}</span></div>
      <div class="ec-order-field ec-order-products"><span class="ec-field-label">Product &amp; qty</span><span>${order.items.map((item) => `${escapeHtml(item.product)} × ${item.quantity}`).join('<br>')}</span></div>
      <div class="ec-order-field"><span class="ec-field-label">Total</span><strong>${formatMoney(order.total)}</strong></div>
      <div class="ec-order-field"><span class="ec-field-label">Payment</span>${statusBadge(order.paymentStatus)}</div>
      <div class="ec-order-field ec-order-status">
        <span class="ec-field-label">Status</span>
        <select class="ec-status-select" data-order-status="${escapeHtml(order.id)}" aria-label="Update status for ${escapeHtml(order.id)}">${orderStatuses.map((status) => `<option value="${status}" ${status === order.status ? 'selected' : ''}>${status}</option>`).join('')}</select>
      </div>
      <div class="ec-order-action"><button type="button" class="btn btn-secondary btn-sm" data-order-details="${escapeHtml(order.id)}">View details</button></div>
    </article>
  `;

  const renderDashboard = (office) => {
    const summary = [
      { label: 'Total orders', value: orders.length, key: 'total' },
      { label: 'Pending', value: orders.filter((order) => order.status === 'Pending').length, key: 'pending' },
      { label: 'Processing', value: orders.filter((order) => order.status === 'Processing').length, key: 'processing' },
      { label: 'Delivered', value: orders.filter((order) => order.status === 'Delivered').length, key: 'delivered' }
    ];
    const currentPublishedReviews = publishedReviews();
    const average = currentPublishedReviews.length
      ? currentPublishedReviews.reduce((sum, review) => sum + review.rating, 0) / currentPublishedReviews.length
      : 0;
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Dashboard</h1><p class="ec-page-description">${escapeHtml(office.name)} · E-commerce snapshot</p></div>
      </header>
      <section class="ec-summary-grid" aria-label="Order summary">
        ${summary.map((item) => `<article class="ec-summary-card"><span>${item.label}</span><strong data-summary="${item.key}">${item.value}</strong></article>`).join('')}
        <article class="ec-summary-card ec-feedback-summary">
          <span>Customer feedback</span>
          <div class="ec-feedback-rating"><strong data-feedback-average>${currentPublishedReviews.length ? average.toFixed(1) : '—'}</strong><span data-feedback-stars>${ratingStars(average)}</span></div>
          <small data-feedback-count>${currentPublishedReviews.length} published ${currentPublishedReviews.length === 1 ? 'review' : 'reviews'}</small>
        </article>
      </section>
      <section class="ec-panel">
        <div class="ec-panel-header"><div><h2>Recent orders</h2><p>Latest customer orders</p></div><a class="btn btn-secondary btn-sm" href="#office/orders?tenantId=${encodeURIComponent(office.tenantId)}&officeId=${encodeURIComponent(office.id)}">View all orders</a></div>
        <div class="ec-recent-list">
          ${orders.slice(0, 4).map((order) => `
            <div class="ec-recent-row">
              <div><strong>${escapeHtml(order.id)}</strong><span>${escapeHtml(order.customer)}</span></div>
              <span class="ec-recent-date">${formatDate(order.date)}</span>
              <span class="ec-recent-amount">${formatMoney(order.total)}</span>
              ${statusBadge(order.status)}
              <button type="button" class="btn btn-ghost btn-sm" data-order-details="${escapeHtml(order.id)}">View</button>
            </div>
          `).join('')}
        </div>
      </section>
    `;
    bindOrderActions();
  };

  const renderOrders = () => {
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Orders</h1><p class="ec-page-description">Review customer orders and update fulfillment status.</p></div>
      </header>
      <section class="ec-panel ec-orders-panel">
        <div class="ec-orders-heading"><span>Recent orders</span><span>${orders.length} orders</span></div>
        <div class="ec-order-list">${orders.map((order) => orderCard(order)).join('')}</div>
      </section>
    `;
    bindOrderActions();
  };

  const renderProducts = () => {
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Products &amp; Stock</h1><p class="ec-page-description">Product availability for this office.</p></div>
      </header>
      <section class="ec-product-grid" aria-label="Products and stock">
        ${products.map((product) => `
          <article class="ec-product-card">
            <img class="ec-product-image" src="${productImage(product.image)}" alt="${escapeHtml(product.name)}">
            <div class="ec-product-info">
              <div class="ec-product-title-row"><h2>${escapeHtml(product.name)}</h2>${product.stock <= product.minimum ? '<span class="ec-low-stock">Low stock</span>' : ''}</div>
              <p class="ec-product-sku">SKU ${escapeHtml(product.sku)}</p>
              ${productRatingMarkup(product)}
              <div class="ec-product-meta"><strong>${formatMoney(product.price)}</strong><span class="${product.stock <= product.minimum ? 'ec-stock-low' : 'ec-stock-ok'}">${product.stock} in stock</span></div>
              <button type="button" class="btn btn-secondary btn-sm ec-product-details-button" data-product-details="${escapeHtml(product.name)}">View product details</button>
            </div>
          </article>
        `).join('')}
      </section>
    `;
    Qrew.dom.mainContent.querySelectorAll('[data-product-details]').forEach((button) => {
      button.addEventListener('click', () => showProductDetails(button.dataset.productDetails));
    });
  };

  Qrew.registerInterface({
    id: 'office',
    brandHome: 'tenant',

    getDomainBadge: ({ office, view }) => {
      const subPath = (view && view !== 'dashboard' && view !== 'overview') ? `/${view}` : '';
      return {
        text: `${Qrew.getOfficeDomain(office)}${subPath}`,
        dotColor: 'var(--panel-accent)'
      };
    },

    getSidebarConfig: ({ state, view, tenant, office }) => {
      const initial = tenant ? tenant.name.charAt(0).toUpperCase() : 'S';
      const tenantId = tenant ? tenant.id : state.currentTenantId;
      const officeId = office ? office.id : state.currentOfficeId;
      const officesInTenant = tenant ? QrewStore.getOfficesByTenant(tenant.id) : [];

      return {
        logoText: initial,
        logoBg: 'var(--panel-accent, var(--color-info))',
        brandName: tenant ? tenant.name : 'SST',
        brandBadge: office ? office.name : 'Chittagong Port Office',
        brandTitle: `Go to ${tenant ? tenant.name : 'Tenant'} Landing Page (${Qrew.getTenantDomain(state.currentTenantId)})`,
        picker: {
          label: '',
          optionsHtml: officesInTenant.length > 0
            ? officesInTenant.map(o => `
                <option value="${o.id}" ${office && o.id === office.id ? 'selected' : ''}>${QrewUI.escapeHtml(o.name)}</option>
              `).join('')
            : '<option disabled selected>No offices created</option>',
          onChange: (e) => {
            Qrew.state.currentOfficeId = e.target.value;
            Qrew.navigateTo(`#office/overview?tenantId=${tenantId}&officeId=${Qrew.state.currentOfficeId}`);
          }
        },
        navHtml: `
          <div class="nav-section">
            <a class="nav-item ${view === 'dashboard' || view === 'overview' ? 'active' : ''}" href="#office/dashboard?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('overview')}</span>
              <span class="nav-label">Dashboard</span>
            </a>

            <div class="nav-divider"></div>

            <a class="nav-item ${view === 'clients' ? 'active' : ''}" href="#office/clients?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('users')}</span>
              <span class="nav-label">Clients</span>
            </a>
            <a class="nav-item ${view === 'files' ? 'active' : ''}" href="#office/files?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('file')}</span>
              <span class="nav-label">Files</span>
            </a>
            <a class="nav-item ${view === 'financials' ? 'active' : ''}" href="#office/financials?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('dollar')}</span>
              <span class="nav-label">Financials</span>
            </a>

            <div class="nav-divider"></div>

            <a class="nav-item ${view === 'staffs' || view === 'staff' ? 'active' : ''}" href="#office/staffs?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('users')}</span>
              <span class="nav-label">Staffs</span>
            </a>
            ${isEcommerceOffice(office) ? `
              <div class="nav-divider ec-nav-divider"></div>
              <div class="nav-section-title ec-nav-title">E-commerce</div>
              <a class="nav-item ${view === 'orders' ? 'active' : ''}" href="#office/orders?tenantId=${tenantId}&officeId=${officeId}">
                <span class="nav-icon">${QrewUI.getIcon('invoice')}</span>
                <span class="nav-label">Orders</span>
              </a>
              <a class="nav-item ${view === 'products' ? 'active' : ''}" href="#office/products?tenantId=${tenantId}&officeId=${officeId}">
                <span class="nav-icon">${QrewUI.getIcon('layers')}</span>
                <span class="nav-label">Products &amp; Stock</span>
              </a>
            ` : ''}
          </div>
        `,
        footerHtml: `
          <a class="footer-action-link" href="#office-admin/overview?tenantId=${tenantId}&officeId=${officeId}" onclick="Qrew.actions.confirmSwitchToOfficeAdmin(event, '${tenantId}', '${officeId}')" title="Office Admin Panel" data-tooltip="Office Admin">
            <span class="footer-action-icon">${QrewUI.getIcon('settings')}</span>
            <span class="footer-action-label">Office Admin Panel &rarr;</span>
          </a>
        `
      };
    },

    render: (view, context) => {
      const office = context && context.office;
      if (isEcommerceOffice(office)) {
        if (view === 'dashboard' || view === 'overview') return renderDashboard(office);
        if (view === 'orders') return renderOrders();
        if (view === 'products') return renderProducts();
      } else if (view === 'orders' || view === 'products') {
        Qrew.navigateTo(`#office/dashboard?tenantId=${encodeURIComponent(office ? office.tenantId : '')}&officeId=${encodeURIComponent(office ? office.id : '')}`);
        return;
      }

      switch (view) {
        case 'dashboard':
        case 'overview':
          return Qrew.renderBlankTitledPage('Dashboard');
        case 'clients':
          return Qrew.renderBlankTitledPage('Clients');
        case 'files':
          return Qrew.renderBlankTitledPage('Files');
        case 'financials':
          return Qrew.renderBlankTitledPage('Financials');
        case 'staffs':
        case 'staff':
          return Qrew.renderBlankTitledPage('Staffs');
        default:
          return Qrew.renderBlankTitledPage('Dashboard');
      }
    }
  });
})();
