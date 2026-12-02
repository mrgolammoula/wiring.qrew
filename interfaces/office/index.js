/**
 * Interface: Office Workspace (SST.CTG.com / SST.MGL.com)
 */
(() => {
  const Qrew = window.Qrew;
  const ECOMMERCE_OFFICE_ID = 'off_ctg_port';
  const ECOMMERCE_STORAGE_KEY = 'qrew_office_ecommerce_v1';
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
      total: 1500,
      paymentStatus: 'Paid',
      paymentReference: 'TXN-8D13R',
      status: 'Shipped',
      address: '3 Lake Drive, Sonadanga, Khulna 9100',
      shippingMethod: 'Express courier',
      shippingReference: 'QW-882794'
    },
    {
      id: 'ORD-1039',
      customer: 'Arif Hossain',
      email: 'arif.hossain@example.com',
      phone: '+880 1855-223344',
      date: '2026-11-18',
      items: [{ product: 'Bamboo Desk Organizer', quantity: 1 }],
      total: 950,
      paymentStatus: 'Paid',
      paymentReference: 'TXN-2A16C',
      status: 'Delivered',
      address: 'House 6, Road 2, Nasirabad, Chattogram 4000',
      shippingMethod: 'Standard courier',
      shippingReference: 'QW-882305'
    }
  ];
  const products = [
    { id: 'PRD-1001', name: 'Sundarban Honey', sku: 'QW-HNY-250', price: 850, stock: 4, committed: 0, unavailable: 0, incoming: 0, minimum: 5, image: 'honey', category: 'Food & Beverage', description: 'Raw honey collected from the Sundarbans, packed in a 250g jar.' },
    { id: 'PRD-1002', name: 'Chittagong Tea', sku: 'QW-TEA-100', price: 800, stock: 28, committed: 0, unavailable: 0, incoming: 0, minimum: 6, image: 'tea', category: 'Food & Beverage', description: 'Locally sourced black tea from the Chittagong Hill Tracts.' },
    { id: 'PRD-1003', name: 'Jute Market Tote', sku: 'QW-JUT-014', price: 700, stock: 3, committed: 0, unavailable: 0, incoming: 0, minimum: 5, image: 'tote', category: 'Home & Lifestyle', description: 'Reusable hand-woven jute tote for everyday shopping.' },
    { id: 'PRD-1004', name: 'Bamboo Desk Organizer', sku: 'QW-BAM-022', price: 950, stock: 12, committed: 0, unavailable: 0, incoming: 0, minimum: 4, image: 'bamboo', category: 'Home & Lifestyle', description: 'A compact bamboo organizer with divided storage for a tidy desk.' }
  ];
  const customers = [];
  orders.forEach((order) => {
    let customer = customers.find((item) => item.email.toLowerCase() === order.email.toLowerCase());
    if (!customer) {
      customer = {
        id: `CUS-${String(customers.length + 1).padStart(4, '0')}`,
        name: order.customer,
        email: order.email,
        phone: order.phone,
        address: order.address,
        archived: false
      };
      customers.push(customer);
    }
    order.customerId = customer.id;
    order.items.forEach((item) => {
      const product = products.find((entry) => entry.name === item.product);
      if (product) {
        item.productId = product.id;
        item.unitPrice = product.price;
      }
    });
  });
  reviews.forEach((review) => {
    const product = products.find((item) => item.name === review.product);
    const customer = customers.find((item) => item.name === review.customer);
    if (product) review.productId = product.id;
    if (customer) review.customerId = customer.id;
  });
  const stockHistory = [];
  products.forEach((product) => {
    const fulfilledItems = orders
      .filter((order) => order.status === 'Shipped' || order.status === 'Delivered')
      .flatMap((order) => order.items
        .filter((item) => item.productId === product.id)
        .map((item) => ({ order, item })))
      .sort((a, b) => a.order.date.localeCompare(b.order.date));
    let stock = product.stock + fulfilledItems.reduce((sum, entry) => sum + entry.item.quantity, 0);
    stockHistory.push({
      productId: product.id,
      previousStock: 0,
      change: stock,
      updatedStock: stock,
      date: '2026-11-17T09:00:00+06:00',
      type: 'Opening balance'
    });
    fulfilledItems.forEach(({ order, item }) => {
      const previousStock = stock;
      stock -= item.quantity;
      stockHistory.push({
        productId: product.id,
        previousStock,
        change: -item.quantity,
        updatedStock: stock,
        date: `${order.date}T12:00:00+06:00`,
        type: `Order ${order.id}`
      });
    });
  });

  const suppliers = [
    {
      id: 'SUP-1001',
      name: 'Sundarban Agro Foods',
      contactPerson: 'Abdul Karim',
      email: 'sales@sundarbanagro.example',
      phone: '+880 1711-100100',
      address: 'Khulna Industrial Zone, Khulna',
      website: 'https://sundarbanagro.example',
      notes: 'Primary honey and food-beverage supplier.',
      status: 'Active'
    },
    {
      id: 'SUP-1002',
      name: 'Sylhet Tea Growers',
      contactPerson: 'Sharmeen Akter',
      email: 'orders@sylhetteagrowers.example',
      phone: '+880 1811-200200',
      address: 'Airport Road, Sylhet',
      website: 'https://sylhetteagrowers.example',
      notes: 'Tea and seasonal product supplier.',
      status: 'Active'
    }
  ];

  const saveEcommerceState = () => {
    try {
      localStorage.setItem(ECOMMERCE_STORAGE_KEY, JSON.stringify({
        products,
        orders,
        customers,
        stockHistory,
        suppliers
      }));
    } catch (error) {
      console.error('Could not persist E-commerce state.', error);
      QrewUI.showToast('Changes could not be saved locally.', 'error');
    }
  };

  let hasSavedState = false;
  try {
    const saved = JSON.parse(localStorage.getItem(ECOMMERCE_STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.products) && Array.isArray(saved.stockHistory)) {
      hasSavedState = true;
      products.splice(0, products.length, ...saved.products);
      if (Array.isArray(saved.orders)) {
        orders.splice(0, orders.length, ...saved.orders);
      }
      if (Array.isArray(saved.customers)) {
        customers.splice(0, customers.length, ...saved.customers);
      }
      stockHistory.splice(0, stockHistory.length, ...saved.stockHistory);
      if (Array.isArray(saved.suppliers)) {
        suppliers.splice(0, suppliers.length, ...saved.suppliers);
      }
    }
  } catch (error) {
    console.warn('Could not restore E-commerce state.', error);
  }

  products.forEach((product) => {
    product.stock = Math.max(0, Number(product.stock) || 0);
    product.committed = Math.max(0, Number(product.committed) || 0);
    product.unavailable = Math.max(0, Number(product.unavailable) || 0);
    product.incoming = Math.max(0, Number(product.incoming) || 0);
  });

  if (!hasSavedState) {
    products.forEach((product) => { product.committed = 0; });
    orders.forEach((order) => {
      if (order.status === 'Pending' || order.status === 'Processing') {
        order.stockCommitted = true;
        order.stockDeducted = false;
        order.items.forEach((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          if (product) product.committed += item.quantity;
        });
      } else if (order.status === 'Shipped' || order.status === 'Delivered') {
        order.stockCommitted = false;
        order.stockDeducted = true;
      } else {
        order.stockCommitted = false;
        order.stockDeducted = false;
      }
    });
    saveEcommerceState();
  }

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
  const formatDateTime = (date) => new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
  const statusClass = (status) => status.toLowerCase().replace(/\s+/g, '-');
  const statusBadge = (status) => `<span class="ec-status ec-status-${statusClass(status)}">${escapeHtml(status)}</span>`;
  const reviewsForOrder = (orderId) => reviews.filter((review) => review.orderId === orderId);
  const reviewsForProduct = (product) => reviews.filter((review) => review.productId === product.id);
  const reviewMetrics = (product) => {
    const allReviews = reviewsForProduct(product);
    const productReviews = allReviews.filter((review) => review.status === 'Published');
    return {
      total: allReviews.length,
      count: productReviews.length,
      average: productReviews.length
        ? productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length
        : 0,
      distribution: [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: productReviews.filter((review) => review.rating === rating).length
      }))
    };
  };
  const ratingStars = (rating) => `
    <span class="ec-rating-stars" role="img" aria-label="${rating.toFixed(1)} out of 5 stars">
      ${Array.from({ length: 5 }, (_, index) => `<span class="${rating >= index + 1 ? 'is-filled' : rating > index ? 'is-half' : ''}" aria-hidden="true">★</span>`).join('')}
    </span>
  `;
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
  const activeProducts = () => products.filter((product) => !product.archived);
  const activeCustomers = () => customers.filter((customer) => !customer.archived);
  const productAvailable = (product) => Math.max(0, (Number(product.stock) || 0) - (Number(product.committed) || 0) - (Number(product.unavailable) || 0));
  const productStockStatus = (product) => productAvailable(product) <= 0
    ? 'Out of Stock'
    : productAvailable(product) <= product.minimum ? 'Low Stock' : 'In Stock';
  const stockStatusBadge = (product) => `<span class="ec-stock-status ec-stock-status-${statusClass(productStockStatus(product))}">${escapeHtml(productStockStatus(product))}</span>`;
  const stockHistoryForProduct = (productId) => stockHistory
    .filter((entry) => entry.productId === productId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const productUnitsSold = (productId) => orders
    .filter((order) => order.status === 'Shipped' || order.status === 'Delivered')
    .reduce((sum, order) => sum + order.items
      .filter((item) => item.productId === productId)
      .reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
  const productRevenue = (productId) => orders
    .filter((order) => order.status === 'Shipped' || order.status === 'Delivered')
    .reduce((sum, order) => sum + order.items
      .filter((item) => item.productId === productId)
      .reduce((itemSum, item) => itemSum + item.quantity * item.unitPrice, 0), 0);
  const nextId = (records, prefix) => {
    const next = records.reduce((max, record) => {
      if (!record.id || typeof record.id !== 'string') return max;
      const suffix = Number(record.id.replace(`${prefix}-`, ''));
      return Number.isFinite(suffix) ? Math.max(max, suffix) : max;
    }, 0) + 1;
    return `${prefix}-${String(next).padStart(4, '0')}`;
  };
  const recordStockChange = (product, previousStock, updatedStock, type, details = {}) => {
    stockHistory.push({
      id: nextId(stockHistory, 'MOV'),
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      transactionType: details.transactionType || (updatedStock >= previousStock ? 'Stock In' : 'Stock Out'),
      reason: details.reason || type,
      previousStock,
      change: updatedStock - previousStock,
      updatedStock,
      date: new Date().toISOString(),
      type,
      supplierId: details.supplierId || '',
      supplierName: details.supplierName || '',
      referenceNumber: details.referenceNumber || '',
      notes: details.notes || '',
      purchaseCost: details.purchaseCost,
      performedBy: (QrewStore.data && QrewStore.data.currentUser && QrewStore.data.currentUser.name) || 'Current User'
    });
    saveEcommerceState();
  };

  const orderForId = (id) => orders.find((order) => order.id === id);
  const toggleReviewStatus = (id) => {
    const review = reviews.find((item) => item.id === id);
    if (!review) return;
    review.status = review.status === 'Published' ? 'Hidden' : 'Published';
    showOrderDetails(review.orderId);
  };
  const recordOrderStockRelease = (order) => {
    order.items.forEach((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) return;
      recordStockChange(product, product.stock, product.stock, `Order ${order.id}`, {
        transactionType: 'Stock Reservation Release',
        reason: 'Customer order cancelled',
        referenceNumber: order.id,
        notes: `${item.quantity} reserved unit(s) released`
      });
    });
  };
  const changeOrderStatus = (id, status) => {
    const order = orderForId(id);
    if (!order || !orderStatuses.includes(status)) return;
    const previousStatus = order.status;
    if (previousStatus === status) return;
    const rejectStatusChange = (message) => {
      document.querySelectorAll('[data-order-status]').forEach((select) => {
        if (select.dataset.orderStatus === id) select.value = previousStatus;
      });
      QrewUI.showToast(message, 'error');
    };

    if (status === 'Pending' || status === 'Processing') {
      if (!order.stockCommitted && !order.stockDeducted) {
        for (const item of order.items) {
          const product = products.find((entry) => entry.id === item.productId);
          if (!product) {
            rejectStatusChange(`Product ${item.product || 'item'} could not be found.`);
            return;
          }
          if (productAvailable(product) < item.quantity) {
            rejectStatusChange(`Insufficient available stock for ${product.name}.`);
            return;
          }
        }
        order.items.forEach((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          if (product) product.committed = (Number(product.committed) || 0) + item.quantity;
        });
        order.stockCommitted = true;
      }
    } else if (status === 'Shipped' || status === 'Delivered') {
      if (!order.stockDeducted) {
        for (const item of order.items) {
          const product = products.find((entry) => entry.id === item.productId);
          if (!product) {
            rejectStatusChange(`Product ${item.product || 'item'} could not be found.`);
            return;
          }
          if (productAvailable(product) < item.quantity) {
            rejectStatusChange(`Insufficient available stock for ${product.name}.`);
            return;
          }
        }
        order.items.forEach((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          if (!product) return;
          if (order.stockCommitted) {
            product.committed = Math.max(0, (Number(product.committed) || 0) - item.quantity);
          }
          const previousStock = product.stock;
          product.stock = Math.max(0, product.stock - item.quantity);
          recordStockChange(product, previousStock, product.stock, `Order ${order.id}`, {
            transactionType: 'Order Fulfillment',
            reason: 'Customer order fulfilled',
            referenceNumber: order.id,
            notes: `${item.quantity} unit(s) deducted for order ${order.id}`
          });
        });
        order.stockCommitted = false;
        order.stockDeducted = true;
      }
    } else if (status === 'Cancelled') {
      if (order.stockCommitted) {
        order.items.forEach((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          if (product) {
            product.committed = Math.max(0, (Number(product.committed) || 0) - item.quantity);
          }
        });
        order.stockCommitted = false;
        recordOrderStockRelease(order);
      }
    }

    order.status = status;
    document.querySelectorAll('[data-order-status]').forEach((select) => {
      if (select.dataset.orderStatus === id) select.value = status;
    });
    const detailStatus = document.querySelector('[data-order-status-label]');
    if (detailStatus && detailStatus.dataset.orderStatusLabel === id) {
      detailStatus.className = `ec-status ec-status-${statusClass(status)}`;
      detailStatus.textContent = status;
    }
    saveEcommerceState();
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

  const stockHistoryTable = (entries) => entries.length ? `
    <div class="table-wrapper">
      <table class="data-table">
        <thead><tr><th>Transaction</th><th>Product</th><th>SKU</th><th>Type</th><th>Reason</th><th>Change</th><th>Date &amp; Time</th><th>Actions</th></tr></thead>
        <tbody>${entries.map((entry) => {
          const product = products.find((item) => item.id === entry.productId);
          return `<tr data-history-row data-product-id="${escapeHtml(entry.productId)}" data-history-type="${escapeHtml(entry.transactionType || entry.type || '')}" data-history-date="${escapeHtml(entry.date)}" data-history-search="${escapeHtml([entry.id, entry.productName, entry.sku, entry.supplierName, entry.referenceNumber, entry.reason].join(' ').toLowerCase())}">
            <td><strong>${escapeHtml(entry.id || 'Legacy')}</strong></td>
            <td>${escapeHtml(entry.productName || (product ? product.name : 'Archived product'))}</td>
            <td>${escapeHtml(entry.sku || (product ? product.sku : '—'))}</td>
            <td>${escapeHtml(entry.transactionType || entry.type || 'Adjustment')}</td>
            <td>${escapeHtml(entry.reason || entry.type || '—')}</td>
            <td class="${entry.change >= 0 ? 'ec-stock-ok' : 'ec-stock-low'}">${entry.change > 0 ? '+' : ''}${entry.change} <small class="ec-table-secondary">${entry.previousStock} → ${entry.updatedStock}</small></td>
            <td>${formatDateTime(entry.date)}</td>
            <td><button type="button" class="action-icon-btn" title="View transaction details" aria-label="View transaction ${escapeHtml(entry.id || 'details')}" data-stock-entry="${escapeHtml(entry.id || '')}" ${entry.id ? '' : 'disabled'}>${QrewUI.getIcon('eye')}</button></td>
          </tr>`;
        }).join('')}</tbody>
      </table>
    </div>
  ` : '<div class="ec-review-empty"><strong>No stock movements yet</strong><span>Stock updates will appear here.</span></div>';

  const productDetailsTab = (product, tab) => {
    const metrics = reviewMetrics(product);
    if (tab === 'reviews') {
      const productReviews = reviewsForProduct(product);
      const maxRatingCount = Math.max(...metrics.distribution.map((item) => item.count), 1);
      return `
        <div class="ec-detail-grid">
          <section class="ec-detail-section">
            <h4>Average rating</h4>
            <div class="ec-product-detail-rating">${metrics.count ? `${ratingStars(metrics.average)}<strong>${metrics.average.toFixed(1)} / 5</strong>` : '<span>No published ratings</span>'}</div>
            <span>${metrics.total} total ${metrics.total === 1 ? 'review' : 'reviews'}</span>
          </section>
          <section class="ec-detail-section">
            <h4>Rating distribution</h4>
            ${metrics.distribution.map((item) => `
              <div class="ec-rating-distribution-row">
                <span>${item.rating} ${item.rating === 1 ? 'star' : 'stars'}</span>
                <div class="ec-rating-distribution-track"><span style="width:${(item.count / maxRatingCount) * 100}%"></span></div>
                <span>${item.count}</span>
              </div>
            `).join('')}
          </section>
        </div>
        <section class="ec-product-reviews">
          <div class="ec-review-section-heading"><div><h3>Customer feedback</h3><p>Published and hidden reviews for this product.</p></div></div>
          ${productReviews.length
            ? `<div class="ec-review-list">${productReviews.map(reviewCard).join('')}</div>`
            : '<div class="ec-review-empty"><strong>No reviews yet</strong><span>Customer feedback for this product will appear here.</span></div>'}
        </section>
      `;
    }

    if (tab === 'analytics') {
      const productOrders = orders.filter((order) => order.items.some((item) => item.productId === product.id));
      const completedOrderItems = productOrders.flatMap((order) => order.items
        .filter((item) => item.productId === product.id)
        .map((item) => ({ order, item })))
        .filter(({ order }) => order.status === 'Shipped' || order.status === 'Delivered');
      return `
        <div class="ec-detail-grid">
          <section class="ec-detail-section"><h4>Total units sold</h4><strong>${productUnitsSold(product.id)}</strong></section>
          <section class="ec-detail-section"><h4>Current stock</h4><strong>${product.stock} · ${productStockStatus(product)}</strong></section>
          <section class="ec-detail-section"><h4>Sales performance</h4><strong>${formatMoney(productRevenue(product.id))}</strong><span>Revenue from shipped and delivered orders</span></section>
        </div>
        <section class="ec-product-reviews">
          <div class="ec-review-section-heading"><div><h3>Sales performance</h3><p>Completed order line items for this product.</p></div></div>
          ${completedOrderItems.length ? `
            <div class="table-wrapper"><table class="data-table">
              <thead><tr><th>Order</th><th>Date</th><th>Units</th><th>Revenue</th></tr></thead>
              <tbody>${completedOrderItems.map(({ order, item }) => `<tr><td>${escapeHtml(order.id)}</td><td>${formatDate(order.date)}</td><td>${item.quantity}</td><td>${formatMoney(item.unitPrice * item.quantity)}</td></tr>`).join('')}</tbody>
            </table></div>
          ` : '<div class="ec-review-empty"><strong>No completed sales yet</strong><span>Sales performance will appear after an order is shipped.</span></div>'}
        </section>
        <section class="ec-product-reviews">
          <div class="ec-review-section-heading"><div><h3>Stock movement history</h3></div></div>
          ${stockHistoryTable(stockHistoryForProduct(product.id))}
        </section>
      `;
    }

    return `
      <div class="ec-product-detail">
        <div class="ec-product-detail-header">
          <img class="ec-product-image" src="${productImage(product.image)}" alt="${escapeHtml(product.name)}">
          <div>
            <h3>${escapeHtml(product.name)}</h3>
            <span class="ec-product-sku">SKU ${escapeHtml(product.sku)}</span>
            <div class="ec-product-meta"><strong>${formatMoney(product.price)}</strong><span>${product.stock} in stock</span></div>
          </div>
        </div>
        <div class="ec-detail-grid">
          <section class="ec-detail-section"><h4>Description</h4><span>${escapeHtml(product.description)}</span></section>
          <section class="ec-detail-section"><h4>Category</h4><span>${escapeHtml(product.category)}</span></section>
          <section class="ec-detail-section"><h4>Available stock</h4><span>${product.stock} · ${productStockStatus(product)}</span></section>
          <section class="ec-detail-section"><h4>Product ID</h4><span>${escapeHtml(product.id)}</span></section>
        </div>
      </div>
    `;
  };

  const showProductDetails = (productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    QrewUI.openModal({
      title: `${escapeHtml(product.name)} details`,
      size: 'lg',
      bodyHtml: `
        <div class="ec-product-tabs" role="tablist" aria-label="Product details">
          <button type="button" class="ec-product-tab active" role="tab" aria-selected="true" data-product-tab="details">Details</button>
          <button type="button" class="ec-product-tab" role="tab" aria-selected="false" data-product-tab="reviews">Reviews</button>
          <button type="button" class="ec-product-tab" role="tab" aria-selected="false" data-product-tab="analytics">Analytics</button>
        </div>
        <div id="ec-product-tab-content" role="tabpanel">${productDetailsTab(product, 'details')}</div>
      `,
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>',
      onOpen: (modalEl) => {
        modalEl.querySelectorAll('[data-product-tab]').forEach((button) => {
          button.addEventListener('click', () => {
            const tab = button.dataset.productTab;
            modalEl.querySelectorAll('[data-product-tab]').forEach((tabButton) => {
              const isActive = tabButton === button;
              tabButton.classList.toggle('active', isActive);
              tabButton.setAttribute('aria-selected', String(isActive));
            });
            modalEl.querySelector('#ec-product-tab-content').innerHTML = productDetailsTab(product, tab);
          });
        });
      }
    });
  };

  const orderCard = (order) => `
    <article class="ec-order-card">
      <div class="ec-order-field ec-order-id"><span class="ec-field-label">Order</span><strong>${escapeHtml(order.id)}</strong></div>
      <div class="ec-order-field"><span class="ec-field-label">Customer</span><button type="button" class="ec-order-customer" data-order-details="${escapeHtml(order.id)}" aria-label="View details for order ${escapeHtml(order.id)}, customer ${escapeHtml(order.customer)}">${escapeHtml(order.customer)}</button></div>
      <div class="ec-order-field"><span class="ec-field-label">Date</span><span>${formatDate(order.date)}</span></div>
      <div class="ec-order-field ec-order-products"><span class="ec-field-label">Product &amp; qty</span><span>${order.items.map((item) => `${escapeHtml(item.product)} × ${item.quantity}`).join('<br>')}</span></div>
      <div class="ec-order-field"><span class="ec-field-label">Total</span><strong>${formatMoney(order.total)}</strong></div>
      <div class="ec-order-field"><span class="ec-field-label">Payment</span>${statusBadge(order.paymentStatus)}</div>
      <div class="ec-order-field ec-order-status">
        <span class="ec-field-label">Status</span>
        <select class="ec-status-select" data-order-status="${escapeHtml(order.id)}" aria-label="Update status for ${escapeHtml(order.id)}">${orderStatuses.map((status) => `<option value="${status}" ${status === order.status ? 'selected' : ''}>${status}</option>`).join('')}</select>
      </div>
    </article>
  `;

  const salesDateKey = (date) => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');
  const shiftSalesDate = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  const salesRangeData = (days) => {
    const today = new Date();
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const start = shiftSalesDate(end, 1 - days);
    const previousStart = shiftSalesDate(start, -days);
    const previousEnd = shiftSalesDate(start, -1);
    const completedOrders = orders.filter((order) => order.status === 'Shipped' || order.status === 'Delivered');
    const revenueBetween = (from, to) => completedOrders
      .filter((order) => order.date >= salesDateKey(from) && order.date <= salesDateKey(to))
      .reduce((total, order) => total + order.total, 0);
    const granularity = days === 7 ? 'daily' : days === 30 ? 'weekly' : 'monthly';
    const shortDate = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' });
    const monthDate = new Intl.DateTimeFormat('en-GB', { month: 'short', year: '2-digit' });
    const buckets = [];

    for (let cursor = start; cursor <= end;) {
      let bucketEnd = cursor;
      if (granularity === 'weekly') {
        bucketEnd = shiftSalesDate(cursor, 6);
      } else if (granularity === 'monthly') {
        bucketEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
      }
      if (bucketEnd > end) bucketEnd = end;

      const startKey = salesDateKey(cursor);
      const endKey = salesDateKey(bucketEnd);
      const value = revenueBetween(cursor, bucketEnd);
      const label = granularity === 'daily'
        ? shortDate.format(cursor)
        : granularity === 'weekly'
          ? `${shortDate.format(cursor)}–${shortDate.format(bucketEnd)}`
          : monthDate.format(cursor);
      const dateLabel = startKey === endKey
        ? formatDate(startKey)
        : `${formatDate(startKey)} – ${formatDate(endKey)}`;
      buckets.push({ label, value, tooltip: `${dateLabel}: ${formatMoney(value)}` });
      cursor = shiftSalesDate(bucketEnd, 1);
    }

    return {
      granularity,
      startKey: salesDateKey(start),
      endKey: salesDateKey(end),
      total: revenueBetween(start, end),
      previousTotal: revenueBetween(previousStart, previousEnd),
      buckets
    };
  };
  const salesChartMarkup = (data) => {
    const width = 760;
    const height = 250;
    const left = 66;
    const right = 12;
    const top = 12;
    const bottom = 38;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    const maxValue = Math.max(...data.buckets.map((bucket) => bucket.value), 0);
    const rawStep = Math.max(maxValue, 1000) / 4;
    const magnitude = 10 ** Math.floor(Math.log10(rawStep));
    const step = Math.ceil(rawStep / magnitude) * magnitude;
    const axisMax = step * 4;
    const formatAxisValue = (value) => `BDT ${new Intl.NumberFormat('en', {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(value)}`;
    const gridlines = Array.from({ length: 5 }, (_, index) => {
      const value = axisMax * (4 - index) / 4;
      const y = top + plotHeight * index / 4;
      return `
        <line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" class="ec-sales-gridline"/>
        <text x="${left - 10}" y="${y + 4}" text-anchor="end" class="ec-sales-y-label">${formatAxisValue(value)}</text>
      `;
    }).join('');
    const slotWidth = plotWidth / data.buckets.length;
    const columns = data.buckets.map((bucket, index) => {
      const barWidth = Math.min(42, slotWidth * 0.56);
      const barHeight = plotHeight * bucket.value / axisMax;
      const x = left + index * slotWidth + (slotWidth - barWidth) / 2;
      const y = top + plotHeight - barHeight;
      const hitX = left + index * slotWidth;
      return `
        <g class="ec-sales-column">
          <title>${escapeHtml(bucket.tooltip)}</title>
          <rect class="ec-sales-bar" x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="6"/>
          <rect class="ec-sales-hit-area" x="${hitX}" y="${top}" width="${slotWidth}" height="${plotHeight}"/>
          <text x="${left + (index + 0.5) * slotWidth}" y="${height - 10}" text-anchor="middle" class="ec-sales-x-label">${escapeHtml(bucket.label)}</text>
        </g>
      `;
    }).join('');
    return `
      <div class="ec-sales-chart-wrap">
        <svg class="ec-sales-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${data.granularity} sales revenue from ${formatDate(data.startKey)} to ${formatDate(data.endKey)}">
          ${gridlines}
          ${columns}
        </svg>
      </div>
    `;
  };

  const renderDashboard = (office, rangeDays = 30) => {
    const listedProducts = activeProducts();
    const listedCustomers = activeCustomers();
    const lowStock = listedProducts.filter((product) => product.stock <= product.minimum);
    const recentOrders = orders.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const salesData = salesRangeData(rangeDays);
    const salesChange = salesData.previousTotal > 0
      ? ((salesData.total - salesData.previousTotal) / salesData.previousTotal) * 100
      : null;
    const salesTrend = salesChange === null
      ? '<span class="ec-sales-trend is-neutral">No previous-period sales</span>'
      : `<span class="ec-sales-trend ${salesChange > 0 ? 'is-up' : salesChange < 0 ? 'is-down' : 'is-neutral'}" aria-label="Revenue ${salesChange > 0 ? 'increased' : salesChange < 0 ? 'decreased' : 'was unchanged'} by ${Math.abs(salesChange).toFixed(1)}% compared to the previous period"><span aria-hidden="true">${salesChange > 0 ? '↑' : salesChange < 0 ? '↓' : '→'}</span>${Math.abs(salesChange).toFixed(1)}% vs previous</span>`;
    const updates = stockHistory.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Dashboard</h1><p class="ec-page-description">${escapeHtml(office.name)} · E-commerce snapshot</p></div>
      </header>
      <section class="ec-summary-grid" aria-label="E-commerce summary">
        <article class="ec-summary-card"><span>Total products</span><strong>${listedProducts.length}</strong></article>
        <article class="ec-summary-card"><span>Total stock</span><strong>${listedProducts.reduce((sum, product) => sum + product.stock, 0)}</strong></article>
        <article class="ec-summary-card"><span>Total customers</span><strong>${listedCustomers.length}</strong></article>
        <article class="ec-summary-card"><span>Total orders</span><strong>${orders.length}</strong></article>
      </section>
      <div class="ec-dashboard-grid">
        <section class="ec-panel">
          <div class="ec-panel-header ec-sales-header">
            <div><h2>Sales overview</h2><p>Demo revenue from shipped and delivered orders · ${salesData.granularity}</p></div>
            <div class="ec-sales-controls">
              <div class="ec-sales-summary">
                <span>Total revenue</span>
                <strong>${formatMoney(salesData.total)}</strong>
                ${salesTrend}
              </div>
              <label class="ec-sales-period">
                <select class="form-select" data-sales-range aria-label="Sales date range">
                  <option value="7" ${rangeDays === 7 ? 'selected' : ''}>Last 7 Days</option>
                  <option value="30" ${rangeDays === 30 ? 'selected' : ''}>Last 30 Days</option>
                  <option value="90" ${rangeDays === 90 ? 'selected' : ''}>Last 90 Days</option>
                </select>
              </label>
            </div>
          </div>
          ${salesChartMarkup(salesData)}
        </section>
        <section class="ec-panel">
          <div class="ec-panel-header"><div><h2>Recent Orders</h2><p>Latest customer orders</p></div><a class="btn btn-secondary btn-sm" href="#office/orders?tenantId=${encodeURIComponent(office.tenantId)}&officeId=${encodeURIComponent(office.id)}">View All</a></div>
          <div class="ec-recent-list">
            ${recentOrders.map((order) => `
              <button type="button" class="ec-recent-row" data-order-details="${escapeHtml(order.id)}" aria-label="View details for order ${escapeHtml(order.id)}, ${escapeHtml(order.customer)}, placed ${formatDate(order.date)}, ${formatMoney(order.total)}, ${escapeHtml(order.status)}">
                <span class="ec-recent-field ec-recent-id"><span class="ec-recent-field-label">Order ID</span><strong>${escapeHtml(order.id)}</strong></span>
                <span class="ec-recent-field ec-recent-customer"><span class="ec-recent-field-label">Customer</span><span>${escapeHtml(order.customer)}</span></span>
                <time class="ec-recent-field ec-recent-date" datetime="${escapeHtml(order.date)}"><span class="ec-recent-field-label">Order date</span><span>${formatDate(order.date)}</span></time>
                <span class="ec-recent-field ec-recent-amount"><span class="ec-recent-field-label">Amount</span><strong>${formatMoney(order.total)}</strong></span>
                ${statusBadge(order.status)}
                <span class="ec-recent-action" aria-hidden="true">${QrewUI.getIcon('chevronRight')}</span>
              </button>
            `).join('')}
          </div>
        </section>
        <section class="ec-panel">
          <div class="ec-panel-header"><div><h2>Low stock products</h2><p>At or below minimum stock level</p></div><a class="btn btn-secondary btn-sm" href="#office/inventory?tenantId=${encodeURIComponent(office.tenantId)}&officeId=${encodeURIComponent(office.id)}">Inventory</a></div>
          <div class="ec-update-list">
            ${lowStock.length ? lowStock.map((product) => `
              <div class="ec-update-row">
                <div><strong>${escapeHtml(product.name)}</strong><span>Minimum ${product.minimum}</span></div>
                <span class="${product.stock <= 0 ? 'ec-stock-out' : 'ec-stock-low'}">${product.stock} in stock</span>
              </div>
            `).join('') : '<div class="ec-review-empty"><strong>Stock levels are healthy</strong><span>No products are currently low.</span></div>'}
          </div>
        </section>
        <section class="ec-panel ec-dashboard-updates">
          <div class="ec-panel-header"><div><h2>Recent updates</h2><p>Latest inventory movements</p></div><a class="btn btn-secondary btn-sm" href="#office/inventory?tenantId=${encodeURIComponent(office.tenantId)}&officeId=${encodeURIComponent(office.id)}">View history</a></div>
          <div class="ec-update-list">
            ${updates.map((entry) => {
              const product = products.find((item) => item.id === entry.productId);
              return `<div class="ec-update-row">
                <div><strong>${escapeHtml(product ? product.name : 'Archived product')}</strong><span>${escapeHtml(entry.type)} · ${formatDateTime(entry.date)}</span></div>
                <span class="${entry.change >= 0 ? 'ec-stock-ok' : 'ec-stock-low'}">${entry.change > 0 ? '+' : ''}${entry.change}</span>
              </div>`;
            }).join('')}
          </div>
        </section>
      </div>
    `;
    bindOrderActions();
    Qrew.dom.mainContent.querySelector('[data-sales-range]').addEventListener('change', (event) => {
      const days = Number(event.currentTarget.value);
      if ([7, 30, 90].includes(days)) renderDashboard(office, days);
    });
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

  const customerOrders = (customerId) => orders.filter((order) => order.customerId === customerId);
  const showCustomerDetails = (customerId) => {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    const relatedOrders = customerOrders(customer.id);
    QrewUI.openModal({
      title: `${escapeHtml(customer.name)} details`,
      bodyHtml: `
        <div class="ec-detail-grid">
          <section class="ec-detail-section"><h4>Email</h4><span>${escapeHtml(customer.email)}</span></section>
          <section class="ec-detail-section"><h4>Phone</h4><span>${escapeHtml(customer.phone)}</span></section>
          <section class="ec-detail-section"><h4>Address</h4><span>${escapeHtml(customer.address)}</span></section>
          <section class="ec-detail-section"><h4>Customer ID</h4><span>${escapeHtml(customer.id)}</span></section>
        </div>
        <section class="ec-product-reviews ec-detail-items">
          <div class="ec-review-section-heading"><div><h3>Order history</h3><p>${relatedOrders.length} ${relatedOrders.length === 1 ? 'order' : 'orders'} associated with this customer.</p></div></div>
          ${relatedOrders.length ? `<div class="ec-review-list">${relatedOrders.map((order) => `
            <div class="ec-review-card ec-customer-order">
              <strong>${escapeHtml(order.id)}</strong><span>${formatDate(order.date)}</span>
              <span>${formatMoney(order.total)}</span>${statusBadge(order.status)}
            </div>
          `).join('')}</div>` : '<div class="ec-review-empty"><strong>No orders yet</strong><span>Future orders will appear here.</span></div>'}
        </section>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>
        <button type="button" class="btn btn-primary" id="ec-edit-customer-details">Edit customer</button>
      `,
      onOpen: (modalEl) => {
        modalEl.querySelector('#ec-edit-customer-details').addEventListener('click', () => {
          QrewUI.closeModal();
          openCustomerForm(customer.id);
        });
      }
    });
  };

  const openCustomerForm = (customerId) => {
    const customer = customers.find((item) => item.id === customerId);
    const isEditing = Boolean(customer);
    QrewUI.openModal({
      title: isEditing ? 'Edit customer' : 'Add customer',
      bodyHtml: `
        <form id="ec-customer-form" class="ec-form-grid">
          <div class="form-group"><label class="form-label" for="ec-customer-name">Customer name</label><input class="form-input" id="ec-customer-name" name="name" required value="${escapeHtml(customer ? customer.name : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-customer-email">Email</label><input class="form-input" id="ec-customer-email" name="email" type="email" required value="${escapeHtml(customer ? customer.email : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-customer-phone">Phone</label><input class="form-input" id="ec-customer-phone" name="phone" type="tel" required value="${escapeHtml(customer ? customer.phone : '')}"></div>
          <div class="form-group ec-form-full"><label class="form-label" for="ec-customer-address">Address</label><textarea class="form-textarea" id="ec-customer-address" name="address" required rows="3">${escapeHtml(customer ? customer.address : '')}</textarea></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button type="submit" form="ec-customer-form" class="btn btn-primary">${isEditing ? 'Save customer' : 'Add customer'}</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#ec-customer-form');
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          if (!form.reportValidity()) return;
          const formData = new FormData(form);
          const email = String(formData.get('email')).trim();
          const duplicate = activeCustomers().some((item) =>
            item.id !== customerId && item.email.toLowerCase() === email.toLowerCase());
          if (duplicate) {
            QrewUI.showToast('A customer with this email already exists.', 'warning');
            return;
          }
          const values = {
            name: String(formData.get('name')).trim(),
            email,
            phone: String(formData.get('phone')).trim(),
            address: String(formData.get('address')).trim()
          };
          if (!values.name || !values.phone || !values.address) {
            QrewUI.showToast('Complete all required customer fields.', 'warning');
            return;
          }
          if (customer) Object.assign(customer, values, { archived: false });
          else customers.push({ id: nextId(customers, 'CUS'), ...values, archived: false });
          saveEcommerceState();
          QrewUI.closeModal();
          QrewUI.showToast(isEditing ? 'Customer updated.' : 'Customer added.', 'success');
          Qrew.handleRouteChange();
        });
      }
    });
  };

  const deleteCustomer = (customerId) => {
    const customer = customers.find((item) => item.id === customerId);
    if (!customer) return;
    QrewUI.confirmDialog({
      title: 'Delete customer',
      message: `Remove ${escapeHtml(customer.name)} from the customer directory? Existing order history will be preserved.`,
      confirmText: 'Delete customer',
      confirmClass: 'btn-danger',
      showDoNotAskAgain: false,
      onConfirm: () => {
        customer.archived = true;
        saveEcommerceState();
        QrewUI.showToast('Customer removed. Order history was preserved.', 'success');
        Qrew.handleRouteChange();
      }
    });
  };

  const applyTableSearch = (input, rowsSelector) => {
    const query = input.value.trim().toLowerCase();
    const rows = [...Qrew.dom.mainContent.querySelectorAll(rowsSelector)];
    rows.forEach((row) => {
      row.hidden = !row.dataset.search.includes(query);
    });
    const emptyRow = Qrew.dom.mainContent.querySelector('[data-filter-empty]');
    if (emptyRow) emptyRow.hidden = !query || !rows.length || rows.some((row) => !row.hidden);
  };

  const renderCustomers = () => {
    const listedCustomers = activeCustomers();
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Customers</h1><p class="ec-page-description">Manage customer contacts and view order history.</p></div>
        <div class="page-actions"><button type="button" class="btn btn-primary" data-customer-add>${QrewUI.getIcon('plus')} Add customer</button></div>
      </header>
      <div class="ec-table-toolbar">
        <label class="form-group"><span class="form-label">Search customers</span><input class="form-input" type="search" data-customer-search placeholder="Name, email, phone or address"></label>
        <span class="ec-muted">${listedCustomers.length} customers</span>
      </div>
      <div class="table-wrapper">
        <table class="data-table" aria-label="Customers">
          <thead><tr><th>SL</th><th>Customer name</th><th>Email</th><th>Address</th><th>Phone</th><th>Actions</th></tr></thead>
          <tbody>
            ${listedCustomers.length ? listedCustomers.map((customer, index) => `
              <tr data-customer-row data-search="${escapeHtml([customer.name, customer.email, customer.phone, customer.address].join(' ').toLowerCase())}">
                <td>${index + 1}</td>
                <td><strong>${escapeHtml(customer.name)}</strong></td>
                <td>${escapeHtml(customer.email)}</td>
                <td>${escapeHtml(customer.address)}</td>
                <td>${escapeHtml(customer.phone)}</td>
                <td><div class="table-actions">
                  <button type="button" class="action-icon-btn" title="View customer details" aria-label="View details for ${escapeHtml(customer.name)}" data-customer-view="${escapeHtml(customer.id)}">${QrewUI.getIcon('eye')}</button>
                  <button type="button" class="action-icon-btn" title="Edit customer" aria-label="Edit ${escapeHtml(customer.name)}" data-customer-edit="${escapeHtml(customer.id)}">${QrewUI.getIcon('edit')}</button>
                  <button type="button" class="action-icon-btn danger" title="Delete customer" aria-label="Delete ${escapeHtml(customer.name)}" data-customer-delete="${escapeHtml(customer.id)}">${QrewUI.getIcon('trash')}</button>
                </div></td>
              </tr>
            `).join('') : `<tr><td colspan="6">${QrewUI.emptyState({ title: 'No customers yet', description: 'Add a customer to get started.' })}</td></tr>`}
            <tr data-filter-empty hidden><td colspan="6"><span class="ec-muted">No customers match your search.</span></td></tr>
          </tbody>
        </table>
      </div>
    `;
    const container = Qrew.dom.mainContent;
    container.querySelector('[data-customer-add]').addEventListener('click', () => openCustomerForm());
    container.querySelector('[data-customer-search]').addEventListener('input', (event) => applyTableSearch(event.currentTarget, '[data-customer-row]'));
    container.querySelectorAll('[data-customer-view]').forEach((button) => button.addEventListener('click', () => showCustomerDetails(button.dataset.customerView)));
    container.querySelectorAll('[data-customer-edit]').forEach((button) => button.addEventListener('click', () => openCustomerForm(button.dataset.customerEdit)));
    container.querySelectorAll('[data-customer-delete]').forEach((button) => button.addEventListener('click', () => deleteCustomer(button.dataset.customerDelete)));
  };

  const openProductForm = (productId) => {
    const product = products.find((item) => item.id === productId);
    const isEditing = Boolean(product);
    QrewUI.openModal({
      title: isEditing ? 'Edit product' : 'Add product',
      bodyHtml: `
        <form id="ec-product-form" class="ec-form-grid">
          <div class="form-group"><label class="form-label" for="ec-product-name">Product name</label><input class="form-input" id="ec-product-name" name="name" required value="${escapeHtml(product ? product.name : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-product-sku">SKU</label><input class="form-input" id="ec-product-sku" name="sku" required value="${escapeHtml(product ? product.sku : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-product-price">Price (BDT)</label><input class="form-input" id="ec-product-price" name="price" type="number" min="0" step="1" required value="${product ? product.price : ''}"></div>
          <div class="form-group"><label class="form-label" for="ec-product-category">Category</label><select class="form-select" id="ec-product-category" name="category" required>
            ${['Food & Beverage', 'Home & Lifestyle', 'Office Supplies', 'Other'].map((category) => `<option value="${escapeHtml(category)}" ${product && product.category === category ? 'selected' : ''}>${escapeHtml(category)}</option>`).join('')}
          </select></div>
          <div class="form-group"><label class="form-label" for="ec-product-image">Product image</label><select class="form-select" id="ec-product-image" name="image">
            ${[['honey', 'Honey'], ['tea', 'Tea'], ['tote', 'Jute tote'], ['bamboo', 'Bamboo organizer']].map(([value, label]) => `<option value="${value}" ${product && product.image === value ? 'selected' : ''}>${label}</option>`).join('')}
          </select></div>
          ${!isEditing ? '<div class="form-group"><label class="form-label" for="ec-product-initial-stock">Initial stock</label><input class="form-input" id="ec-product-initial-stock" name="stock" type="number" min="0" step="1" value="0" required></div>' : ''}
          <div class="form-group ec-form-full"><label class="form-label" for="ec-product-description">Description</label><textarea class="form-textarea" id="ec-product-description" name="description" rows="3" required>${escapeHtml(product ? product.description : '')}</textarea></div>
          <div class="form-group"><label class="form-label" for="ec-product-minimum">Low stock threshold</label><input class="form-input" id="ec-product-minimum" name="minimum" type="number" min="0" step="1" required value="${product ? product.minimum : 5}"></div>
          ${isEditing ? '<p class="ec-form-hint ec-form-full">Manage available stock from Inventory.</p>' : ''}
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button type="submit" form="ec-product-form" class="btn btn-primary">${isEditing ? 'Save product' : 'Add product'}</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#ec-product-form');
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          if (!form.reportValidity()) return;
          const values = Object.fromEntries(new FormData(form).entries());
          const sku = String(values.sku).trim();
          const duplicateSku = products.some((item) =>
            item.id !== productId && item.sku.toLowerCase() === sku.toLowerCase());
          if (duplicateSku) {
            QrewUI.showToast('A product with this SKU already exists.', 'warning');
            return;
          }
          const details = {
            name: String(values.name).trim(),
            sku,
            price: Number(values.price),
            category: String(values.category),
            image: String(values.image),
            description: String(values.description).trim(),
            minimum: Number(values.minimum)
          };
          if (!details.name || !sku || !details.description) {
            QrewUI.showToast('Complete all required product fields.', 'warning');
            return;
          }
          if (product) {
            Object.assign(product, details, { archived: false });
          } else {
            const initialStock = Number(values.stock);
            const addedProduct = { id: nextId(products, 'PRD'), ...details, stock: initialStock, committed: 0, unavailable: 0, incoming: 0, archived: false };
            products.push(addedProduct);
            if (initialStock > 0) recordStockChange(addedProduct, 0, initialStock, 'Initial stock');
          }
          saveEcommerceState();
          QrewUI.closeModal();
          QrewUI.showToast(isEditing ? 'Product updated.' : 'Product added.', 'success');
          Qrew.handleRouteChange();
        });
      }
    });
  };

  const deleteProduct = (productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    QrewUI.confirmDialog({
      title: 'Delete product',
      message: `Remove ${escapeHtml(product.name)} from Products and Inventory? Existing orders and stock history will be preserved.`,
      confirmText: 'Delete product',
      confirmClass: 'btn-danger',
      showDoNotAskAgain: false,
      onConfirm: () => {
        product.archived = true;
        saveEcommerceState();
        QrewUI.showToast('Product removed. Order and stock history was preserved.', 'success');
        Qrew.handleRouteChange();
      }
    });
  };

  const renderProducts = () => {
    const listedProducts = activeProducts();
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Products</h1><p class="ec-page-description">Manage product details and review performance.</p></div>
        <div class="page-actions"><button type="button" class="btn btn-primary" data-product-add>${QrewUI.getIcon('plus')} Add product</button></div>
      </header>
      <div class="ec-table-toolbar">
        <label class="form-group"><span class="form-label">Search products</span><input class="form-input" type="search" data-product-search placeholder="Name, SKU or category"></label>
        <span class="ec-muted">${listedProducts.length} products</span>
      </div>
      <div class="table-wrapper">
        <table class="data-table" aria-label="Products">
          <thead><tr><th>SL</th><th>Product name</th><th>Price</th><th>Reviews / average rating</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            ${listedProducts.length ? listedProducts.map((product, index) => {
              const metrics = reviewMetrics(product);
              return `<tr data-product-row data-search="${escapeHtml([product.name, product.sku, product.category].join(' ').toLowerCase())}">
                <td>${index + 1}</td>
                <td><button type="button" class="ec-product-name-button" title="View product details" aria-label="View details for ${escapeHtml(product.name)}" data-product-view="${escapeHtml(product.id)}">${escapeHtml(product.name)}</button><small class="ec-table-secondary">${escapeHtml(product.sku)}</small></td>
                <td>${formatMoney(product.price)}</td>
                <td>${metrics.total ? `<div class="ec-table-rating">${metrics.count ? `${ratingStars(metrics.average)}<span>${metrics.average.toFixed(1)}</span>` : '<span class="ec-muted">No published rating</span>'}<span>${metrics.total} ${metrics.total === 1 ? 'review' : 'reviews'}</span></div>` : '<span class="ec-muted">No reviews</span>'}</td>
                <td><strong>${product.stock}</strong><small class="ec-table-secondary">${stockStatusBadge(product)}</small></td>
                <td><div class="table-actions">
                  <button type="button" class="action-icon-btn" title="Edit product" aria-label="Edit product" data-product-edit="${escapeHtml(product.id)}">${QrewUI.getIcon('edit', 16)}</button>
                  <button type="button" class="action-icon-btn danger" title="Delete product" aria-label="Delete product" data-product-delete="${escapeHtml(product.id)}">${QrewUI.getIcon('trash', 16)}</button>
                </div></td>
              </tr>`;
            }).join('') : `<tr><td colspan="6">${QrewUI.emptyState({ title: 'No products yet', description: 'Add a product to get started.' })}</td></tr>`}
            <tr data-filter-empty hidden><td colspan="6"><span class="ec-muted">No products match your search.</span></td></tr>
          </tbody>
        </table>
      </div>
    `;
    const container = Qrew.dom.mainContent;
    container.querySelector('[data-product-add]').addEventListener('click', () => openProductForm());
    container.querySelector('[data-product-search]').addEventListener('input', (event) => applyTableSearch(event.currentTarget, '[data-product-row]'));
    container.querySelectorAll('[data-product-view]').forEach((button) => button.addEventListener('click', () => showProductDetails(button.dataset.productView)));
    container.querySelectorAll('[data-product-edit]').forEach((button) => button.addEventListener('click', () => openProductForm(button.dataset.productEdit)));
    container.querySelectorAll('[data-product-delete]').forEach((button) => button.addEventListener('click', () => deleteProduct(button.dataset.productDelete)));
  };

  const openStockForm = (productId, action) => {
    const selectedProduct = products.find((item) => item.id === productId);
    if (!selectedProduct) return;
    const isAdd = action !== 'reduce';
    const actionLabel = isAdd ? 'Add stock' : 'Reduce stock';
    const activeSuppliers = suppliers.filter((supplier) => supplier.status !== 'Inactive');
    const addReasons = ['New Purchase', 'Customer Return (Restock)', 'Opening Stock', 'Stock Correction', 'Transfer In', 'Other'];
    const reduceReasons = ['Damaged', 'Lost', 'Expired', 'Internal Use', 'Manual Correction', 'Supplier Return', 'Other'];
    const reasonOptions = (isAdd ? addReasons : reduceReasons).map((reason) =>
      `<option value="${escapeHtml(reason)}">${escapeHtml(reason)}</option>`).join('');
    const supplierOptions = activeSuppliers.map((supplier) =>
      `<option value="${escapeHtml(supplier.id)}">${escapeHtml(supplier.name)}</option>`).join('');
    QrewUI.openModal({
      title: `${actionLabel} · ${escapeHtml(selectedProduct.name)}`,
      size: 'lg',
      bodyHtml: `
        <form id="ec-stock-form" class="ec-form-grid">
          <div class="ec-stock-current ec-form-full"><span>Current on-hand</span><strong data-stock-current>${selectedProduct.stock}</strong></div>
          <div class="form-group ec-form-full">
            <label class="form-label" for="ec-stock-product">Product *</label>
            <select class="form-select" id="ec-stock-product" name="productId" required>
              ${activeProducts().map((product) => `<option value="${escapeHtml(product.id)}" ${product.id === selectedProduct.id ? 'selected' : ''}>${escapeHtml(product.name)} · ${escapeHtml(product.sku)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ec-stock-quantity">${isAdd ? 'Quantity to add' : 'Quantity to reduce'} *</label>
            <input class="form-input" id="ec-stock-quantity" name="quantity" type="number" min="1" step="1" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="ec-stock-reason">Reason *</label>
            <select class="form-select" id="ec-stock-reason" name="reason" required><option value="">Select a reason</option>${reasonOptions}</select>
          </div>
          ${isAdd ? `
            <div class="form-group"><label class="form-label" for="ec-stock-supplier">Supplier <span class="ec-muted">(required for New Purchase)</span></label>
              <select class="form-select" id="ec-stock-supplier" name="supplierId"><option value="">No supplier</option>${supplierOptions}</select>
            </div>
            <div class="form-group"><label class="form-label" for="ec-stock-cost">Purchase cost per unit (BDT)</label><input class="form-input" id="ec-stock-cost" name="purchaseCost" type="number" min="0" step="0.01"></div>
          ` : ''}
          <div class="form-group"><label class="form-label" for="ec-stock-reference">Reference number</label><input class="form-input" id="ec-stock-reference" name="referenceNumber" maxlength="80" placeholder="PO or correction reference"></div>
          <div class="form-group ec-form-full"><label class="form-label" for="ec-stock-notes">Notes</label><textarea class="form-textarea" id="ec-stock-notes" name="notes" rows="3" maxlength="500"></textarea></div>
          <p class="ec-form-hint ec-form-full" data-stock-preview>Expected remaining stock will appear after a quantity is entered.</p>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button type="submit" form="ec-stock-form" class="btn btn-primary">${actionLabel}</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#ec-stock-form');
        const productSelect = modalEl.querySelector('#ec-stock-product');
        const quantityInput = modalEl.querySelector('#ec-stock-quantity');
        const preview = modalEl.querySelector('[data-stock-preview]');
        const current = modalEl.querySelector('[data-stock-current]');
        const updatePreview = () => {
          const product = products.find((item) => item.id === productSelect.value);
          if (!product) return;
          current.textContent = `${product.stock} on-hand · ${productAvailable(product)} available`;
          const quantity = Number(quantityInput.value);
          if (!Number.isInteger(quantity) || quantity <= 0) {
            preview.textContent = 'Expected remaining stock will appear after a quantity is entered.';
            return;
          }
          const remaining = isAdd ? product.stock + quantity : product.stock - quantity;
          preview.textContent = isAdd
            ? `Expected on-hand after receipt: ${remaining}`
            : `Expected on-hand after reduction: ${remaining} · Available: ${Math.max(0, remaining - product.committed - product.unavailable)}`;
        };
        productSelect.addEventListener('change', updatePreview);
        quantityInput.addEventListener('input', updatePreview);
        updatePreview();
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          if (!form.reportValidity()) return;
          if (form.dataset.submitting === 'true') return;
          const values = Object.fromEntries(new FormData(form).entries());
          const product = products.find((item) => item.id === values.productId);
          const quantity = Number(values.quantity);
          const reason = String(values.reason).trim();
          if (!product || !reason || !Number.isInteger(quantity) || quantity <= 0) {
            QrewUI.showToast('Select a product and enter a positive whole-number quantity.', 'warning');
            return;
          }
          if (isAdd && reason === 'New Purchase' && !values.supplierId) {
            QrewUI.showToast('Select a supplier for a New Purchase.', 'warning');
            return;
          }
          if (!isAdd) {
            if (quantity > productAvailable(product)) {
              QrewUI.showToast(`Cannot reduce more than the ${productAvailable(product)} available units.`, 'error');
              return;
            }
            const performReduce = () => {
              if (form.dataset.submitting === 'true') return;
              form.dataset.submitting = 'true';
              const previousStock = product.stock;
              product.stock = Math.max(0, previousStock - quantity);
              if (reason === 'Damaged' || reason === 'Expired') {
                product.unavailable = (Number(product.unavailable) || 0) + quantity;
              }
              recordStockChange(product, previousStock, product.stock, reason, {
                transactionType: 'Stock Out',
                reason,
                referenceNumber: values.referenceNumber,
                notes: values.notes
              });
              QrewUI.closeModal();
              QrewUI.showToast(`${quantity} unit(s) reduced from ${product.name}.`, 'success');
              Qrew.handleRouteChange();
            };
            QrewUI.confirmDialog({
              title: 'Confirm stock reduction',
              message: `Reduce ${quantity} unit(s) of ${escapeHtml(product.name)}? Current stock: ${product.stock}; remaining stock: ${product.stock - quantity}.`,
              confirmText: 'Reduce stock',
              confirmClass: 'btn-danger',
              showDoNotAskAgain: false,
              onConfirm: performReduce
            });
            return;
          }
          form.dataset.submitting = 'true';
          const previousStock = product.stock;
          product.stock = previousStock + quantity;
          const supplier = suppliers.find((item) => item.id === values.supplierId);
          recordStockChange(product, previousStock, product.stock, reason, {
            transactionType: 'Stock In',
            reason,
            supplierId: supplier ? supplier.id : '',
            supplierName: supplier ? supplier.name : '',
            referenceNumber: values.referenceNumber,
            notes: values.notes,
            purchaseCost: values.purchaseCost ? Number(values.purchaseCost) : undefined
          });
          QrewUI.closeModal();
          QrewUI.showToast(`${quantity} unit(s) added to ${product.name}.`, 'success');
          Qrew.handleRouteChange();
        });
      }
    });
  };

  const showStockTransaction = (transactionId) => {
    const entry = stockHistory.find((item) => item.id === transactionId);
    if (!entry) return;
    QrewUI.openModal({
      title: `Stock transaction ${escapeHtml(entry.id)}`,
      size: 'lg',
      bodyHtml: `
        <div class="ec-detail-grid">
          <section class="ec-detail-section"><h4>Product</h4><strong>${escapeHtml(entry.productName || 'Archived product')}</strong><span>${escapeHtml(entry.sku || '—')}</span></section>
          <section class="ec-detail-section"><h4>Transaction type</h4><strong>${escapeHtml(entry.transactionType || entry.type)}</strong><span>${escapeHtml(entry.reason || '—')}</span></section>
          <section class="ec-detail-section"><h4>Quantity</h4><strong>${entry.previousStock} → ${entry.updatedStock}</strong><span>Changed by ${entry.change > 0 ? '+' : ''}${entry.change}</span></section>
          <section class="ec-detail-section"><h4>Supplier</h4><strong>${escapeHtml(entry.supplierName || '—')}</strong><span>Reference: ${escapeHtml(entry.referenceNumber || '—')}</span></section>
          <section class="ec-detail-section"><h4>Performed by</h4><strong>${escapeHtml(entry.performedBy || 'Current User')}</strong><span>${formatDateTime(entry.date)}</span></section>
          ${entry.purchaseCost !== undefined ? `<section class="ec-detail-section"><h4>Purchase cost</h4><strong>${formatMoney(entry.purchaseCost)}</strong><span>Per unit</span></section>` : ''}
        </div>
        <section class="ec-detail-section ec-detail-items"><h4>Notes</h4><span>${escapeHtml(entry.notes || 'No notes')}</span></section>
      `,
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>'
    });
  };

  const openSupplierForm = (supplierId) => {
    const supplier = suppliers.find((item) => item.id === supplierId);
    const isEditing = Boolean(supplier);
    QrewUI.openModal({
      title: isEditing ? 'Edit supplier' : 'Add supplier',
      size: 'lg',
      bodyHtml: `
        <form id="ec-supplier-form" class="ec-form-grid">
          <div class="form-group"><label class="form-label" for="ec-supplier-name">Supplier name *</label><input class="form-input" id="ec-supplier-name" name="name" required maxlength="120" value="${escapeHtml(supplier ? supplier.name : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-supplier-contact">Contact person</label><input class="form-input" id="ec-supplier-contact" name="contactPerson" maxlength="120" value="${escapeHtml(supplier ? supplier.contactPerson : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-supplier-email">Email</label><input class="form-input" id="ec-supplier-email" name="email" type="email" maxlength="180" value="${escapeHtml(supplier ? supplier.email : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-supplier-phone">Phone</label><input class="form-input" id="ec-supplier-phone" name="phone" type="tel" maxlength="40" value="${escapeHtml(supplier ? supplier.phone : '')}"></div>
          <div class="form-group ec-form-full"><label class="form-label" for="ec-supplier-address">Address</label><textarea class="form-textarea" id="ec-supplier-address" name="address" rows="3" maxlength="300">${escapeHtml(supplier ? supplier.address : '')}</textarea></div>
          <div class="form-group"><label class="form-label" for="ec-supplier-website">Company website</label><input class="form-input" id="ec-supplier-website" name="website" type="url" maxlength="300" value="${escapeHtml(supplier ? supplier.website : '')}"></div>
          <div class="form-group"><label class="form-label" for="ec-supplier-status">Status</label><select class="form-select" id="ec-supplier-status" name="status"><option ${!supplier || supplier.status === 'Active' ? 'selected' : ''}>Active</option><option ${supplier && supplier.status === 'Inactive' ? 'selected' : ''}>Inactive</option></select></div>
          <div class="form-group ec-form-full"><label class="form-label" for="ec-supplier-notes">Notes</label><textarea class="form-textarea" id="ec-supplier-notes" name="notes" rows="3" maxlength="500">${escapeHtml(supplier ? supplier.notes : '')}</textarea></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Cancel</button>
        <button type="submit" form="ec-supplier-form" class="btn btn-primary">${isEditing ? 'Save supplier' : 'Add supplier'}</button>
      `,
      onOpen: (modalEl) => {
        const form = modalEl.querySelector('#ec-supplier-form');
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          if (!form.reportValidity() || form.dataset.submitting === 'true') return;
          const values = Object.fromEntries(new FormData(form).entries());
          const name = String(values.name).trim();
          const email = String(values.email).trim().toLowerCase();
          const phone = String(values.phone).trim();
          if (!name) {
            QrewUI.showToast('Supplier name is required.', 'warning');
            return;
          }
          if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            QrewUI.showToast('Enter a valid supplier email address.', 'warning');
            return;
          }
          if (phone && !/^[+]?[\d\s().-]{7,40}$/.test(phone)) {
            QrewUI.showToast('Enter a valid supplier phone number.', 'warning');
            return;
          }
          const duplicate = suppliers.some((item) =>
            item.id !== supplierId
            && (!item.archived)
            && (
              item.name.toLowerCase() === name.toLowerCase()
              || (email && item.email && item.email.toLowerCase() === email)
            ));
          if (duplicate) {
            QrewUI.showToast('A supplier with this name or email already exists.', 'warning');
            return;
          }
          form.dataset.submitting = 'true';
          const details = {
            name,
            contactPerson: String(values.contactPerson).trim(),
            email,
            phone,
            address: String(values.address).trim(),
            website: String(values.website).trim(),
            status: String(values.status),
            notes: String(values.notes).trim()
          };
          if (supplier) Object.assign(supplier, details);
          else suppliers.push({ id: nextId(suppliers, 'SUP'), ...details, archived: false });
          saveEcommerceState();
          QrewUI.closeModal();
          QrewUI.showToast(isEditing ? 'Supplier updated.' : 'Supplier added.', 'success');
          Qrew.handleRouteChange();
        });
      }
    });
  };

  const supplierReceipts = (supplierId) => stockHistory
    .filter((entry) => entry.supplierId === supplierId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const showSupplierDetails = (supplierId) => {
    const supplier = suppliers.find((item) => item.id === supplierId);
    if (!supplier) return;
    const receipts = supplierReceipts(supplierId);
    const suppliedProductIds = [...new Set(receipts.map((entry) => entry.productId).filter(Boolean))];
    const suppliedProducts = suppliedProductIds.map((id) => products.find((product) => product.id === id)).filter(Boolean);
    const totalPurchases = receipts.reduce((sum, entry) => sum + ((entry.purchaseCost || 0) * Math.max(0, entry.change)), 0);
    QrewUI.openModal({
      title: `${escapeHtml(supplier.name)} supplier details`,
      size: 'lg',
      bodyHtml: `
        <div class="ec-detail-grid">
          <section class="ec-detail-section"><h4>Supplier information</h4><strong>${escapeHtml(supplier.name)}</strong><span>${statusBadge(supplier.status)}</span><span>${escapeHtml(supplier.address || 'No address')}</span></section>
          <section class="ec-detail-section"><h4>Contact information</h4><strong>${escapeHtml(supplier.contactPerson || 'No contact person')}</strong><span>${escapeHtml(supplier.email || 'No email')}</span><span>${escapeHtml(supplier.phone || 'No phone')}</span></section>
          <section class="ec-detail-section"><h4>Purchase summary</h4><strong>${formatMoney(totalPurchases)}</strong><span>${receipts.length} stock receipt${receipts.length === 1 ? '' : 's'}</span></section>
          <section class="ec-detail-section"><h4>Supplied products</h4><strong>${suppliedProducts.length}</strong><span>${suppliedProducts.map((product) => escapeHtml(product.name)).join(', ') || 'No received stock yet'}</span></section>
        </div>
        <section class="ec-detail-section ec-detail-items"><h4>Notes</h4><span>${escapeHtml(supplier.notes || 'No notes')}</span></section>
        <section class="ec-detail-section ec-detail-items"><h4>Recent stock receipts</h4>
          ${receipts.length ? `<div class="table-wrapper"><table class="data-table"><thead><tr><th>Reference</th><th>Product</th><th>Quantity</th><th>Date</th></tr></thead><tbody>${receipts.slice(0, 10).map((entry) => `<tr><td>${escapeHtml(entry.referenceNumber || entry.id)}</td><td>${escapeHtml(entry.productName || 'Archived product')}</td><td>${entry.change}</td><td>${formatDateTime(entry.date)}</td></tr>`).join('')}</tbody></table></div>` : '<span>No stock receipts recorded yet.</span>'}
        </section>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>
        <button type="button" class="btn btn-primary" id="ec-edit-supplier-details">Edit supplier</button>
      `,
      onOpen: (modalEl) => {
        modalEl.querySelector('#ec-edit-supplier-details').addEventListener('click', () => {
          QrewUI.closeModal();
          openSupplierForm(supplier.id);
        });
      }
    });
  };

  const changeSupplierStatus = (supplierId) => {
    const supplier = suppliers.find((item) => item.id === supplierId);
    if (!supplier) return;
    supplier.status = supplier.status === 'Active' ? 'Inactive' : 'Active';
    saveEcommerceState();
    QrewUI.showToast(`${supplier.name} ${supplier.status === 'Active' ? 'activated' : 'deactivated'}.`, 'success');
    Qrew.handleRouteChange();
  };

  const deleteSupplier = (supplierId) => {
    const supplier = suppliers.find((item) => item.id === supplierId);
    if (!supplier) return;
    if (stockHistory.some((entry) => entry.supplierId === supplierId)) {
      QrewUI.confirmDialog({
        title: 'Supplier has purchase history',
        message: `${escapeHtml(supplier.name)} cannot be deleted because stock receipts depend on it. Deactivate the supplier instead.`,
        confirmText: 'Deactivate supplier',
        confirmClass: 'btn-secondary',
        showDoNotAskAgain: false,
        onConfirm: () => {
          supplier.status = 'Inactive';
          saveEcommerceState();
          Qrew.handleRouteChange();
        }
      });
      return;
    }
    QrewUI.confirmDialog({
      title: 'Delete supplier',
      message: `Permanently remove ${escapeHtml(supplier.name)}?`,
      confirmText: 'Delete supplier',
      confirmClass: 'btn-danger',
      showDoNotAskAgain: false,
      onConfirm: () => {
        supplier.archived = true;
        saveEcommerceState();
        QrewUI.showToast('Supplier deleted.', 'success');
        Qrew.handleRouteChange();
      }
    });
  };

  const renderSuppliers = () => {
    const listedSuppliers = suppliers.filter((supplier) => !supplier.archived);
    const activeSuppliers = listedSuppliers.filter((supplier) => supplier.status === 'Active');
    const inactiveSuppliers = listedSuppliers.filter((supplier) => supplier.status !== 'Active');
    const suppliedProductIds = new Set(stockHistory.filter((entry) => entry.supplierId).map((entry) => entry.productId));
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Suppliers</h1><p class="ec-page-description">Manage suppliers and stock receipt relationships.</p></div>
        <div class="page-actions"><button type="button" class="btn btn-primary" data-supplier-add>${QrewUI.getIcon('plus')} Add supplier</button></div>
      </header>
      <section class="ec-summary-grid" aria-label="Supplier overview">
        <article class="ec-summary-card"><span>Total suppliers</span><strong>${listedSuppliers.length}</strong></article>
        <article class="ec-summary-card"><span>Active suppliers</span><strong>${activeSuppliers.length}</strong></article>
        <article class="ec-summary-card"><span>Inactive suppliers</span><strong>${inactiveSuppliers.length}</strong></article>
        <article class="ec-summary-card"><span>Products supplied</span><strong>${suppliedProductIds.size}</strong></article>
      </section>
      <div class="ec-table-toolbar">
        <label class="form-group"><span class="form-label">Search suppliers</span><input class="form-input" type="search" data-supplier-search placeholder="Name, contact, email or phone"></label>
        <label class="form-group"><span class="form-label">Status</span><select class="form-select" data-supplier-status><option value="">All statuses</option><option>Active</option><option>Inactive</option></select></label>
      </div>
      <div class="table-wrapper">
        <table class="data-table" aria-label="Suppliers">
          <thead><tr><th>Supplier name</th><th>Contact person</th><th>Email</th><th>Phone</th><th>Address</th><th>Products supplied</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${listedSuppliers.length ? listedSuppliers.map((supplier) => {
              const productCount = new Set(stockHistory.filter((entry) => entry.supplierId === supplier.id).map((entry) => entry.productId)).size;
              return `<tr data-supplier-row data-status="${escapeHtml(supplier.status)}" data-search="${escapeHtml([supplier.name, supplier.contactPerson, supplier.email, supplier.phone, supplier.address].join(' ').toLowerCase())}">
                <td><strong>${escapeHtml(supplier.name)}</strong></td><td>${escapeHtml(supplier.contactPerson || '—')}</td><td>${escapeHtml(supplier.email || '—')}</td><td>${escapeHtml(supplier.phone || '—')}</td><td>${escapeHtml(supplier.address || '—')}</td><td>${productCount}</td><td>${statusBadge(supplier.status)}</td>
                <td><div class="table-actions">
                  <button type="button" class="action-icon-btn" title="View supplier" aria-label="View ${escapeHtml(supplier.name)}" data-supplier-view="${escapeHtml(supplier.id)}">${QrewUI.getIcon('eye')}</button>
                  <button type="button" class="action-icon-btn" title="Edit supplier" aria-label="Edit ${escapeHtml(supplier.name)}" data-supplier-edit="${escapeHtml(supplier.id)}">${QrewUI.getIcon('edit')}</button>
                  <button type="button" class="action-icon-btn" title="${supplier.status === 'Active' ? 'Deactivate' : 'Activate'} supplier" aria-label="${supplier.status === 'Active' ? 'Deactivate' : 'Activate'} ${escapeHtml(supplier.name)}" data-supplier-status-action="${escapeHtml(supplier.id)}">${QrewUI.getIcon(supplier.status === 'Active' ? 'minus' : 'plus')}</button>
                  <button type="button" class="action-icon-btn danger" title="Delete supplier" aria-label="Delete ${escapeHtml(supplier.name)}" data-supplier-delete="${escapeHtml(supplier.id)}">${QrewUI.getIcon('trash')}</button>
                </div></td>
              </tr>`;
            }).join('') : `<tr><td colspan="8">${QrewUI.emptyState({ title: 'No suppliers yet', description: 'Add a supplier to start linking stock receipts.' })}</td></tr>`}
            <tr data-supplier-filter-empty hidden><td colspan="8"><span class="ec-muted">No suppliers match these filters.</span></td></tr>
          </tbody>
        </table>
      </div>
    `;
    const container = Qrew.dom.mainContent;
    const applyFilters = () => {
      const query = container.querySelector('[data-supplier-search]').value.trim().toLowerCase();
      const status = container.querySelector('[data-supplier-status]').value;
      const rows = [...container.querySelectorAll('[data-supplier-row]')];
      rows.forEach((row) => { row.hidden = !row.dataset.search.includes(query) || (status && row.dataset.status !== status); });
      const emptyRow = container.querySelector('[data-supplier-filter-empty]');
      emptyRow.hidden = !rows.length || rows.some((row) => !row.hidden);
    };
    container.querySelector('[data-supplier-add]').addEventListener('click', () => openSupplierForm());
    container.querySelector('[data-supplier-search]').addEventListener('input', applyFilters);
    container.querySelector('[data-supplier-status]').addEventListener('change', applyFilters);
    container.querySelectorAll('[data-supplier-view]').forEach((button) => button.addEventListener('click', () => showSupplierDetails(button.dataset.supplierView)));
    container.querySelectorAll('[data-supplier-edit]').forEach((button) => button.addEventListener('click', () => openSupplierForm(button.dataset.supplierEdit)));
    container.querySelectorAll('[data-supplier-status-action]').forEach((button) => button.addEventListener('click', () => changeSupplierStatus(button.dataset.supplierStatusAction)));
    container.querySelectorAll('[data-supplier-delete]').forEach((button) => button.addEventListener('click', () => deleteSupplier(button.dataset.supplierDelete)));
  };

  const showStockHistory = (productId) => {
    const entries = stockHistoryForProduct(productId);
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    QrewUI.openModal({
      title: `${escapeHtml(product.name)} stock history`,
      size: 'lg',
      bodyHtml: stockHistoryTable(entries),
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="QrewUI.closeModal()">Close</button>',
      onOpen: (modalEl) => {
        modalEl.querySelectorAll('[data-stock-entry]').forEach((button) => {
          if (button.dataset.stockEntry) button.addEventListener('click', () => showStockTransaction(button.dataset.stockEntry));
        });
      }
    });
  };

  const renderInventory = () => {
    const listedProducts = activeProducts();
    const totalStock = listedProducts.reduce((sum, product) => sum + product.stock, 0);
    const lowStock = listedProducts.filter((product) => productAvailable(product) > 0 && productAvailable(product) <= product.minimum).length;
    const outOfStock = listedProducts.filter((product) => productAvailable(product) <= 0).length;
    const categories = [...new Set(listedProducts.map((product) => product.category).filter(Boolean))].sort();
    Qrew.dom.mainContent.innerHTML = `
      <header class="page-header ec-page-header">
        <div class="page-title-group"><h1 class="page-title">Inventory</h1><p class="ec-page-description">Track stock levels and record every movement.</p></div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" data-inventory-add="${escapeHtml(listedProducts[0]?.id || '')}" ${listedProducts.length ? '' : 'disabled'}>${QrewUI.getIcon('plus')} Add stock</button>
        </div>
      </header>
      <section class="ec-summary-grid" aria-label="Inventory overview">
        <article class="ec-summary-card"><span>Total products</span><strong>${listedProducts.length}</strong></article>
        <article class="ec-summary-card"><span>Total on-hand stock</span><strong>${totalStock}</strong></article>
        <article class="ec-summary-card"><span>Low stock items</span><strong>${lowStock}</strong></article>
        <article class="ec-summary-card"><span>Out of stock items</span><strong>${outOfStock}</strong></article>
      </section>
      <div class="ec-product-tabs" role="tablist">
        <button type="button" class="ec-product-tab active" role="tab" data-inventory-tab="stock">Stock</button>
        <button type="button" class="ec-product-tab" role="tab" data-inventory-tab="history">Stock history</button>
      </div>
      <section data-inventory-panel="stock">
        <div class="ec-table-toolbar ec-inventory-toolbar">
          <label class="form-group"><span class="form-label">Search inventory</span><input class="form-input" type="search" data-inventory-search placeholder="Product name or SKU"></label>
          <label class="form-group"><span class="form-label">Stock status</span><select class="form-select" data-inventory-status><option value="">All statuses</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option></select></label>
          <label class="form-group"><span class="form-label">Category</span><select class="form-select" data-inventory-category><option value="">All categories</option>${categories.map((category) => `<option>${escapeHtml(category)}</option>`).join('')}</select></label>
          <label class="form-group"><span class="form-label">Sort</span><select class="form-select" data-inventory-sort><option value="name">Product name</option><option value="stock-desc">On-hand: high to low</option><option value="available-desc">Available: high to low</option><option value="status">Stock status</option></select></label>
        </div>
        <div class="table-wrapper">
          <table class="data-table" aria-label="Inventory">
          <thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>On hand</th><th>Committed</th><th>Available</th><th>Unavailable</th><th>Incoming</th><th>Stock status</th><th>Actions</th></tr></thead>
          <tbody>
            ${listedProducts.length ? listedProducts.map((product) => {
              const lastMovement = stockHistoryForProduct(product.id)[0];
              return `<tr data-inventory-row data-status="${escapeHtml(productStockStatus(product))}" data-category="${escapeHtml(product.category)}" data-search="${escapeHtml(`${product.name} ${product.sku} ${product.category}`.toLowerCase())}" data-name="${escapeHtml(product.name)}" data-stock="${product.stock}" data-available="${productAvailable(product)}">
                <td><strong>${escapeHtml(product.name)}</strong>${lastMovement ? `<small class="ec-table-secondary">${formatDateTime(lastMovement.date)}</small>` : ''}</td>
                <td>${escapeHtml(product.sku)}</td>
                <td>${escapeHtml(product.category)}</td>
                <td><strong>${product.stock}</strong></td>
                <td>${product.committed || 0}</td>
                <td>${productAvailable(product)}</td>
                <td>${product.unavailable || 0}</td>
                <td>${product.incoming || 0}</td>
                <td>${stockStatusBadge(product)}</td>
                <td><div class="table-actions ec-inventory-actions">
                  <button type="button" class="action-icon-btn" title="Add stock" aria-label="Add stock for ${escapeHtml(product.name)}" data-stock-action="add" data-product-id="${escapeHtml(product.id)}">${QrewUI.getIcon('plus')}</button>
                  <button type="button" class="action-icon-btn" title="Reduce stock" aria-label="Reduce stock for ${escapeHtml(product.name)}" data-stock-action="reduce" data-product-id="${escapeHtml(product.id)}" ${productAvailable(product) <= 0 ? 'disabled' : ''}>${QrewUI.getIcon('minus')}</button>
                  <button type="button" class="action-icon-btn" title="View stock history" aria-label="View stock history for ${escapeHtml(product.name)}" data-stock-history="${escapeHtml(product.id)}">${QrewUI.getIcon('audit')}</button>
                </div></td>
              </tr>`;
            }).join('') : `<tr><td colspan="10">${QrewUI.emptyState({ title: 'No inventory items', description: 'Add products to manage stock.' })}</td></tr>`}
            <tr data-filter-empty hidden><td colspan="10"><span class="ec-muted">No inventory items match these filters.</span></td></tr>
          </tbody>
          </table>
        </div>
      </section>
      <section data-inventory-panel="history" hidden>
        <div class="ec-table-toolbar ec-inventory-toolbar">
          <label class="form-group"><span class="form-label">Search history</span><input class="form-input" type="search" data-history-search placeholder="Product, SKU, supplier or reference"></label>
          <label class="form-group"><span class="form-label">Product</span><select class="form-select" data-history-product><option value="">All products</option>${listedProducts.map((product) => `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)}</option>`).join('')}</select></label>
          <label class="form-group"><span class="form-label">Transaction type</span><select class="form-select" data-history-type><option value="">All types</option><option>Stock In</option><option>Stock Out</option><option>Order Fulfillment</option><option>Stock Reservation Release</option><option>Initial stock</option></select></label>
          <label class="form-group"><span class="form-label">Date from</span><input class="form-input" type="date" data-history-from></label>
        </div>
        ${stockHistoryTable(stockHistory.slice().sort((a, b) => new Date(b.date) - new Date(a.date)))}
      </section>
    `;
    const container = Qrew.dom.mainContent;
    const applyFilters = () => {
      const query = container.querySelector('[data-inventory-search]').value.trim().toLowerCase();
      const status = container.querySelector('[data-inventory-status]').value;
      const category = container.querySelector('[data-inventory-category]').value;
      const rows = [...container.querySelectorAll('[data-inventory-row]')];
      rows.forEach((row) => {
        row.hidden = !row.dataset.search.includes(query)
          || (status && row.dataset.status !== status)
          || (category && row.dataset.category !== category);
      });
      const sort = container.querySelector('[data-inventory-sort]').value;
      const tbody = container.querySelector('[data-inventory-panel="stock"] tbody');
      const visibleRows = rows.slice();
      visibleRows.sort((a, b) => {
        if (sort === 'stock-desc') return Number(b.dataset.stock) - Number(a.dataset.stock);
        if (sort === 'available-desc') return Number(b.dataset.available) - Number(a.dataset.available);
        if (sort === 'status') return a.dataset.status.localeCompare(b.dataset.status);
        return a.dataset.name.localeCompare(b.dataset.name);
      });
      visibleRows.forEach((row) => tbody.insertBefore(row, container.querySelector('[data-filter-empty]')));
      const emptyRow = container.querySelector('[data-filter-empty]');
      if (emptyRow) emptyRow.hidden = !rows.length || rows.some((row) => !row.hidden);
    };
    const applyHistoryFilters = () => {
      const query = container.querySelector('[data-history-search]').value.trim().toLowerCase();
      const productId = container.querySelector('[data-history-product]').value;
      const type = container.querySelector('[data-history-type]').value;
      const dateFrom = container.querySelector('[data-history-from]').value;
      const rows = [...container.querySelectorAll('[data-history-row]')];
      rows.forEach((row) => {
        row.hidden = (query && !row.dataset.historySearch.includes(query))
          || (productId && row.dataset.productId !== productId)
          || (type && !row.dataset.historyType.includes(type))
          || (dateFrom && row.dataset.historyDate.slice(0, 10) < dateFrom);
      });
    };
    container.querySelector('[data-inventory-add]').addEventListener('click', (event) => {
      openStockForm(event.currentTarget.dataset.inventoryAdd, 'add');
    });
    container.querySelector('[data-inventory-search]').addEventListener('input', applyFilters);
    container.querySelector('[data-inventory-status]').addEventListener('change', applyFilters);
    container.querySelector('[data-inventory-category]').addEventListener('change', applyFilters);
    container.querySelector('[data-inventory-sort]').addEventListener('change', applyFilters);
    container.querySelector('[data-history-search]').addEventListener('input', applyHistoryFilters);
    container.querySelector('[data-history-product]').addEventListener('change', applyHistoryFilters);
    container.querySelector('[data-history-type]').addEventListener('change', applyHistoryFilters);
    container.querySelector('[data-history-from]').addEventListener('change', applyHistoryFilters);
    container.querySelectorAll('[data-inventory-tab]').forEach((button) => {
      button.addEventListener('click', () => {
        container.querySelectorAll('[data-inventory-tab]').forEach((tab) => tab.classList.toggle('active', tab === button));
        container.querySelectorAll('[data-inventory-panel]').forEach((panel) => {
          panel.hidden = panel.dataset.inventoryPanel !== button.dataset.inventoryTab;
        });
      });
    });
    container.querySelectorAll('[data-stock-action]').forEach((button) => {
      button.addEventListener('click', () => openStockForm(button.dataset.productId, button.dataset.stockAction));
    });
    container.querySelectorAll('[data-stock-history]').forEach((button) => {
      button.addEventListener('click', () => showStockHistory(button.dataset.stockHistory));
    });
    container.querySelectorAll('[data-stock-entry]').forEach((button) => {
      if (button.dataset.stockEntry) button.addEventListener('click', () => showStockTransaction(button.dataset.stockEntry));
    });
    applyFilters();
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
      const ecommerceOffice = isEcommerceOffice(office);
      const navHtml = `
        <div class="nav-section">
          <a class="nav-item ${view === 'dashboard' || view === 'overview' ? 'active' : ''}" href="#office/dashboard?tenantId=${tenantId}&officeId=${officeId}">
            <span class="nav-icon">${QrewUI.getIcon('overview')}</span>
            <span class="nav-label">Dashboard</span>
          </a>
          <div class="nav-divider"></div>
          ${ecommerceOffice ? `
            <a class="nav-item ${view === 'clients' ? 'active' : ''}" href="#office/clients?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('users')}</span>
              <span class="nav-label">Customers</span>
            </a>
            <a class="nav-item ${view === 'products' ? 'active' : ''}" href="#office/products?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('layers')}</span>
              <span class="nav-label">Products</span>
            </a>
            <a class="nav-item ${view === 'inventory' ? 'active' : ''}" href="#office/inventory?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('archive')}</span>
              <span class="nav-label">Inventory</span>
            </a>
            <a class="nav-item ${view === 'suppliers' ? 'active' : ''}" href="#office/suppliers?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('building')}</span>
              <span class="nav-label">Suppliers</span>
            </a>
            <a class="nav-item ${view === 'orders' ? 'active' : ''}" href="#office/orders?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('invoice')}</span>
              <span class="nav-label">Orders</span>
            </a>
            <a class="nav-item ${view === 'staffs' || view === 'staff' ? 'active' : ''}" href="#office/staffs?tenantId=${tenantId}&officeId=${officeId}">
              <span class="nav-icon">${QrewUI.getIcon('users')}</span>
              <span class="nav-label">Staffs</span>
            </a>
          ` : `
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
          `}
        </div>
      `;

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
        navHtml,
        footerHtml: ecommerceOffice ? '' : `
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
        if (view === 'clients') return renderCustomers();
        if (view === 'products') return renderProducts();
        if (view === 'inventory') return renderInventory();
        if (view === 'suppliers') return renderSuppliers();
      } else if (view === 'orders' || view === 'products' || view === 'inventory' || view === 'suppliers') {
        Qrew.navigateTo(`#office/dashboard?tenantId=${encodeURIComponent(office ? office.tenantId : '')}&officeId=${encodeURIComponent(office ? office.id : '')}`);
        return;
      }

      switch (view) {
        case 'dashboard':
        case 'overview':
          return Qrew.renderBlankTitledPage('Dashboard');
        case 'clients':
          return Qrew.renderBlankTitledPage(isEcommerceOffice(office) ? 'Customers' : 'Clients');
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
