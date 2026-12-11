/**
 * Jeys Coffee - Interactive Menu, Pickup Order & Table Booking
 * Zero inline handlers; all DOM events bound cleanly on load.
 */

document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. MENU & HERO SLIDER DATA
  // =========================================
  const heroSlides = [
    {
      kicker: "SINGLE-ORIGIN MINDANAO BEANS & UJI MATCHA",
      title: "Coffee & Matcha from the Best Plantations",
      ctaText: "Order Pickup",
      ctaLink: "#bestsellers",
      className: ""
    },
    {
      kicker: "FIRST-HARVEST KYOTO MATCHA",
      title: "Hand-Whisked Ceremonial Uji Matcha Lattes",
      ctaText: "View Matcha Menu",
      ctaLink: "#bestsellers",
      className: "slide-2"
    },
    {
      kicker: "MORNING BAKERY & STUDY LOUNGE",
      title: "Warm Butter Croissants & Tablea Mocha",
      ctaText: "Book a Table",
      ctaLink: "#reserve",
      className: "slide-3"
    }
  ];

  const drinkMenu = [
    {
      id: "cof-moka",
      name: "Jeys Tablea Mocha",
      subtitle: "Single-Origin Cacao & Espresso",
      price: 180,
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "mat-uji",
      name: "Ceremonial Uji Matcha Latte",
      subtitle: "First-Harvest Kyoto Matcha & Fresh Milk",
      price: 280,
      image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "mat-berry",
      name: "Iced Strawberry Matcha",
      subtitle: "House Berry Compote, Oat Milk & Uji Matcha",
      price: 230,
      image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cof-latte",
      name: "Jeys Spanish Latte",
      subtitle: "Velvety Condensed Milk & Double Shot",
      price: 195,
      image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cof-americano",
      name: "Jeys Pour-Over",
      subtitle: "Washed Arabica • Citrus & Brown Sugar",
      price: 140,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cof-flatwhite",
      name: "Oat Flat White",
      subtitle: "Micro-Foamed Oat Milk & Ristretto",
      price: 180,
      image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "mat-dirty",
      name: "Dirty Matcha Espresso",
      subtitle: "Uji Matcha Layered with Double Ristretto",
      price: 250,
      image: "https://images.unsplash.com/photo-1582785513054-8d1bf9d69c1a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cof-coldbrew",
      name: "18-Hour Citrus Cold Brew",
      subtitle: "Steeped Mt. Apo Beans & Dried Orange",
      price: 180,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const pastryMenu = [
    {
      id: "pas-croissant",
      name: "Cultured Butter Croissant",
      subtitle: "27-Layer French Pastry",
      price: 95,
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "pas-pain",
      name: "Pain au Chocolat",
      subtitle: "72% Dark Davao Chocolate Batons",
      price: 115,
      image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "pas-cinnamon",
      name: "Cardamom Brioche Roll",
      subtitle: "Brown Butter Glaze",
      price: 110,
      image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "pas-cheesecake",
      name: "Burnt Basque Cheesecake",
      subtitle: "Caramelized Top • Creamy Center",
      price: 165,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"
    }
  ];

  let currentSlide = 0;
  let cart = [];

  // =========================================
  // 2. HERO SLIDER CONTROLS
  // =========================================
  const heroWrapper = document.getElementById("home");
  const heroKicker = document.getElementById("heroKicker");
  const heroTitle = document.getElementById("heroTitle");
  const heroCta = document.getElementById("heroCta");

  function showSlide(index) {
    currentSlide = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[currentSlide];

    heroWrapper.classList.remove("slide-2", "slide-3");
    if (slide.className) {
      heroWrapper.classList.add(slide.className);
    }

    heroKicker.textContent = slide.kicker;
    heroTitle.textContent = slide.title;
    heroCta.textContent = slide.ctaText;
    heroCta.href = slide.ctaLink;
  }

  document.getElementById("prevSlide").addEventListener("click", () => showSlide(currentSlide - 1));
  document.getElementById("nextSlide").addEventListener("click", () => showSlide(currentSlide + 1));

  // =========================================
  // 3. RENDER MENU CARDS
  // =========================================
  const coffeeGrid = document.getElementById("coffeeGrid");
  const pastryGrid = document.getElementById("pastryGrid");

  function renderCatalog(items, targetGrid) {
    targetGrid.innerHTML = "";

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="card-image-box">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <button type="button" class="quick-add-btn" data-id="${item.id}">+ Add to Order</button>
        </div>
        <div class="card-meta">
          <div>
            <div class="stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <h3 class="card-title">${item.name}</h3>
            <p class="card-subtitle">${item.subtitle}</p>
          </div>
          <span class="card-price">&#8369;${item.price}</span>
        </div>
      `;
      targetGrid.appendChild(card);
    });
  }

  renderCatalog(drinkMenu, coffeeGrid);
  renderCatalog(pastryMenu, pastryGrid);

  // =========================================
  // 4. SEARCH FILTER & MOBILE NAV
  // =========================================
  const searchToggle = document.getElementById("searchToggle");
  const searchDrawer = document.getElementById("searchDrawer");
  const catalogSearch = document.getElementById("catalogSearch");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");

  searchToggle.addEventListener("click", () => {
    searchDrawer.hidden = !searchDrawer.hidden;
    if (!searchDrawer.hidden) catalogSearch.focus();
  });

  catalogSearch.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase().trim();
    const filteredDrinks = drinkMenu.filter(
      (item) => item.name.toLowerCase().includes(query) || item.subtitle.toLowerCase().includes(query)
    );
    const filteredPastries = pastryMenu.filter(
      (item) => item.name.toLowerCase().includes(query) || item.subtitle.toLowerCase().includes(query)
    );
    renderCatalog(filteredDrinks, coffeeGrid);
    renderCatalog(filteredPastries, pastryGrid);
  });

  mobileMenuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  // =========================================
  // 5. PICKUP ORDER BAG & CHECKOUT LOGIC
  // =========================================
  const cartDrawer = document.getElementById("cartDrawer");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const drawerTotal = document.getElementById("drawerTotal");
  const cartItemsList = document.getElementById("cartItemsList");
  const checkoutReceipt = document.getElementById("checkoutReceipt");
  const checkoutError = document.getElementById("checkoutError");
  const pickupNameInput = document.getElementById("pickupName");
  const pickupWindowSelect = document.getElementById("pickupWindow");

  function updateCartUI() {
    const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);
    cartCount.textContent = cart.length;
    cartTotal.textContent = `\u20B1${totalAmount.toFixed(2)}`;
    drawerTotal.textContent = `\u20B1${totalAmount.toFixed(2)}`;

    cartItemsList.innerHTML = "";
    if (cart.length === 0) {
      cartItemsList.innerHTML = `<li class="empty-cart">Your order bag is empty.</li>`;
      return;
    }

    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${item.name}</span>
        <div>
          <strong>&#8369;${item.price}</strong>
          <button type="button" class="remove-item-btn" data-index="${index}">Remove</button>
        </div>
      `;
      cartItemsList.appendChild(li);
    });
  }

  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("quick-add-btn")) {
      const btn = event.target;
      const id = btn.dataset.id;
      const allItems = [...drinkMenu, ...pastryMenu];
      const found = allItems.find((item) => item.id === id);

      if (found) {
        cart.push(found);
        updateCartUI();
        checkoutError.textContent = "";
        checkoutReceipt.hidden = true;

        btn.textContent = "Added!";
        setTimeout(() => {
          btn.textContent = "+ Add to Order";
        }, 700);
      }
    }

    if (event.target.classList.contains("remove-item-btn")) {
      const idx = Number(event.target.dataset.index);
      cart.splice(idx, 1);
      updateCartUI();
    }
  });

  document.getElementById("cartToggle").addEventListener("click", () => {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  });

  document.getElementById("closeCart").addEventListener("click", () => {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    checkoutError.textContent = "";

    if (cart.length === 0) {
      checkoutError.textContent = "Please add at least one drink or pastry first.";
      return;
    }

    const customerName = pickupNameInput.value.trim();
    if (customerName.length < 2) {
      checkoutError.textContent = "Please enter your name for the cup label.";
      pickupNameInput.focus();
      return;
    }

    const pickupWindow = pickupWindowSelect.value;
    const itemCount = cart.length;
    const totalPaid = cart.reduce((sum, item) => sum + item.price, 0);
    const orderNumber = `JEYS-${Math.floor(100 + Math.random() * 900)}`;

    checkoutReceipt.hidden = false;
    checkoutReceipt.innerHTML = `
      <strong>Pickup Order #${orderNumber} Confirmed</strong>
      Name: ${customerName}<br>
      Items: ${itemCount} item(s) &bull; Total: &#8369;${totalPaid.toFixed(2)}<br>
      Ready: ${pickupWindow} at Jeys Coffee Counter
    `;

    cart = [];
    pickupNameInput.value = "";
    updateCartUI();
  });

  // =========================================
  // 6. TABLE RESERVATION VALIDATION
  // =========================================
  const tableForm = document.getElementById("tableForm");
  tableForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const guestName = document.getElementById("guestName").value.trim();
    const seatingChoice = document.getElementById("seatingChoice").value;
    const arrivalInput = document.getElementById("arrivalInput").value;

    const nameErr = document.getElementById("nameErr");
    const timeErr = document.getElementById("timeErr");
    const tableStatus = document.getElementById("tableStatus");

    nameErr.textContent = "";
    timeErr.textContent = "";
    tableStatus.textContent = "";

    let valid = true;
    if (guestName.length < 2) {
      nameErr.textContent = "Please enter your name.";
      valid = false;
    }
    if (!arrivalInput) {
      timeErr.textContent = "Please select your reservation time.";
      valid = false;
    }

    if (!valid) return;

    tableStatus.textContent = `Confirmed! ${seatingChoice} reserved at Jeys Coffee for ${guestName} at ${arrivalInput}.`;
    tableForm.reset();
  });
});