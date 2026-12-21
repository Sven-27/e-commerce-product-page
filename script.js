(function () {
      "use strict";

      /* ------------------------------------------------------------------
         Product Data & Gallery Images
         ------------------------------------------------------------------ */
      const PRODUCT = {
        id: "fall-limited-edition-sneakers",
        title: "Fall Limited Edition Sneakers",
        price: 125.0,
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
      };

      /* ------------------------------------------------------------------
         State
         ------------------------------------------------------------------ */
      let currentImageIndex = 0;
      let selectedQuantity = 0;
      let cartQuantity = 0;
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

      /* ------------------------------------------------------------------
         Gallery & Thumbnails
         ------------------------------------------------------------------ */
      function renderThumbnails(container, onSelect) {
        container.innerHTML = "";
        PRODUCT.images.forEach((img, index) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "thumb-btn";
          btn.setAttribute("aria-label", `View image ${index + 1} of ${PRODUCT.images.length}`);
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
        const total = PRODUCT.images.length;
        currentImageIndex = (index + total) % total;
        const activeImg = PRODUCT.images[currentImageIndex];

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
         Cart Dropdown
         ------------------------------------------------------------------ */
      function renderCart() {
        cartBadge.textContent = String(cartQuantity);
        cartBadge.classList.toggle("is-visible", cartQuantity > 0);
        cartToggleBtn.setAttribute(
          "aria-label",
          `Shopping cart, ${cartQuantity} ${cartQuantity === 1 ? "item" : "items"}`
        );

        if (cartQuantity === 0) {
          cartBody.innerHTML = `<p class="cart-empty-msg">Your cart is empty.</p>`;
          return;
        }

        const total = PRODUCT.price * cartQuantity;
        cartBody.innerHTML = `
          <div class="cart-filled-content">
            <div class="cart-item">
              <img
                src="${PRODUCT.images[0].thumb}"
                alt="${PRODUCT.title}"
                class="cart-item-thumb"
                onerror="this.src='https://placehold.co/100x100/d96b14/ffffff?text=S'"
              />
              <div class="cart-item-details">
                <p class="cart-item-title">${PRODUCT.title}</p>
                <p>
                  <span>${formatCurrency(PRODUCT.price)} x ${cartQuantity}</span>
                  <span class="cart-item-total">${formatCurrency(total)}</span>
                </p>
              </div>
              <button
                id="cart-delete-btn"
                class="cart-delete-btn"
                type="button"
                aria-label="Remove ${PRODUCT.title} from cart"
              >
                <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                  <path d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z" />
                </svg>
              </button>
            </div>
            <button id="checkout-btn" class="btn-primary" type="button">Checkout</button>
          </div>
        `;

        document.getElementById("cart-delete-btn").addEventListener("click", () => {
          cartQuantity = 0;
          renderCart();
          announce("Cart cleared.");
          showToast("Item removed from cart");
        });

        document.getElementById("checkout-btn").addEventListener("click", () => {
          showToast(`Proceeding to checkout (${cartQuantity} item${cartQuantity > 1 ? "s" : ""})`);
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
        cartQuantity += selectedQuantity;
        selectedQuantity = 0;
        qtyValue.textContent = "0";
        renderCart();
        showToast("Added to cart");
        announce(`${PRODUCT.title} added to cart. Total items in cart: ${cartQuantity}.`);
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
      renderThumbnails(desktopThumbnails, updateActiveImage);
      renderThumbnails(lightboxThumbnails, updateActiveImage);
      updateActiveImage(0);
      renderCart();

      /* ------------------------------------------------------------------
         SPA Routing (Collections, Men, Women, About, Contact)
         ------------------------------------------------------------------ */
      const allViews = document.querySelectorAll(".app-view");
      const routeLinks = document.querySelectorAll("[data-route]");

      function navigateTo(route) {
        allViews.forEach((view) => {
          view.classList.toggle("is-active", view.dataset.view === route);
        });

        document.querySelectorAll(".desktop-nav-link").forEach((link) => {
          const active = link.dataset.route === route;
          link.classList.toggle("is-active", active);
          if (active) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });

        closeDrawer();
        toggleCart(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        announce(`Navigated to ${route} page`);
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
        cartQuantity = 0;
        renderCart();
        toggleCart(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("preview-filled-cart").addEventListener("click", () => {
        cartQuantity = 3;
        renderCart();
        toggleCart(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("preview-lightbox").addEventListener("click", () => {
        navigateTo("women");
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