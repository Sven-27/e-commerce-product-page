 (function () {
      "use strict";

      /* ------------------------------------------------------------------
         Product Catalog Data (Men's duplicated into Women's lineup)
         ------------------------------------------------------------------ */
      const BASE_STYLES = [
        {
          slug: "fall-limited-edition-sneakers",
          company: "Sneaker Company",
          title: "Fall Limited Edition Sneakers",
          shortDescription: "Our signature low-profile casual sneaker in warm earth tones.",
          description:
            "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.",
          price: 125.0,
          originalPrice: 250.0,
          discount: 50,
          images: [
            {
              src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=240&q=80",
              alt: "Fall Limited Edition Sneakers — side and sole view on warm orange background"
            },
            {
              src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=240&q=80",
              alt: "Fall Limited Edition Sneakers — elevated angled view on neutral surface"
            },
            {
              src: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=240&q=80",
              alt: "Fall Limited Edition Sneakers — profile view highlighting sole and laces"
            },
            {
              src: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=240&q=80",
              alt: "Fall Limited Edition Sneakers — close-up studio shot"
            }
          ]
        },
        {
          slug: "apex-court-low",
          company: "Sneaker Company",
          title: "Apex Court Low",
          shortDescription: "Structured leather upper with padded collar support.",
          description:
            "Inspired by vintage court classics, the Apex Court Low pairs a supple full-grain leather upper with cushioned ankle support and a grippy cupsole.",
          price: 135.0,
          originalPrice: 180.0,
          discount: 25,
          images: [
            {
              src: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=240&q=80",
              alt: "Apex Court Low — studio profile view"
            },
            {
              src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=240&q=80",
              alt: "Apex Court Low — warm angled view"
            },
            {
              src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=240&q=80",
              alt: "Apex Court Low — top angle view"
            },
            {
              src: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=240&q=80",
              alt: "Apex Court Low — side lacing detail"
            }
          ]
        },
        {
          slug: "trail-cruiser",
          company: "Sneaker Company",
          title: "Trail Cruiser",
          shortDescription: "Weather-resistant outsole designed for urban and light trail wear.",
          description:
            "Built for unpredictable forecasts, the Trail Cruiser combines breathable ripstop panels with a deep-lug rubber outsole that handles city streets and weekend paths.",
          price: 155.0,
          originalPrice: 200.0,
          discount: 23,
          images: [
            {
              src: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=240&q=80",
              alt: "Trail Cruiser — side silhouette view"
            },
            {
              src: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=240&q=80",
              alt: "Trail Cruiser — close-up studio view"
            },
            {
              src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=240&q=80",
              alt: "Trail Cruiser — warm backdrop view"
            },
            {
              src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=240&q=80",
              alt: "Trail Cruiser — angled pair view"
            }
          ]
        },
        {
          slug: "pastel-street-runners",
          company: "Sneaker Company",
          title: "Pastel Street Runners",
          shortDescription: "Featherweight cushioning built for all-day city movement.",
          description:
            "Lightweight foam midsoles and soft suede overlays give the Pastel Street Runners effortless bounce from morning commutes through late-evening walks.",
          price: 140.0,
          originalPrice: 175.0,
          discount: 20,
          images: [
            {
              src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=240&q=80",
              alt: "Pastel Street Runners — elevated angled view"
            },
            {
              src: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=240&q=80",
              alt: "Pastel Street Runners — side profile"
            },
            {
              src: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=240&q=80",
              alt: "Pastel Street Runners — studio shot"
            },
            {
              src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85",
              thumb: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=240&q=80",
              alt: "Pastel Street Runners — sole and heel detail"
            }
          ]
        }
      ];

      // Build Men's catalog and duplicate every style for Women's catalog
      const MEN_PRODUCTS = BASE_STYLES.map((style) => ({
        ...style,
        id: `men-${style.slug}`,
        category: "men",
        categoryLabel: "Men"
      }));

      const WOMEN_PRODUCTS = MEN_PRODUCTS.map((item) => ({
        ...item,
        id: `women-${item.slug}`,
        category: "women",
        categoryLabel: "Women"
      }));

      const ALL_PRODUCTS = [...MEN_PRODUCTS, ...WOMEN_PRODUCTS];

      function getProductById(id) {
        return ALL_PRODUCTS.find((p) => p.id === id) || WOMEN_PRODUCTS[0];
      }

      /* ------------------------------------------------------------------
         State
         ------------------------------------------------------------------ */
      let activeProduct = WOMEN_PRODUCTS[0];
      let lastSection = "collections";
      let currentImageIndex = 0;
      let selectedQuantity = 0;
      let cartItems = []; // Array of { id, qty }
      let collectionsFilter = "all";
      let lastFocusedElement = null;

      /* ------------------------------------------------------------------
         DOM Elements
         ------------------------------------------------------------------ */
      const announcer = document.getElementById("sr-announcer");
      const toast = document.getElementById("toast");

      // Header & Drawer
      const menuOpenBtn = document.getElementById("menu-open-btn");
      const menuCloseBtn = document.getElementById("menu-close-btn");
      const mobileDrawer = document.getElementById("mobile-drawer");
      const drawerBackdrop = document.getElementById("drawer-backdrop");

      // Cart
      const cartToggleBtn = document.getElementById("cart-toggle-btn");
      const cartBadge = document.getElementById("cart-badge");
      const cartDropdown = document.getElementById("cart-dropdown");
      const cartBody = document.getElementById("cart-body");

      // PDP Dynamic Fields
      const pdpBackBtn = document.getElementById("pdp-back-btn");
      const pdpBackLabel = document.getElementById("pdp-back-label");
      const pdpCompany = document.getElementById("pdp-company");
      const pdpTitle = document.getElementById("pdp-title");
      const pdpDescription = document.getElementById("pdp-description");
      const pdpPriceCurrent = document.getElementById("pdp-price-current");
      const pdpDiscount = document.getElementById("pdp-discount");
      const pdpPriceOriginal = document.getElementById("pdp-price-original");

      // Catalog Grids & Filters
      const collectionsFilterBar = document.getElementById("collections-filter-bar");
      const collectionsGrid = document.getElementById("collections-grid");
      const menGrid = document.getElementById("men-grid");
      const womenGrid = document.getElementById("women-grid");

      // Gallery
      const mainProductImg = document.getElementById("main-product-img");
      const mainImageTrigger = document.getElementById("main-image-trigger");
      const mobilePrevBtn = document.getElementById("mobile-prev-btn");
      const mobileNextBtn = document.getElementById("mobile-next-btn");
      const desktopThumbnails = document.getElementById("desktop-thumbnails");

      // Quantity & Add to Cart
      const qtyMinusBtn = document.getElementById("qty-minus-btn");
      const qtyPlusBtn = document.getElementById("qty-plus-btn");
      const qtyValue = document.getElementById("qty-value");
      const addToCartBtn = document.getElementById("add-to-cart-btn");

      // Lightbox
      const lightboxOverlay = document.getElementById("lightbox-overlay");
      const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
      const lightboxMainImg = document.getElementById("lightbox-main-img");
      const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
      const lightboxNextBtn = document.getElementById("lightbox-next-btn");
      const lightboxThumbnails = document.getElementById("lightbox-thumbnails");

      /* ------------------------------------------------------------------
         Helpers
         ------------------------------------------------------------------ */
      function announce(message) {
        announcer.textContent = "";
        setTimeout(() => {
          announcer.textContent = message;
        }, 40);
      }

      let toastTimer = null;
      function showToast(message) {
        toast.textContent = message;
        toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove("is-visible");
        }, 2400);
      }

      function formatCurrency(amount) {
        return `$${amount.toFixed(2)}`;
      }

      function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
      }

      /* ------------------------------------------------------------------
         Gallery & Thumbnails (Dynamic for activeProduct)
         ------------------------------------------------------------------ */
      function renderThumbnails(container, onSelect) {
        container.innerHTML = "";
        activeProduct.images.forEach((img, index) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "thumb-btn";
          btn.setAttribute(
            "aria-label",
            `View image ${index + 1} of ${activeProduct.images.length}`
          );
          btn.dataset.index = String(index);

          const imgEl = document.createElement("img");
          imgEl.src = img.thumb;
          imgEl.alt = "";
          imgEl.onerror = () => {
            imgEl.src = `https://placehold.co/180x180/d96b14/ffffff?text=${index + 1}`;
          };

          btn.appendChild(imgEl);
          btn.addEventListener("click", () => onSelect(index));
          container.appendChild(btn);
        });
      }

      function updateActiveImage(index) {
        const total = activeProduct.images.length;
        currentImageIndex = (index + total) % total;
        const activeImg = activeProduct.images[currentImageIndex];

        mainProductImg.src = activeImg.src;
        mainProductImg.alt = activeImg.alt;
        lightboxMainImg.src = activeImg.src;
        lightboxMainImg.alt = activeImg.alt;

        [desktopThumbnails, lightboxThumbnails].forEach((container) => {
          container.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
            const isActive = idx === currentImageIndex;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-current", isActive ? "true" : "false");
          });
        });
      }

      /* ------------------------------------------------------------------
         Catalog Card Rendering
         ------------------------------------------------------------------ */
      function createProductCard(product, sourceSection) {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
          <div class="product-card-img-wrap">
            <img
              class="product-card-img"
              src="${product.images[0].src}"
              alt="${product.title} (${product.categoryLabel})"
              onerror="this.src='https://placehold.co/800x600/d96b14/ffffff?text=${encodeURIComponent(product.title)}'"
            />
          </div>
          <div class="product-card-body">
            <div class="product-card-meta">
              <span class="category-badge">${product.categoryLabel}</span>
              <span class="discount-badge" aria-label="${product.discount} percent off">${product.discount}%</span>
            </div>
            <h2 class="product-card-title">${product.title}</h2>
            <p>${product.shortDescription}</p>
            <div class="product-card-price-group">
              <span class="product-card-price">${formatCurrency(product.price)}</span>
              <span class="product-card-original">${formatCurrency(product.originalPrice)}</span>
            </div>
            <button class="btn-primary" type="button" data-product-id="${product.id}" data-from="${sourceSection}">
              View Product
            </button>
          </div>
        `;

        const viewBtn = card.querySelector("[data-product-id]");
        viewBtn.addEventListener("click", () => {
          lastSection = sourceSection;
          openProductPage(product.id, sourceSection);
        });

        return card;
      }

      function renderCatalogGrid(container, products, sourceSection) {
        container.innerHTML = "";
        products.forEach((product) => {
          container.appendChild(createProductCard(product, sourceSection));
        });
      }

      function renderCollections() {
        const filtered =
          collectionsFilter === "all"
            ? ALL_PRODUCTS
            : ALL_PRODUCTS.filter((p) => p.category === collectionsFilter);
        renderCatalogGrid(collectionsGrid, filtered, "collections");
      }

      /* ------------------------------------------------------------------
         Dedicated Product Detail Page (PDP)
         ------------------------------------------------------------------ */
      function populateProductPage(product, sourceSection) {
        activeProduct = product;
        selectedQuantity = 0;
        currentImageIndex = 0;
        qtyValue.textContent = "0";

        pdpCompany.textContent = `${product.company} • ${product.categoryLabel}`;
        pdpTitle.textContent = product.title;
        pdpDescription.textContent = product.description;
        pdpPriceCurrent.textContent = formatCurrency(product.price);
        pdpDiscount.textContent = `${product.discount}%`;
        pdpDiscount.setAttribute("aria-label", `${product.discount} percent off`);
        pdpPriceOriginal.textContent = formatCurrency(product.originalPrice);
        pdpPriceOriginal.setAttribute(
          "aria-label",
          `Original price ${formatCurrency(product.originalPrice)}`
        );

        const backTarget = sourceSection || product.category || "collections";
        lastSection = backTarget;
        pdpBackLabel.textContent = `Back to ${capitalize(backTarget)}`;

        renderThumbnails(desktopThumbnails, updateActiveImage);
        renderThumbnails(lightboxThumbnails, updateActiveImage);
        updateActiveImage(0);
      }

      function openProductPage(productId, sourceSection, updateHash = true) {
        const product = getProductById(productId);
        populateProductPage(product, sourceSection);
        setActiveView("product", product.category);
        if (updateHash) {
          window.location.hash = `#product/${product.id}`;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        announce(`Viewing ${product.title}`);
      }

      /* ------------------------------------------------------------------
         Slide-in Navigation Drawer
         ------------------------------------------------------------------ */
      function openDrawer() {
        lastFocusedElement = document.activeElement;
        mobileDrawer.classList.add("is-open");
        drawerBackdrop.classList.add("is-open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        drawerBackdrop.setAttribute("aria-hidden", "false");
        menuOpenBtn.setAttribute("aria-expanded", "true");
        document.body.classList.add("no-scroll");
        menuCloseBtn.focus();
      }

      function closeDrawer() {
        mobileDrawer.classList.remove("is-open");
        drawerBackdrop.classList.remove("is-open");
        mobileDrawer.setAttribute("aria-hidden", "true");
        drawerBackdrop.setAttribute("aria-hidden", "true");
        menuOpenBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
          lastFocusedElement.focus();
        }
      }

      /* ------------------------------------------------------------------
         Multi-Item Cart Dropdown
         ------------------------------------------------------------------ */
      function getTotalCartCount() {
        return cartItems.reduce((sum, entry) => sum + entry.qty, 0);
      }

      function addToCart(productId, quantity) {
        const existing = cartItems.find((entry) => entry.id === productId);
        if (existing) {
          existing.qty += quantity;
        } else {
          cartItems.push({ id: productId, qty: quantity });
        }
        renderCart();
      }

      function renderCart() {
        const totalCount = getTotalCartCount();
        cartBadge.textContent = String(totalCount);
        cartBadge.classList.toggle("is-visible", totalCount > 0);
        cartToggleBtn.setAttribute(
          "aria-label",
          `Shopping cart, ${totalCount} ${totalCount === 1 ? "item" : "items"}`
        );

        if (cartItems.length === 0) {
          cartBody.innerHTML = `<p class="cart-empty-msg">Your cart is empty.</p>`;
          return;
        }

        let grandTotal = 0;
        const itemsHtml = cartItems
          .map((entry) => {
            const product = getProductById(entry.id);
            const subtotal = product.price * entry.qty;
            grandTotal += subtotal;
            return `
              <div class="cart-item">
                <img
                  src="${product.images[0].thumb}"
                  alt="${product.title}"
                  class="cart-item-thumb"
                  onerror="this.src='https://placehold.co/100x100/d96b14/ffffff?text=S'"
                />
                <div class="cart-item-details">
                  <p class="cart-item-title">${product.title} (${product.categoryLabel})</p>
                  <p>
                    <span>${formatCurrency(product.price)} x ${entry.qty}</span>
                    <span class="cart-item-total">${formatCurrency(subtotal)}</span>
                  </p>
                </div>
                <button
                  class="cart-delete-btn"
                  type="button"
                  data-remove-id="${product.id}"
                  aria-label="Remove ${product.title} from cart"
                >
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                    <path d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z" />
                  </svg>
                </button>
              </div>
            `;
          })
          .join("");

        cartBody.innerHTML = `
          <div class="cart-filled-content">
            <div class="cart-items-list">${itemsHtml}</div>
            <div class="cart-summary-row">
              <span>Total</span>
              <span>${formatCurrency(grandTotal)}</span>
            </div>
            <button id="checkout-btn" class="btn-primary" type="button">Checkout</button>
          </div>
        `;

        cartBody.querySelectorAll("[data-remove-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const removeId = btn.dataset.removeId;
            cartItems = cartItems.filter((entry) => entry.id !== removeId);
            renderCart();
            announce("Item removed from cart.");
            showToast("Item removed from cart");
          });
        });

        document.getElementById("checkout-btn").addEventListener("click", () => {
          showToast(`Proceeding to checkout (${totalCount} item${totalCount > 1 ? "s" : ""})`);
          announce("Proceeding to checkout");
        });
      }

      function toggleCart(forceState) {
        const isOpen =
          typeof forceState === "boolean"
            ? forceState
            : !cartDropdown.classList.contains("is-open");

        cartDropdown.classList.toggle("is-open", isOpen);
        cartDropdown.setAttribute("aria-hidden", isOpen ? "false" : "true");
        cartToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }

      /* ------------------------------------------------------------------
         Lightbox Modal
         ------------------------------------------------------------------ */
      function openLightbox() {
        // Lightbox is enabled on tablet & desktop viewports
        if (window.innerWidth < 768) return;
        lastFocusedElement = document.activeElement;
        updateActiveImage(currentImageIndex);
        lightboxOverlay.classList.add("is-open");
        lightboxOverlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        lightboxCloseBtn.focus();
      }

      function closeLightbox() {
        lightboxOverlay.classList.remove("is-open");
        lightboxOverlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
          lastFocusedElement.focus();
        }
      }

      /* ------------------------------------------------------------------
         Event Listeners
         ------------------------------------------------------------------ */
      // Drawer
      menuOpenBtn.addEventListener("click", () => {
        toggleCart(false);
        openDrawer();
      });
      menuCloseBtn.addEventListener("click", closeDrawer);
      drawerBackdrop.addEventListener("click", closeDrawer);

      // Cart
      cartToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleCart();
      });
      document.addEventListener("click", (e) => {
        if (
          cartDropdown.classList.contains("is-open") &&
          !cartDropdown.contains(e.target) &&
          !cartToggleBtn.contains(e.target)
        ) {
          toggleCart(false);
        }
      });

      // Quantity Controls
      qtyMinusBtn.addEventListener("click", () => {
        if (selectedQuantity > 0) {
          selectedQuantity -= 1;
          qtyValue.textContent = String(selectedQuantity);
          announce(`Quantity set to ${selectedQuantity}`);
        }
      });

      qtyPlusBtn.addEventListener("click", () => {
        selectedQuantity += 1;
        qtyValue.textContent = String(selectedQuantity);
        announce(`Quantity set to ${selectedQuantity}`);
      });

      addToCartBtn.addEventListener("click", () => {
        if (selectedQuantity === 0) {
          showToast("Please select a quantity first");
          announce("Please select a quantity greater than 0 before adding to cart.");
          return;
        }
        addToCart(activeProduct.id, selectedQuantity);
        selectedQuantity = 0;
        qtyValue.textContent = "0";
        showToast("Added to cart");
        announce(
          `${activeProduct.title} added to cart. Total items in cart: ${getTotalCartCount()}.`
        );
      });

      // PDP Back Button
      pdpBackBtn.addEventListener("click", () => {
        navigateTo(lastSection || "collections");
      });

      // Collections Filter Pills
      collectionsFilterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          collectionsFilter = btn.dataset.filter;
          collectionsFilterBar.querySelectorAll(".filter-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          renderCollections();
          announce(`Showing ${collectionsFilter} sneakers in Collections`);
        });
      });

      // Gallery Navigation
      mobilePrevBtn.addEventListener("click", () => updateActiveImage(currentImageIndex - 1));
      mobileNextBtn.addEventListener("click", () => updateActiveImage(currentImageIndex + 1));

      mainImageTrigger.addEventListener("click", openLightbox);
      lightboxCloseBtn.addEventListener("click", closeLightbox);
      lightboxPrevBtn.addEventListener("click", () => updateActiveImage(currentImageIndex - 1));
      lightboxNextBtn.addEventListener("click", () => updateActiveImage(currentImageIndex + 1));
      lightboxOverlay.addEventListener("click", (e) => {
        if (e.target === lightboxOverlay) {
          closeLightbox();
        }
      });

      // Keyboard Support
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          if (lightboxOverlay.classList.contains("is-open")) {
            closeLightbox();
          } else if (mobileDrawer.classList.contains("is-open")) {
            closeDrawer();
          } else if (cartDropdown.classList.contains("is-open")) {
            toggleCart(false);
            cartToggleBtn.focus();
          }
        }

        if (lightboxOverlay.classList.contains("is-open")) {
          if (e.key === "ArrowLeft") {
            updateActiveImage(currentImageIndex - 1);
          } else if (e.key === "ArrowRight") {
            updateActiveImage(currentImageIndex + 1);
          }
        }
      });

      // Initialize
      renderCollections();
      renderCatalogGrid(menGrid, MEN_PRODUCTS, "men");
      renderCatalogGrid(womenGrid, WOMEN_PRODUCTS, "women");
      populateProductPage(WOMEN_PRODUCTS[0], "women");
      renderCart();

      /* ------------------------------------------------------------------
         SPA Hash Routing (Collections, Men, Women, Product, About, Contact)
         ------------------------------------------------------------------ */
      const allViews = document.querySelectorAll(".app-view");
      const routeLinks = document.querySelectorAll("[data-route]");

      function setActiveView(viewName, navHighlightRoute) {
        allViews.forEach((view) => {
          view.classList.toggle("is-active", view.dataset.view === viewName);
        });

        const highlight = navHighlightRoute || viewName;
        document.querySelectorAll(".desktop-nav-link").forEach((link) => {
          const active = link.dataset.route === highlight;
          link.classList.toggle("is-active", active);
          if (active) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }

      function navigateTo(route, updateHash = true) {
        if (route === "product") {
          openProductPage(activeProduct.id, lastSection, updateHash);
          return;
        }

        if (["collections", "men", "women"].includes(route)) {
          lastSection = route;
        }

        setActiveView(route, route);
        if (updateHash) {
          window.location.hash = `#${route}`;
        }
        closeDrawer();
        toggleCart(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        announce(`Navigated to ${route} page`);
      }

      function handleHashChange() {
        const rawHash = window.location.hash.replace(/^#/, "");
        if (!rawHash) {
          openProductPage(WOMEN_PRODUCTS[0].id, "women", false);
          return;
        }

        if (rawHash.startsWith("product/")) {
          const productId = rawHash.slice("product/".length);
          const product = getProductById(productId);
          openProductPage(product.id, lastSection || product.category, false);
          return;
        }

        const validRoutes = ["collections", "men", "women", "about", "contact"];
        if (validRoutes.includes(rawHash)) {
          navigateTo(rawHash, false);
        }
      }

      routeLinks.forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          const targetRoute = el.dataset.route;
          if (targetRoute) {
            navigateTo(targetRoute);
          }
        });
      });

      window.addEventListener("hashchange", handleHashChange);
      if (window.location.hash) {
        handleHashChange();
      }

      /* ------------------------------------------------------------------
         Contact Form Submission
         ------------------------------------------------------------------ */
      const contactForm = document.getElementById("contact-form");
      if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const nameInput = document.getElementById("contact-name");
          const emailInput = document.getElementById("contact-email");
          if (!nameInput.value.trim() || !emailInput.value.trim()) {
            showToast("Please fill out your name and email");
            return;
          }
          showToast("Message sent! We'll be in touch soon.");
          announce("Your message has been sent.");
          contactForm.reset();
        });
      }

      /* ------------------------------------------------------------------
         Interactive Design Showcase Bar Controls
         ------------------------------------------------------------------ */
      document.getElementById("preview-empty-cart").addEventListener("click", () => {
        cartItems = [];
        renderCart();
        toggleCart(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("preview-filled-cart").addEventListener("click", () => {
        cartItems = [{ id: WOMEN_PRODUCTS[0].id, qty: 3 }];
        renderCart();
        toggleCart(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("preview-lightbox").addEventListener("click", () => {
        openProductPage(activeProduct.id, lastSection);
        lastFocusedElement = document.activeElement;
        updateActiveImage(currentImageIndex);
        lightboxOverlay.classList.add("is-open");
        lightboxOverlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        lightboxCloseBtn.focus();
      });

      document.getElementById("preview-menu").addEventListener("click", () => {
        toggleCart(false);
        openDrawer();
      });
    })();