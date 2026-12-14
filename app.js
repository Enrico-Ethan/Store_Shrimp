(() => {
  "use strict";

  const CART_KEY = "shrihmp-cart-v1";
  const FREE_SHIPPING_THRESHOLD = 3000;
  const SHIPPING_FEE = 160;
  const t = (key, values) => window.ShrihmpI18n.t(key, values);

  const products = [
    {
      id: "blue-shrimp",
      name: "Blue Shrimp",
      scientificName: "Litopenaeus stylirostris",
      type: "Shrimp",
      price: 271,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHRDP_vAHeyyOcwFo2gRYHMc4-B_ZmEgOMOrNbPRuBmIz358srS_V5gt8&s=10",
      shortFlavor: "Mild, clean ocean sweetness with a delicate shell and soft, juicy bite.",
      flavorProfile: "A sleek coastal shrimp prized for its delicate shell and tender meat. It offers a mild, clean ocean sweetness with a soft, juicy bite that shines in light steaming or garlic butter sautés.",
      frozenTime: "3 Months (Flash-Frozen at -35°C)",
      origin: "Native to the Eastern Pacific coast, prized for its subtle cobalt-blue shell hue and firm, sweet meat.",
      sourced: "Sustainably harvested from low-density, clean coastal aquaculture farms in Southern Taiwan and pristine Pacific waters.",
      howToCook: [
        "Thaw gently in cold salted water for 10–12 minutes; pat completely dry before cooking.",
        "High-Heat Sear: Sauté in olive oil, crushed garlic, and sea salt for 1.5–2 minutes per side until opaque pink.",
        "Steaming: Steam over ginger and scallions for 3 minutes to preserve its naturally sweet, delicate ocean flavor."
      ]
    },
    {
      id: "rock-shrimp",
      name: "Rock Shrimp",
      scientificName: "Sicyonia brevirostris",
      type: "Shrimp",
      price: 271,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkgb_JQlzGKVdP-Zn05gQPLWkPZzf-tZd-xAHeFJfjr0ypvojtRWrLYRg&s=10",
      shortFlavor: "Baby lobster-like richness with a firm, bouncy crunch and sweet-savory depth.",
      flavorProfile: "Named for its rigid, crab-like outer shell that protects dense, succulent meat inside. Often compared to baby lobster, it has a firm, bouncy crunch and a rich, sweet-savory flavor.",
      frozenTime: "3 Months (Flash-Frozen at -35°C)",
      origin: "Deep-water benthic crustacean famous for its rigid, protective outer shell and rich, sweet lobster-like texture.",
      sourced: "Wild-caught from clean sandy ocean beds at depths of 40–100 meters using eco-certified trawl nets.",
      howToCook: [
        "Split down the back with kitchen shears (butterfly cut) so the firm shell opens cleanly during cooking.",
        "Broil or Grill: Brush with melted garlic herb butter and broil shell-side down for 3–4 minutes until lightly charred.",
        "Avoid overcooking—its dense, lobster-like flesh cooks quickly and stays juicy when pulled just as it turns opaque."
      ]
    },
    {
      id: "whiteleg-shrimp",
      name: "Whiteleg Shrimp",
      scientificName: "Litopenaeus vannamei",
      type: "Shrimp",
      price: 271,
      imageUrl: "https://www.skretting.com/siteassets/skretting-skt-05861_15283262.jpg?v=4a7b08&width=1050",
      shortFlavor: "Crisp, snappy texture and balanced natural sweetness for stir-fries and hotpots.",
      flavorProfile: "A classic kitchen staple known for its thin, easy-to-peel shell and plump body. It delivers a crisp, snappy texture and a balanced, naturally sweet taste suited for stir-fries, boiling, and hotpots.",
      frozenTime: "3 Months (Flash-Frozen at -35°C)",
      origin: "Renowned worldwide for its translucent shell, crisp bite, and clean, mildly sweet flavor profile.",
      sourced: "Responsibly raised in aerated, recirculating seawater ponds in Yunlin and Pingtung, Taiwan, with zero antibiotics.",
      howToCook: [
        "Stir-Fry: Toss peeled or shell-on shrimp in a smoking-hot wok with garlic, chili, and Shaoxing wine for 2 minutes.",
        "Blanching: Drop into boiling water with ginger slices for 90 seconds, then shock in ice water for cold prawn salads.",
        "Tempura: Score the belly lightly to keep them straight, dust in icy batter, and fry at 180°C for 2 minutes."
      ]
    },
    {
      id: "tiger-prawn",
      name: "Tiger Prawn",
      scientificName: "Penaeus monodon",
      type: "Prawn",
      price: 271,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTibxVc22BiNCDrV8Hq81uSIgKM2yP4B2I7upLfrYB65A&s=10",
      shortFlavor: "Hearty, firm bite with bold savory-sweet seafood character ideal for grilling.",
      flavorProfile: "Recognizable by its bold dark stripes and generous, meaty size. Tiger prawns have a hearty, firm bite and a pronounced, savory-sweet seafood flavor that holds up beautifully on the grill.",
      frozenTime: "3 Months (Flash-Frozen at -35°C)",
      origin: "Iconic Indo-Pacific black tiger prawn featuring bold dark banding and a meaty, robust texture that holds up to bold marinades.",
      sourced: "Harvested from low-salinity mangrove-integrated coastal ponds in Kaohsiung and Southeast Asia.",
      howToCook: [
        "Charcoal Grill: Skewer whole prawns, brush with soy, honey, and black pepper, and grill 2.5 minutes per side.",
        "Salt-Baked: Roast on a bed of coarse sea salt and Sichuan peppercorns in a covered pan for 6 minutes.",
        "Pan-Roast: Leave heads on to release rich umami prawn oil into garlic-butter pasta or risotto."
      ]
    },
    {
      id: "giant-river-prawn",
      name: "Giant River Prawn",
      scientificName: "Macrobrachium rosenbergii",
      type: "Prawn",
      price: 271,
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Macrobrachium_rosenbergii.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      shortFlavor: "Dense, springy tail meat and rich head roe with mellow, buttery umami.",
      flavorProfile: "A large freshwater prawn famous for its prominent head roe and thick tail meat. Its flesh is dense and springy with a mellow, buttery sweetness and rich umami depth when salt-baked or grilled.",
      frozenTime: "3 Months (Flash-Frozen at -35°C)",
      origin: "Freshwater delicacy prized in Taiwanese cuisine for its oversized head rich in creamy golden roe and firm, springy tail meat.",
      sourced: "Cultivated in clean, mineral-rich freshwater ponds in Pingtung, Taiwan, harvested at peak size.",
      howToCook: [
        "Taiwanese Pepper Shrimp: Cook whole in a heavy pot with white pepper, black pepper, rice wine, and garlic until dry and aromatic.",
        "Salt-Grilled: Skewer lengthwise, coat lightly in coarse salt, and grill over medium coals for 4 minutes per side.",
        "Garlic Steamed: Butterfly open, top with minced garlic and soy sauce, and steam for 5 minutes."
      ]
    },
    {
      id: "banana-prawn",
      name: "Banana Prawn",
      scientificName: "Fenneropenaeus merguiensis",
      type: "Prawn",
      price: 271,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnyhCVehLEs9OgPY329u6zLKJSGVidJRlYnnBkGn0o1w&s=10",
      shortFlavor: "Tender, velvety texture with a gentle, refined sweetness for curries & sautés.",
      flavorProfile: "A smooth-shelled prawn with a pale, creamy hue. It offers a tender, velvety texture and a gentle, refined sweetness that absorbs marinades, curries, and light pan sauces effortlessly.",
      frozenTime: "3 Months (Flash-Frozen at -35°C)",
      origin: "Named for its smooth, creamy-yellow shell; celebrated for its ultra-tender texture and delicate, sweet flavor.",
      sourced: "Sustainably wild-caught in tropical shallow coastal waters and estuaries of the Indo-West Pacific.",
      howToCook: [
        "Quick Poach: Simmer gently in coconut milk, lemongrass, and lime leaf for 3 minutes for an aromatic curry.",
        "Butter Garlic Pan-Fry: Sear quickly in foaming unsalted butter and lemon zest for 90 seconds per side.",
        "Spring Rolls: Poach briefly, slice lengthwise, and wrap with fresh herbs and rice noodles."
      ]
    }
  ];

  const combos = [
    {
      id: "happy-feast-combo",
      name: "Happy Feast Combo",
      subtitle: "Coastal Feast · Pack A",
      price: 400,
      weight: "600 g",
      description: "Bring the seafood feast home with a generous selection of assorted shrimp, perfect for family dinners and celebrations.",
      ideal: "Ideal for family gatherings, BBQs and hot pot parties.",
      imageUrl: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "happy-mini-combo",
      name: "Happy Mini Combo",
      subtitle: "Everyday Mini · Pack B",
      price: 220,
      weight: "300 g",
      description: "Enjoy a smaller selection of assorted shrimp without committing to a larger pack. Simple, convenient, and delicious.",
      ideal: "Ideal for students, small households and everyday cooking.",
      imageUrl: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85"
    }
  ];

  const inventory = [...products, ...combos];
  const inventoryById = new Map(inventory.map((item) => [item.id, item]));
  const toast = document.getElementById("site-toast");
  let toastTimer;
  let toastMessageKey = null;
  let toastMessageValues = {};
  let lastConfirmedOrder = null;
  let lastConfirmedCustomer = null;

  function getMessageText() {
    const values = { ...toastMessageValues };
    if (toastMessageKey === "{item} added to your cart." && values.item) {
      values.item = t(values.item);
    }
    return t(toastMessageKey, values);
  }

  function showMessage(message, kind = "success", values = {}) {
    if (!toast) return;
    toastMessageKey = message;
    toastMessageValues = values;
    toast.textContent = getMessageText();
    toast.dataset.kind = kind;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function reportStorageError(error) {
    console.error("Shrihmp cart storage is unavailable:", error);
    showMessage("Cart storage is unavailable. Please enable browser storage and try again.", "error");
  }

  function readCart() {
    let raw;
    try {
      raw = window.localStorage.getItem(CART_KEY);
    } catch (error) {
      reportStorageError(error);
      return [];
    }

    if (!raw) return [];
    try {
      const saved = JSON.parse(raw);
      if (!Array.isArray(saved)) throw new TypeError("Saved cart data is not a list.");
      return saved.filter((line) =>
        line &&
        inventoryById.has(line.id) &&
        Number.isInteger(line.quantity) &&
        line.quantity > 0 &&
        line.quantity <= 99
      );
    } catch (error) {
      console.error("Shrihmp cart data could not be read:", error);
      try {
        window.localStorage.removeItem(CART_KEY);
      } catch (storageError) {
        reportStorageError(storageError);
      }
      showMessage("Your saved cart was invalid and has been cleared.", "error");
      return [];
    }
  }

  function writeCart(cart) {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      reportStorageError(error);
      return false;
    }
    window.dispatchEvent(new CustomEvent("shrihmp:cartchange"));
    return true;
  }

  function cartTotals(cart) {
    const subtotal = cart.reduce((sum, line) => {
      const item = inventoryById.get(line.id);
      return sum + (item ? item.price * line.quantity : 0);
    }, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    return {
      subtotal,
      shipping,
      total: subtotal + shipping,
      count: cart.reduce((sum, line) => sum + line.quantity, 0)
    };
  }

  function formatMoney(amount) {
    const locale = window.ShrihmpI18n.language === "zh-TW" ? "zh-TW" : "en-US";
    return `NT$${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(amount)}`;
  }

  function updateCartBadges() {
    const total = cartTotals(readCart()).count;
    document.querySelectorAll("[data-cart-count]").forEach((badge) => {
      badge.textContent = t("Cart ({count})", { count: total });
      const cartLink = badge.closest(".cart-link");
      if (cartLink) {
        cartLink.setAttribute("aria-label", t("Shopping cart, {count} item(s)", { count: total }));
      }
    });
  }

  function addToCart(id, quantity) {
    if (!inventoryById.has(id)) {
      console.error(`Cannot add unknown Shrihmp item: ${id}`);
      showMessage("That item is not available in the catalog.", "error");
      return;
    }
    const cart = readCart();
    const existing = cart.find((line) => line.id === id);
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else cart.push({ id, quantity: Math.min(99, quantity) });
    if (writeCart(cart)) {
      updateCartBadges();
      renderCheckout();
      showMessage("{item} added to your cart.", "success", { item: inventoryById.get(id).name });
    }
  }

  function changeCartQuantity(id, delta) {
    const cart = readCart();
    const line = cart.find((entry) => entry.id === id);
    if (!line) return;
    line.quantity = Math.min(99, line.quantity + delta);
    const next = cart.filter((entry) => entry.quantity > 0);
    if (writeCart(next)) {
      updateCartBadges();
      renderCheckout();
    }
  }

  function removeCartItem(id) {
    const next = readCart().filter((line) => line.id !== id);
    if (writeCart(next)) {
      updateCartBadges();
      renderCheckout();
      showMessage("Item removed from your cart.");
    }
  }

  function clearCart() {
    if (writeCart([])) {
      updateCartBadges();
      renderCheckout();
    }
  }

  function fallbackImage(image) {
    image.hidden = true;
    image.parentElement.classList.add("is-fallback");
  }

  function bindImageFallbacks(root = document) {
    root.querySelectorAll("img[data-fallback]").forEach((image) => {
      if (image.dataset.fallbackBound) return;
      image.dataset.fallbackBound = "true";
      image.addEventListener("error", () => fallbackImage(image), { once: true });
    });
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;
    const cardStates = new Map();
    grid.querySelectorAll(".product-card").forEach((card) => {
      const addButton = card.querySelector("[data-add-to-cart]");
      if (!addButton) return;
      const quantity = card.querySelector("[data-quantity]");
      const details = card.querySelector(".product-details");
      cardStates.set(addButton.dataset.addToCart, {
        quantity: quantity ? quantity.textContent : "1",
        detailsOpen: Boolean(details && details.open)
      });
    });
    const search = document.getElementById("catalog-search");
    const selectedFilter = document.querySelector("[data-category][aria-pressed='true']");
    const query = search ? search.value.trim().toLocaleLowerCase() : "";
    const category = selectedFilter ? selectedFilter.dataset.category : "All";
    const filtered = products.filter((product) => {
      const sourceText = [
        product.name,
        product.scientificName,
        product.type,
        product.shortFlavor,
        product.flavorProfile,
        product.origin,
        product.sourced,
        ...product.howToCook
      ].join(" ").toLocaleLowerCase();
      const translatedText = [
        product.name,
        product.type,
        product.shortFlavor,
        product.flavorProfile,
        product.frozenTime,
        product.origin,
        product.sourced,
        ...product.howToCook
      ].map((value) => t(value)).join(" ").toLocaleLowerCase();
      return (category === "All" || product.type === category) &&
        `${sourceText} ${translatedText}`.includes(query);
    });

    grid.innerHTML = filtered.map((product) => `
      <article class="product-card">
        <div class="product-photo">
          <img data-fallback src="${product.imageUrl}" alt="${t(product.name)}" loading="lazy">
        </div>
        <div class="product-body">
          <div class="product-heading">
            <div>
              <h2>${t(product.name)}</h2>
              <p class="scientific-name">${product.scientificName}</p>
            </div>
            <span class="type-badge">${t(product.type)}</span>
          </div>
          <div class="price-row"><span>${t("Unit price")}</span><strong class="price">${t("{price}/kg", { price: formatMoney(product.price) })}</strong></div>
          <p class="product-description">${t(product.shortFlavor)}</p>
          <details class="product-details" ${cardStates.get(product.id)?.detailsOpen ? "open" : ""}>
            <summary>${t("Full details & cooking guide")}</summary>
            <div class="detail-content">
              <h3>${t("About & flavor profile")}</h3>
              <p>${t(product.flavorProfile)}</p>
              <h3>${t("Origin")}</h3>
              <p>${t(product.origin)}</p>
              <h3>${t("Where it's sourced")}</h3>
              <p>${t(product.sourced)}</p>
              <p><strong>${t("Preservation:")}</strong> ${t(product.frozenTime)}</p>
              <h3>${t("How to cook")}</h3>
              <ul>${product.howToCook.map((step) => `<li>${t(step)}</li>`).join("")}</ul>
            </div>
          </details>
          <div class="product-actions">
            <div class="quantity-control" aria-label="${t("Quantity for {item}", { item: t(product.name) })}">
              <button type="button" data-qty-action="decrease" aria-label="${t("Decrease quantity")}">−</button>
              <output data-quantity>${cardStates.get(product.id)?.quantity || "1"}</output>
              <button type="button" data-qty-action="increase" aria-label="${t("Increase quantity")}">+</button>
            </div>
            <button type="button" class="button" data-add-to-cart="${product.id}">${t("Add to Cart")}</button>
          </div>
        </div>
      </article>
    `).join("");
    const empty = document.getElementById("catalog-empty");
    if (empty) {
      empty.textContent = t("No matching seafood found. Try another search or category.");
      empty.hidden = filtered.length !== 0;
    }
    bindImageFallbacks(grid);
  }

  function renderCheckout() {
    const itemsElement = document.getElementById("checkout-items");
    if (!itemsElement) return;
    const cart = readCart();
    const totals = cartTotals(cart);
    const summaryList = document.getElementById("summary-list");
    if (!cart.length) {
      itemsElement.innerHTML = `<p class="empty-state">${t("Your cart is empty. Browse the catalog or combos to add your favourites.")}</p>`;
      if (summaryList) summaryList.innerHTML = `<p>${t("Your order items will appear here.")}</p>`;
    } else {
      itemsElement.innerHTML = cart.map((line) => {
        const item = inventoryById.get(line.id);
        return `
          <article class="checkout-item">
            <img data-fallback src="${item.imageUrl}" alt="${t(item.name)}" loading="lazy">
            <div>
              <h3>${t(item.name)}</h3>
              <p>${t("{price} each", { price: formatMoney(item.price) })}</p>
              <button type="button" class="remove-item" data-remove-item="${item.id}">${t("Remove")}</button>
            </div>
            <div class="cart-quantity" aria-label="${t("Quantity for {item}", { item: t(item.name) })}">
              <button type="button" data-cart-change="${item.id}" data-delta="-1" aria-label="${t("Decrease {item}", { item: t(item.name) })}">−</button>
              <output>${line.quantity}</output>
              <button type="button" data-cart-change="${item.id}" data-delta="1" aria-label="${t("Increase {item}", { item: t(item.name) })}">+</button>
            </div>
          </article>
        `;
      }).join("");
      if (summaryList) {
        summaryList.innerHTML = cart.map((line) => {
          const item = inventoryById.get(line.id);
          return `<div class="summary-line"><span>${t(item.name)} × ${line.quantity}</span><strong>${formatMoney(item.price * line.quantity)}</strong></div>`;
        }).join("");
      }
    }

    const subtotal = document.getElementById("subtotal");
    const shipping = document.getElementById("shipping");
    const total = document.getElementById("total");
    if (subtotal) subtotal.textContent = formatMoney(totals.subtotal);
    if (shipping) shipping.textContent = totals.shipping ? formatMoney(totals.shipping) : (totals.subtotal ? t("Free") : "—");
    if (total) total.textContent = formatMoney(totals.total);

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
    const shippingMessage = document.getElementById("shipping-message");
    const progress = document.getElementById("shipping-progress");
    if (shippingMessage) {
      shippingMessage.textContent = totals.subtotal >= FREE_SHIPPING_THRESHOLD
        ? t("You've unlocked free shipping!")
        : t("You're {amount} away from free shipping.", { amount: formatMoney(remaining) });
    }
    if (progress) progress.style.width = `${Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`;
    bindImageFallbacks(itemsElement);
  }

  function renderConfirmation(order, customer) {
    const confirmation = document.getElementById("order-confirmation");
    const checkout = document.getElementById("checkout-main");
    const details = document.getElementById("confirmation-details");
    if (!confirmation || !checkout || !details) return;
    lastConfirmedOrder = order;
    lastConfirmedCustomer = customer;

    const addDetail = (label, value) => {
      const row = document.createElement("p");
      const title = document.createElement("strong");
      const content = document.createElement("span");
      title.textContent = `${t(label)}:`;
      content.textContent = value;
      row.append(title, content);
      details.appendChild(row);
    };

    details.replaceChildren();
    addDetail("Order reference", order.reference);
    addDetail("Recipient", customer.name);
    addDetail("Phone", customer.phone);
    addDetail("Delivery address", customer.address);
    if (customer.note) addDetail("Delivery note", customer.note);
    const deliverySlotKeys = {
      anytime: "Anytime (09:00 – 18:00)",
      morning: "Morning (09:00 – 13:00)",
      afternoon: "Afternoon (14:00 – 18:00)"
    };
    const paymentMethodKeys = {
      cod: "Cash on Delivery",
      "bank-transfer": "Bank Transfer / ATM",
      "credit-card-demo": "Credit Card (Demo)",
      "line-pay": "LINE Pay (Demo)"
    };
    addDetail("Delivery Time", t(deliverySlotKeys[customer.deliverySlot] || customer.deliverySlot));
    addDetail("Payment method", t(paymentMethodKeys[customer.paymentMethod] || customer.paymentMethod));
    order.lines.forEach((line) => {
      addDetail(line.name, `${line.quantity} × ${formatMoney(line.price)} = ${formatMoney(line.price * line.quantity)}`);
    });
    addDetail("Subtotal", formatMoney(order.subtotal));
    addDetail("Shipping", order.shipping ? formatMoney(order.shipping) : t("Free"));
    addDetail("Total", formatMoney(order.total));

    document.getElementById("confirmation-reference").textContent = order.reference;
    checkout.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  }

  function createOrderReference() {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `SH-${new Date().getFullYear()}-${random}`;
  }

  function initCatalog() {
    const search = document.getElementById("catalog-search");
    if (!search) return;
    search.addEventListener("input", renderCatalog);
    document.querySelectorAll("[data-category]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-category]").forEach((filter) => {
          filter.setAttribute("aria-pressed", String(filter === button));
        });
        renderCatalog();
      });
    });
    const clear = document.getElementById("clear-search");
    if (clear) clear.addEventListener("click", () => {
      search.value = "";
      renderCatalog();
      search.focus();
    });
    renderCatalog();
  }

  function initNavigation() {
    document.querySelectorAll("[data-menu-toggle]").forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const list = document.getElementById(toggle.getAttribute("aria-controls"));
        if (!list) return;
        const open = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", t(open ? "Close menu" : "Open menu"));
        list.classList.toggle("is-open", open);
      });
    });
    document.querySelectorAll(".nav-list a").forEach((link) => {
      link.addEventListener("click", () => {
        const list = link.closest(".nav-list");
        const toggle = list && document.querySelector(`[aria-controls="${list.id}"]`);
        if (list) list.classList.remove("is-open");
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", t("Open menu"));
        }
      });
    });
  }

  function initCheckout() {
    const checkoutForm = document.getElementById("checkout-form");
    if (!checkoutForm) return;

    const error = document.getElementById("checkout-error");
    const sampleButton = document.getElementById("load-sample-order");
    const clearButton = document.getElementById("clear-cart");
    const paymentMethod = document.getElementById("payment-method");
    const cardControls = document.getElementById("demo-card-controls");
    const addCardButton = document.getElementById("add-demo-card");
    const cardStatus = document.getElementById("demo-card-status");
    let demoCardAdded = false;
    const updateCardControls = () => {
      const cardPaymentSelected = paymentMethod.value === "credit-card-demo";
      cardControls.hidden = !cardPaymentSelected;
      addCardButton.textContent = t(demoCardAdded ? "Demo Card Added" : "Add Card (Demo)");
      addCardButton.disabled = demoCardAdded;
      const statusKey = demoCardAdded
        ? "Demo card added. No payment details were stored."
        : "No demo card has been added.";
      cardStatus.dataset.i18nKey = statusKey;
      cardStatus.textContent = t(statusKey);
    };
    paymentMethod.addEventListener("change", updateCardControls);
    addCardButton.addEventListener("click", () => {
      demoCardAdded = true;
      updateCardControls();
    });
    window.addEventListener("shrihmp:languagechange", updateCardControls);
    updateCardControls();
    if (sampleButton) {
      sampleButton.addEventListener("click", () => {
        const sample = [
          { id: "happy-feast-combo", quantity: 1 },
          { id: "happy-mini-combo", quantity: 1 },
          { id: "tiger-prawn", quantity: 1 }
        ];
        if (writeCart(sample)) {
          document.getElementById("customer-name").value = t("Demo Customer");
          document.getElementById("customer-phone").value = "0000-000-000";
          document.getElementById("customer-address").value = t("123 Demo Street, Douliu City, Yunlin County");
          updateCartBadges();
          renderCheckout();
          showMessage("Sample order and demo delivery details loaded.");
        }
      });
    }
    if (clearButton) clearButton.addEventListener("click", clearCart);

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!checkoutForm.reportValidity()) return;
      const cart = readCart();
      if (!cart.length) {
        error.dataset.i18nKey = "Please add at least one product before placing your demo order.";
        error.textContent = t("Please add at least one product before placing your demo order.");
        error.hidden = false;
        return;
      }
      const totals = cartTotals(cart);
      const customer = {
        name: document.getElementById("customer-name").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        address: document.getElementById("customer-address").value.trim(),
        note: document.getElementById("customer-note").value.trim(),
        deliverySlot: document.getElementById("delivery-slot").value,
        paymentMethod: document.getElementById("payment-method").value
      };
      if (customer.paymentMethod === "credit-card-demo" && !demoCardAdded) {
        error.dataset.i18nKey = "Please add a demo card before checkout.";
        error.textContent = t("Please add a demo card before checkout.");
        error.hidden = false;
        return;
      }
      if (!customer.name || !customer.phone || !customer.address) {
        error.dataset.i18nKey = "Please enter your name, phone number, and delivery address.";
        error.textContent = t("Please enter your name, phone number, and delivery address.");
        error.hidden = false;
        return;
      }
      const order = {
        reference: createOrderReference(),
        lines: cart.map((line) => ({
          name: inventoryById.get(line.id).name,
          quantity: line.quantity,
          price: inventoryById.get(line.id).price
        })),
        ...totals
      };
      delete error.dataset.i18nKey;
      error.hidden = true;
      if (!writeCart([])) return;
      updateCartBadges();
      renderCheckout();
      renderConfirmation(order, customer);
      showMessage("Demo order confirmed. No payment was processed.");
    });
  }

  function initCombos() {
    const grid = document.getElementById("combo-grid");
    if (!grid) return;
    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-qty-action], [data-add-to-cart]");
      if (!button) return;
      const card = button.closest("[data-combo-card]");
      if (!card) return;
      const output = card.querySelector("[data-quantity]");
      let quantity = Number(output.value || output.textContent || 1);
      if (button.dataset.qtyAction) {
        quantity = Math.min(99, Math.max(1, quantity + (button.dataset.qtyAction === "increase" ? 1 : -1)));
        output.value = String(quantity);
        output.textContent = String(quantity);
      } else {
        addToCart(button.dataset.addToCart, quantity);
      }
    });
    bindImageFallbacks(grid);
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (button && !button.closest("[data-combo-card]")) {
      const card = button.closest(".product-card");
      const quantity = card ? Number(card.querySelector("[data-quantity]").textContent) : 1;
      addToCart(button.dataset.addToCart, quantity);
      return;
    }

    const quantityButton = event.target.closest("[data-qty-action]");
    if (quantityButton && !quantityButton.closest("[data-combo-card]")) {
      const output = quantityButton.closest(".quantity-control").querySelector("[data-quantity]");
      const delta = quantityButton.dataset.qtyAction === "increase" ? 1 : -1;
      output.textContent = String(Math.min(99, Math.max(1, Number(output.textContent) + delta)));
      return;
    }

    const cartChange = event.target.closest("[data-cart-change]");
    if (cartChange) {
      changeCartQuantity(cartChange.dataset.cartChange, Number(cartChange.dataset.delta));
      return;
    }
    const remove = event.target.closest("[data-remove-item]");
    if (remove) removeCartItem(remove.dataset.removeItem);
  });

  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copyEmail);
        showMessage("Email address copied.");
      } catch (error) {
        console.error("Could not copy the contact email:", error);
        showMessage("Email: {email}", "error", { email: button.dataset.copyEmail });
      }
    });
  });

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  initNavigation();
  initCatalog();
  initCombos();
  initCheckout();
  bindImageFallbacks();
  updateCartBadges();
  renderCheckout();
  window.addEventListener("storage", (event) => {
    if (event.key === CART_KEY) {
      updateCartBadges();
      renderCheckout();
    }
  });
  window.addEventListener("shrihmp:cartchange", () => {
    updateCartBadges();
    renderCheckout();
  });
  window.addEventListener("shrihmp:languagechange", () => {
    if (toast && !toast.hidden && toastMessageKey) {
      toast.textContent = getMessageText();
    }
    const checkoutError = document.getElementById("checkout-error");
    if (checkoutError && checkoutError.dataset.i18nKey) {
      checkoutError.textContent = t(checkoutError.dataset.i18nKey);
    }
    renderCatalog();
    renderCheckout();
    updateCartBadges();
    if (lastConfirmedOrder && lastConfirmedCustomer) {
      renderConfirmation(lastConfirmedOrder, lastConfirmedCustomer);
    }
  });
})();
