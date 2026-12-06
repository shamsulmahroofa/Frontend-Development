
/* =========================================
   GLOWCART BEAUTY STORE
   STEP 3: SEARCH, FILTER & SORT
========================================= */


// =========================================
// 01. SELECT HTML ELEMENTS
// =========================================

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

const searchCategory = document.getElementById("search-category");

const productGrid = document.getElementById("product-grid");

const productCards = Array.from(
    document.querySelectorAll(".product-card")
);

const categoryFilters = document.querySelectorAll(
    ".category-filter"
);

const priceFilters = document.querySelectorAll(
    'input[name="price-filter"]'
);

const ratingFilters = document.querySelectorAll(
    'input[name="rating-filter"]'
);

const stockFilter = document.getElementById("stock-filter");

const sortProducts = document.getElementById("sort-products");

const clearFiltersButton = document.getElementById("clear-filters");

const productTotal = document.getElementById("product-total");

const resultsMessage = document.getElementById("results-message");

const noProducts = document.getElementById("no-products");


// =========================================
// 02. PREPARE PRODUCT INFORMATION
// =========================================

const products = productCards.map((card, index) => {

    const name = card.querySelector("h4").textContent.trim();

    const category = card.dataset.category;

    const priceText = card.querySelector(".product-price").textContent;

    const price = Number(
    priceText.replace(/\D/g, "")
);

    const ratingElement = card.querySelector(".product-rating");

    const ratingText = ratingElement.textContent;

    const rating = (
        ratingText.match(/⭐/g) || []
    ).length;

    const stockText = card.querySelector(".stock-status").textContent;

    const inStock = stockText.toLowerCase().includes("in stock");

    return {
        card,
        index,
        name,
        category,
        price,
        rating,
        inStock
    };

});


// =========================================
// 03. GET SELECTED FILTER VALUES
// =========================================

function getSelectedCategories() {

    return Array.from(categoryFilters)
        .filter(filter => filter.checked)
        .map(filter => filter.value);

}


function getSelectedPrice() {

    const selected = document.querySelector(
        'input[name="price-filter"]:checked'
    );

    return selected ? selected.value : "all";

}


function getSelectedRating() {

    const selected = document.querySelector(
        'input[name="rating-filter"]:checked'
    );

    return selected ? Number(selected.value) : 0;

}


// =========================================
// 04. PRICE FILTER
// =========================================

function matchesPrice(price, range) {

    switch (range) {

        case "0-1000":
            return price < 1000;

        case "1000-3000":
            return price >= 1000 && price <= 3000;

        case "3000-5000":
            return price > 3000 && price < 5000;

        case "5000+":
            return price >= 5000;

        default:
            return true;

    }

}


// =========================================
// 05. PRODUCT FILTERING ENGINE
// =========================================

function filterProducts() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const dropdownCategory = searchCategory.value;

    const selectedCategories = getSelectedCategories();

    const selectedPrice = getSelectedPrice();

    const selectedRating = getSelectedRating();

    const onlyInStock = stockFilter.checked;


    // Filter each product

    let filteredProducts = products.filter(product => {

        // Search by product name or category

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);


        // Category dropdown

        const matchesDropdown =
            dropdownCategory === "all" ||
            product.category === dropdownCategory;


        // Sidebar category filters

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);


        // Price filter

        const matchesPriceRange =
            matchesPrice(product.price, selectedPrice);


        // Customer rating filter

        const matchesRating =
            product.rating >= selectedRating;


        // Availability filter

        const matchesStock =
            !onlyInStock || product.inStock;


        return (
            matchesSearch &&
            matchesDropdown &&
            matchesCategory &&
            matchesPriceRange &&
            matchesRating &&
            matchesStock
        );

    });


    // Apply sorting

    filteredProducts = sortProductList(filteredProducts);


    // Update product display

    displayProducts(filteredProducts);

}


// =========================================
// 06. SORT PRODUCTS
// =========================================

function sortProductList(productList) {

    const sortValue = sortProducts.value;

    const sorted = [...productList];

    switch (sortValue) {

        case "price-low":

            sorted.sort((a, b) => a.price - b.price);

            break;


        case "price-high":

            sorted.sort((a, b) => b.price - a.price);

            break;


        case "rating":

            sorted.sort((a, b) => {

                return (
                    b.rating - a.rating ||
                    a.index - b.index
                );

            });

            break;


        case "featured":

            sorted.sort((a, b) => a.index - b.index);

            break;

    }

    return sorted;

}


// =========================================
// 07. DISPLAY FILTERED PRODUCTS
// =========================================

function displayProducts(productList) {

    // Hide all products initially

    products.forEach(product => {

        product.card.hidden = true;

    });


    // Show matching products in sorted order

    productList.forEach(product => {

        product.card.hidden = false;

        productGrid.appendChild(product.card);

    });


    // Update product count

    const count = productList.length;

    productTotal.textContent =
        `${count} ${count === 1 ? "Product" : "Products"}`;


    // Update result message

    resultsMessage.textContent = count === 0
        ? "No matching products found."
        : `Showing ${count} of ${products.length} beauty products`;


    // Show or hide empty state

    noProducts.hidden = count !== 0;

}


// =========================================
// 08. SEARCH FORM
// =========================================

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    filterProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// Live search while typing

searchInput.addEventListener("input", filterProducts);


// Search category dropdown

searchCategory.addEventListener("change", filterProducts);


// =========================================
// 09. CATEGORY FILTER EVENTS
// =========================================

categoryFilters.forEach(filter => {

    filter.addEventListener("change", filterProducts);

});


// =========================================
// 10. PRICE FILTER EVENTS
// =========================================

priceFilters.forEach(filter => {

    filter.addEventListener("change", filterProducts);

});


// =========================================
// 11. RATING FILTER EVENTS
// =========================================

ratingFilters.forEach(filter => {

    filter.addEventListener("change", filterProducts);

});


// =========================================
// 12. AVAILABILITY FILTER
// =========================================

stockFilter.addEventListener("change", filterProducts);


// =========================================
// 13. SORTING EVENT
// =========================================

sortProducts.addEventListener("change", filterProducts);


// =========================================
// 14. CLEAR ALL FILTERS
// =========================================

clearFiltersButton.addEventListener("click", function() {

    // Clear search

    searchInput.value = "";


    // Reset dropdown

    searchCategory.value = "all";


    // Uncheck categories

    categoryFilters.forEach(filter => {

        filter.checked = false;

    });


    // Reset price filter

    document.querySelector(
        'input[name="price-filter"][value="all"]'
    ).checked = true;


    // Reset rating filter

    document.querySelector(
        'input[name="rating-filter"][value="0"]'
    ).checked = true;


    // Reset availability

    stockFilter.checked = false;


    // Reset sorting

    sortProducts.value = "featured";


    // Refresh products

    filterProducts();

});


// =========================================
// 15. WISHLIST FUNCTIONALITY
// =========================================

document.querySelectorAll(".wishlist-button").forEach(button => {

    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", function() {

        const icon = this.querySelector("i");

        const isFavourite =
            this.classList.toggle("favourite");

        this.setAttribute(
            "aria-pressed",
            String(isFavourite)
        );

        if (isFavourite) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            this.style.color = "#e83e76";

            this.style.borderColor = "#e83e76";

        } else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

            this.style.color = "";

            this.style.borderColor = "";

        }

    });

});


// =========================================
// 16. CATEGORY NAVIGATION
// =========================================

const navigationLinks = document.querySelectorAll(
    ".nav-container a"
);

navigationLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        const text = this.textContent.trim().toLowerCase();

        const category = {

            "skincare": "skincare",
            "makeup": "makeup",
            "haircare": "haircare",
            "fragrance": "fragrance"

        };


        if (text === "special offers") {

            return;

        }


        event.preventDefault();


        // Reset previous category filters

        categoryFilters.forEach(filter => {

            filter.checked = false;

        });


        searchCategory.value = "all";

        searchInput.value = "";


        if (category[text]) {

            const selectedFilter = Array.from(categoryFilters)
                .find(filter => filter.value === category[text]);

            if (selectedFilter) {

                selectedFilter.checked = true;

            }

        }


        if (text === "best sellers") {

            sortProducts.value = "rating";

        } else {

            sortProducts.value = "featured";

        }


        if (text === "all products") {

            clearFiltersButton.click();

        } else {

            filterProducts();

        }


        document.getElementById("products").scrollIntoView({

            behavior: "smooth"

        });

    });

});


// =========================================
// 17. INITIALIZE STORE
// =========================================

filterProducts();

console.log("GlowCart initialized successfully!");

console.log(`Total products: ${products.length}`);

/* =========================================
   GLOWCART - STEP 4
   COMPLETE SHOPPING CART SYSTEM
========================================= */


// =========================================
// 01. CART ELEMENTS
// =========================================

const cartCount = document.getElementById("cart-count");

const cartItemsContainer = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-button");


// =========================================
// 02. LOAD SAVED CART
// =========================================

function loadSavedCart() {

    try {

        const savedCart = localStorage.getItem("glowcart-cart");

        const parsedCart = savedCart
            ? JSON.parse(savedCart)
            : [];

        if (!Array.isArray(parsedCart)) {
            return [];
        }

        return parsedCart.filter(item =>
            Number.isInteger(item.id) &&
            products[item.id] &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );

    } catch (error) {

        console.error("Unable to load saved cart:", error);

        return [];

    }

}


let cart = loadSavedCart();


// =========================================
// 03. SAVE CART TO LOCAL STORAGE
// =========================================

function saveCart() {

    localStorage.setItem(
        "glowcart-cart",
        JSON.stringify(cart)
    );

}


// =========================================
// 04. ADD PRODUCT TO CART
// =========================================

function addToCart(productId) {

    const product = products[productId];

    if (!product) {
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            quantity: 1
        });

    }

    saveCart();

    renderCart();

    showCartMessage(`${product.name} added to your cart!`);

}


// =========================================
// 05. ADD TO CART BUTTON EVENTS
// =========================================

productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart-button");

    if (!button) {
        return;
    }

    const productCard = button.closest(".product-card");

    const productId = products.findIndex(
        product => product.card === productCard
    );

    if (productId === -1) {
        return;
    }

    addToCart(productId);

});


// =========================================
// 06. UPDATE PRODUCT QUANTITY
// =========================================

function updateQuantity(productId, change) {

    const item = cart.find(
        item => item.id === productId
    );

    if (!item) {
        return;
    }

    item.quantity += change;

    // Remove item if quantity reaches zero

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    saveCart();

    renderCart();

}


// =========================================
// 07. REMOVE PRODUCT FROM CART
// =========================================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart();

    renderCart();

}


// =========================================
// 08. CREATE CART ELEMENT
// =========================================

function createCartElement(tag, className, text = "") {

    const element = document.createElement(tag);

    element.className = className;

    element.textContent = text;

    return element;

}


// =========================================
// 09. DISPLAY CART ITEMS
// =========================================

function renderCart() {

    cartItemsContainer.innerHTML = "";


    // Calculate total quantity

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );


    // Calculate subtotal

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );


    // Update header counter

    cartCount.textContent = totalQuantity;


    // Update cart total

    cartTotal.textContent =
        `Rs. ${subtotal.toLocaleString("en-LK")}`;


    // Update checkout button

    checkoutButton.disabled = cart.length === 0;


    // Empty cart message

    if (cart.length === 0) {

        const emptyMessage = createCartElement(
            "p",
            "empty-cart",
            "Your shopping cart is currently empty. Start shopping!"
        );

        cartItemsContainer.appendChild(emptyMessage);

        return;

    }


    // Create each cart item

    cart.forEach(item => {

        const product = products[item.id];

        if (!product) {
            return;
        }


        // Main cart row

        const cartItem = createCartElement(
            "div",
            "cart-item"
        );

        cartItem.dataset.productId = item.id;


        // Product image

        const imageContainer = createCartElement(
            "div",
            "cart-item-image"
        );

        const productImage = product.card.querySelector(
            ".product-image-placeholder img"
        );

        if (productImage) {

            const image = document.createElement("img");

            image.src = productImage.src;

            image.alt = item.name;

            imageContainer.appendChild(image);

        } else {

            imageContainer.textContent = "🛍️";

        }


        // Product details

        const details = createCartElement(
            "div",
            "cart-item-details"
        );

        const name = createCartElement(
            "h4",
            "cart-item-name",
            item.name
        );

        const price = createCartElement(
            "p",
            "cart-item-price",
            `Rs. ${item.price.toLocaleString("en-LK")}`
        );

        details.append(name, price);


        // Quantity controls

        const quantityControls = createCartElement(
            "div",
            "quantity-controls"
        );

        const decreaseButton = createCartElement(
            "button",
            "quantity-button",
            "−"
        );

        decreaseButton.type = "button";

        decreaseButton.dataset.action = "decrease";

        decreaseButton.setAttribute(
            "aria-label",
            "Decrease quantity"
        );


        const quantity = createCartElement(
            "span",
            "quantity-value",
            String(item.quantity)
        );


        const increaseButton = createCartElement(
            "button",
            "quantity-button",
            "+"
        );

        increaseButton.type = "button";

        increaseButton.dataset.action = "increase";

        increaseButton.setAttribute(
            "aria-label",
            "Increase quantity"
        );


        quantityControls.append(
            decreaseButton,
            quantity,
            increaseButton
        );


        // Item subtotal

        const itemSubtotal = createCartElement(
            "strong",
            "cart-item-subtotal",
            `Rs. ${(item.price * item.quantity).toLocaleString("en-LK")}`
        );


        // Remove button

        const removeButton = createCartElement(
            "button",
            "remove-cart-item",
            "Remove"
        );

        removeButton.type = "button";

        removeButton.dataset.action = "remove";


        // Add everything to the row

        cartItem.append(
            imageContainer,
            details,
            quantityControls,
            itemSubtotal,
            removeButton
        );


        cartItemsContainer.appendChild(cartItem);

    });

}


// =========================================
// 10. CART BUTTON EVENTS
// =========================================

cartItemsContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const cartItem = button.closest(".cart-item");

    const productId = Number(cartItem.dataset.productId);

    const action = button.dataset.action;


    if (action === "increase") {

        updateQuantity(productId, 1);

    }

    else if (action === "decrease") {

        updateQuantity(productId, -1);

    }

    else if (action === "remove") {

        removeFromCart(productId);

    }

});


// =========================================
// 11. CART NOTIFICATION
// =========================================

function showCartMessage(message) {

    let notification = document.getElementById(
        "cart-notification"
    );

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "cart-notification";

        notification.className = "cart-notification";

        notification.setAttribute("role", "status");

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.hideTimer);

    notification.hideTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}

/* =========================================
   STEP 5 - PRODUCT DETAILS MODAL
========================================= */


// Modal elements

const productModal = document.getElementById("product-modal");

const closeProductModal = document.getElementById(
    "close-product-modal"
);

const modalProductImage = document.getElementById(
    "modal-product-image"
);

const modalCategory = document.getElementById(
    "modal-category"
);

const modalProductName = document.getElementById(
    "modal-product-name"
);

const modalRating = document.getElementById(
    "modal-rating"
);

const modalPrice = document.getElementById(
    "modal-price"
);

const modalDescription = document.getElementById(
    "modal-description"
);

const modalAddCart = document.getElementById(
    "modal-add-cart"
);

let selectedProductId = null;


// Product descriptions

const productDescriptions = {

    skincare:
        "Discover everyday skincare essentials designed to help cleanse, hydrate and care for your skin.",

    makeup:
        "Explore beauty essentials designed to enhance your everyday look with style and confidence.",

    haircare:
        "Give your hair the care it deserves with products designed for cleansing, nourishment and conditioning.",

    fragrance:
        "Discover beautiful fragrances that add a special touch to your everyday routine."

};


// Open product details

function openProductDetails(product) {

    selectedProductId = product.index;

    modalProductName.textContent = product.name;

    modalCategory.textContent =
        product.category.toUpperCase();

    modalPrice.textContent =
        `Rs. ${product.price.toLocaleString("en-LK")}`;

    modalRating.textContent =
        product.card.querySelector(".product-rating").textContent;

    modalDescription.textContent =
        productDescriptions[product.category] ||
        "Explore this beauty product from GlowCart.";

    modalProductImage.innerHTML = "";

    const originalImage = product.card.querySelector(
        ".product-image-placeholder img"
    );

    if (originalImage) {

        const image = document.createElement("img");

        image.src = originalImage.src;

        image.alt = product.name;

        modalProductImage.appendChild(image);

    } else {

        modalProductImage.textContent = "🛍️";

    }

    productModal.hidden = false;

}


// Close product details

function closeProductDetails() {

    productModal.hidden = true;

    selectedProductId = null;

}


closeProductModal.addEventListener(
    "click",
    closeProductDetails
);


productModal.addEventListener("click", function(event) {

    if (event.target === productModal) {

        closeProductDetails();

    }

});


// Open details when clicking image or product name

productGrid.addEventListener("click", function(event) {

    if (
        event.target.closest("button") ||
        event.target.closest("a")
    ) {
        return;
    }

    const productCard = event.target.closest(".product-card");

    if (!productCard) {
        return;
    }

    const product = products.find(
        item => item.card === productCard
    );

    if (product) {

        openProductDetails(product);

    }

});


// Add product from details popup

modalAddCart.addEventListener("click", function() {

    if (selectedProductId === null) {
        return;
    }

    addToCart(selectedProductId);

    closeProductDetails();

});


// =========================================
// CHECKOUT MODAL
// =========================================

const checkoutModal = document.getElementById(
    "checkout-modal"
);

const closeCheckoutModal = document.getElementById(
    "close-checkout-modal"
);

const checkoutForm = document.getElementById(
    "checkout-form"
);

const checkoutOrderItems = document.getElementById(
    "checkout-order-items"
);

const checkoutFinalTotal = document.getElementById(
    "checkout-final-total"
);


// Display checkout summary

function renderCheckoutSummary() {

    checkoutOrderItems.innerHTML = "";

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cart.forEach(item => {

        const line = document.createElement("div");

        line.className = "checkout-order-line";

        const name = document.createElement("span");

        name.textContent =
            `${item.name} × ${item.quantity}`;

        const price = document.createElement("strong");

        price.textContent =
            `Rs. ${(item.price * item.quantity).toLocaleString("en-LK")}`;

        line.append(name, price);

        checkoutOrderItems.appendChild(line);

    });

    checkoutFinalTotal.textContent =
        `Rs. ${subtotal.toLocaleString("en-LK")}`;

}


// Open checkout

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        showCartMessage("Your cart is empty!");

        return;

    }

    renderCheckoutSummary();

    checkoutModal.hidden = false;

});


// Close checkout

function closeCheckout() {

    checkoutModal.hidden = true;

}


closeCheckoutModal.addEventListener(
    "click",
    closeCheckout
);


checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {

        closeCheckout();

    }

});


// =========================================
// PLACE DEMO ORDER
// =========================================

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        closeCheckout();

        return;

    }

    // Check form validity

    if (!checkoutForm.reportValidity()) {

        return;

    }


    const customerName =
        document.getElementById("customer-name").value.trim();

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );


    // Show confirmation

    alert(
        `Thank you, ${customerName}!\n\n` +
        `Your GlowCart demo order has been placed successfully.\n\n` +
        `Order Total: Rs. ${subtotal.toLocaleString("en-LK")}\n\n` +
        `This is a demonstration only. No actual payment or delivery has been processed.`
    );


    // Clear cart

    cart = [];

    saveCart();

    renderCart();


    // Reset form and close modal

    checkoutForm.reset();

    closeCheckout();

    showCartMessage("Demo order completed successfully!");

});


// =========================================
// CLOSE MODALS WITH ESCAPE KEY
// =========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeProductDetails();

        closeCheckout();

    }

});


// =========================================
// 13. INITIALIZE SHOPPING CART
// =========================================

renderCart();

console.log("GlowCart Shopping Cart Ready!");

