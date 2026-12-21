




const PRODUCTS_SEED = [
    {
        id: "p1",
        name: "Aura Solitaire Diamond Ring",
        price: 890000,
        rating: 4.9,
        reviews: 124,
        category: "Rings",
        materials: ["18K White Gold", "0.8ct Round Brilliant Diamond"],
        isDiamond: true,
        isGold: true,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80",
        description: "An iconic solitaire engagement ring showcasing a brilliant round-cut diamond, held in place by a refined six-prong setting of 18K white gold.",
        tag: "Best Seller",
        stock: 5
    },
    {
        id: "p2",
        name: "Lumiere Rose Gold Band",
        price: 400000,
        rating: 4.8,
        reviews: 86,
        category: "Rings",
        materials: ["18K Rose Gold", "0.15ct Pavé Diamonds"],
        isDiamond: true,
        isGold: true,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format&fit=crop&q=80",
        description: "A delicate, hand-polished band in 18K rose gold, inset with a half-circle of brilliant pavé-set diamonds for understated elegance.",
        tag: "New",
        stock: 12
    },
    {
        id: "p3",
        name: "Empress Emerald Choker",
        price: 3500000,
        rating: 5.0,
        reviews: 42,
        category: "Necklaces",
        materials: ["Platinum", "2.5ct Zambian Emerald", "1.2ct Pear Diamonds"],
        isDiamond: true,
        isGold: false,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
        description: "A breathtaking platinum choker centering an exquisite Zambian emerald, surrounded by a crown of pear-shaped brilliant diamonds.",
        tag: "Royal Collection",
        stock: 3
    },
    {
        id: "p4",
        name: "Elysian Golden Pendant",
        price: 670000,
        rating: 4.7,
        reviews: 95,
        category: "Necklaces",
        materials: ["24K Yellow Gold", "VVS1 Accent Diamond"],
        isDiamond: true,
        isGold: true,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1611085583191-a3b1a3a2c42e?w=600&auto=format&fit=crop&q=80",
        description: "An elegant, heavy yellow gold medallion detailing celestial engravings, complete with an accent diamond center.",
        tag: "Classic",
        stock: 8
    },
    {
        id: "p5",
        name: "Celestial Drop Earrings",
        price: 1650000,
        rating: 4.9,
        reviews: 64,
        category: "Earrings",
        materials: ["18K White Gold", "1.5ct Emerald-Cut Diamonds"],
        isDiamond: true,
        isGold: true,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&auto=format&fit=crop&q=80",
        description: "Stunning white gold drops designed to catch the light from every angle, featuring two perfectly matched emerald-cut diamonds.",
        tag: "Trending",
        stock: 15
    },
    {
        id: "p6",
        name: "Classic Gold Hoop Earrings",
        price: 235000,
        rating: 4.6,
        reviews: 112,
        category: "Earrings",
        materials: ["18K Yellow Gold"],
        isDiamond: false,
        isGold: true,
        isBridal: false,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80",
        description: "Indispensable luxury staples. Highly polished, thick tubular gold hoops handcrafted in Italy with a secure latch lock.",
        tag: "Essential",
        stock: 25
    },
    {
        id: "p7",
        name: "Majestic Diamond Tennis Bracelet",
        price: 2000000,
        rating: 4.9,
        reviews: 78,
        category: "Bracelets",
        materials: ["Platinum", "4.0ct Round Brilliant Diamonds"],
        isDiamond: true,
        isGold: false,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80",
        description: "A continuous loop of fire and brilliance. This tennis bracelet features individually set round diamonds in a flexible platinum track.",
        tag: "Masterpiece",
        stock: 2
    },
    {
        id: "p8",
        name: "Infinity Gold Bangle",
        price: 530000,
        rating: 4.7,
        reviews: 53,
        category: "Bracelets",
        materials: ["18K Yellow Gold", "0.08ct Micro-Pavé Diamonds"],
        isDiamond: true,
        isGold: true,
        isBridal: false,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&auto=format&fit=crop&q=80",
        description: "A sleek yellow gold structured bangle with an interlocking infinity motif studded with micro-pavé diamonds.",
        tag: "Classic",
        stock: 14
    },
    {
        id: "p9",
        name: "Chronos Royal Gold Watch",
        price: 6800000,
        rating: 4.9,
        reviews: 31,
        category: "Watches",
        materials: ["18K Yellow Gold", "Sapphire Crystal", "Swiss Automatic Movement"],
        isDiamond: false,
        isGold: true,
        isBridal: false,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop&q=80",
        description: "An ultimate expression of prestige. Featuring an automatic Swiss movement, sunburst gold dial, and solid gold link bracelet.",
        tag: "Exclusive",
        stock: 4
    },
    {
        id: "p10",
        name: "Monarch Diamond Watch",
        price: 9500000,
        rating: 5.0,
        reviews: 18,
        category: "Watches",
        materials: ["White Gold", "Diamond-Pavé Dial", "Swiss Mechanical"],
        isDiamond: true,
        isGold: true,
        isBridal: false,
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&auto=format&fit=crop&q=80",
        description: "A stunning haute-horlogerie creation. Fully paved diamond bezel and dial matched with an integrated white gold bracelet.",
        tag: "Limited Edition",
        stock: 1
    },
    {
        id: "p11",
        name: "Imperial Diamond Tiara",
        price: 5150000,
        rating: 5.0,
        reviews: 9,
        category: "Bridal Jewelry",
        materials: ["Platinum", "8.5ct Assorted Diamonds"],
        isDiamond: true,
        isGold: false,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop&q=80",
        description: "A regal heirloom piece featuring marquise, round, and pear-cut diamonds configured in a majestic crown layout.",
        tag: "Bridal Masterpiece",
        stock: 7
    },
    {
        id: "p12",
        name: "Aura Marquise Eternity Band",
        price: 1350000,
        rating: 4.8,
        reviews: 57,
        category: "Rings",
        materials: ["Platinum", "2.2ct Marquise Diamonds"],
        isDiamond: true,
        isGold: false,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80",
        description: "A sparkling band of continuous marquise diamonds, custom set horizontally in platinum to create a glowing modern profile.",
        tag: "Trending",
        stock: 9
    },
    {
        id: "p13",
        name: "Cascade Diamond Studs",
        price: 350000,
        rating: 4.8,
        reviews: 142,
        category: "Earrings",
        materials: ["18K White Gold", "0.5ct Round Brilliant Diamonds"],
        isDiamond: true,
        isGold: true,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=600&auto=format&fit=crop&q=80",
        description: "Classic round brilliant solitaire diamond studs in a four-prong setting. Uncompromising fire and perfect daily elegance.",
        tag: "Essential",
        stock: 18
    },
    {
        id: "p14",
        name: "Florence Pearl Bracelet",
        price: 320000,
        rating: 4.7,
        reviews: 49,
        category: "Bracelets",
        materials: ["18K Yellow Gold clasp", "Akoya Cultured Pearls"],
        isDiamond: false,
        isGold: true,
        isBridal: true,
        image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&auto=format&fit=crop&q=80",
        description: "A single strand of exquisite, hand-selected Japanese Akoya pearls matching perfectly in lustre, complete with a gold clasp.",
        tag: "New",
        stock: 11
    },
    {
        id: "p15",
        name: "Venus Gold Link Chain",
        price: 580000,
        rating: 4.6,
        reviews: 84,
        category: "Necklaces",
        materials: ["18K Yellow Gold"],
        isDiamond: false,
        isGold: true,
        isBridal: false,
        image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&auto=format&fit=crop&q=80",
        description: "A fluid, chunky yet lightweight yellow gold chain meticulously links hand-carved bars. Ideal for layering or solo wear.",
        tag: "Popular",
        stock: 22
    },
    {
        id: "p16",
        name: "Heritage Diamond Watch",
        price: 5400000,
        rating: 4.8,
        reviews: 23,
        category: "Watches",
        materials: ["Platinum", "0.75ct Diamond Bezel", "Leather Strap"],
        isDiamond: true,
        isGold: false,
        isBridal: false,
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&auto=format&fit=crop&q=80",
        description: "A heritage dress watch with a hand-wound movement, thin platinum case, and a brilliant diamond set bezel.",
        tag: "Heritage",
        stock: 6
    }
];

let PRODUCTS = [];

function loadProducts() {
    PRODUCTS = JSON.parse(localStorage.getItem("aura_products")) || [];
}

function initGlobalState() {
    
    if (!localStorage.getItem("aura_products")) {
        localStorage.setItem("aura_products", JSON.stringify(PRODUCTS_SEED));
    } else {
        const currentProducts = JSON.parse(localStorage.getItem("aura_products")) || [];
        const hasBridalNecklace = currentProducts.some(p => p.category === "Necklaces" && p.isBridal);
        if (!hasBridalNecklace) {
            currentProducts.forEach(p => {
                if (p.category === "Necklaces" && (p.id === "p3" || p.id === "p4")) {
                    p.isBridal = true;
                }
            });
            localStorage.setItem("aura_products", JSON.stringify(currentProducts));
        }
    }
    
    
    if (!localStorage.getItem("aura_users")) {
        const defaultUsers = [
            { id: "usr-admin", name: "Kamran Ahmed", email: "admin@aurafine.com", password: "admin123", role: "admin", date: new Date().toISOString() },
            { id: "usr-customer", name: "Ayesha Khan", email: "customer@aurafine.com", password: "customer123", role: "customer", date: new Date().toISOString() }
        ];
        localStorage.setItem("aura_users", JSON.stringify(defaultUsers));
    }

    
    if (!localStorage.getItem("aura_orders")) {
        const mockOrders = [
            {
                id: "ORD-9842",
                userId: "usr-customer",
                customerName: "Ayesha Khan",
                items: [
                    { productId: "p1", name: "Aura Solitaire Diamond Ring", quantity: 1, price: 890000, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80" }
                ],
                total: 890000,
                status: "Delivered",
                date: "2026-06-18T14:30:00.000Z",
                shippingAddress: "Clifton Block 5, Karachi, Pakistan"
            },
            {
                id: "ORD-1205",
                userId: "usr-customer",
                customerName: "Ayesha Khan",
                items: [
                    { productId: "p2", name: "Lumiere Rose Gold Band", quantity: 1, price: 400000, image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format&fit=crop&q=80" }
                ],
                total: 400000,
                status: "Pending",
                date: new Date().toISOString(),
                shippingAddress: "Clifton Block 5, Karachi, Pakistan"
            }
        ];
        localStorage.setItem("aura_orders", JSON.stringify(mockOrders));
    }

    
    if (!localStorage.getItem("aura_messages")) {
        const mockMessages = [
            { id: "msg-1", name: "Zainab Fatima", email: "zainab.f@gmail.com", phone: "+92 300 1234567", subject: "Bespoke Bridal Suite Consultation", message: "Assalam-o-Alaikum, I would like to schedule a private viewing appointment for custom bridal suites on coming Saturday. Kindly confirm availability. JazakAllah.", date: new Date().toISOString() }
        ];
        localStorage.setItem("aura_messages", JSON.stringify(mockMessages));
    }

    
    loadProducts();
}


initGlobalState();


const CATEGORIES_MAPPING = {
    "Rings": p => p.category === "Rings",
    "Necklaces": p => p.category === "Necklaces",
    "Earrings": p => p.category === "Earrings",
    "Bracelets": p => p.category === "Bracelets",
    "Watches": p => p.category === "Watches",
    "Bridal Jewelry": p => p.isBridal === true,
    "Gold Jewelry": p => p.isGold === true,
    "Diamond Jewelry": p => p.isDiamond === true
};




class ShoppingCart {
    constructor() {
        this.items = [];
        this.promoDiscount = 0;
        this.promoCodeApplied = "";
        this.loadCart();
    }

    loadCart() {
        try {
            const data = localStorage.getItem("aura_cart");
            const promo = localStorage.getItem("aura_promo_discount");
            const code = localStorage.getItem("aura_promo_code");
            
            this.items = data ? JSON.parse(data) : [];
            this.promoDiscount = promo ? parseFloat(promo) : 0;
            this.promoCodeApplied = code || "";
        } catch (e) {
            console.error("Failed to load shopping cart data", e);
            this.items = [];
        }
        this.updateBadge();
    }

    saveCart() {
        try {
            localStorage.setItem("aura_cart", JSON.stringify(this.items));
            localStorage.setItem("aura_promo_discount", this.promoDiscount.toString());
            localStorage.setItem("aura_promo_code", this.promoCodeApplied);
        } catch (e) {
            console.error("Failed to save shopping cart data", e);
        }
        this.updateBadge();
    }

    addItem(productId, quantity = 1) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return false;

        const existingItem = this.items.find(item => item.id === productId);
        const currentQty = existingItem ? existingItem.quantity : 0;
        const newQty = currentQty + quantity;

        if (newQty > product.stock) {
            this.showToast(`Sorry, you cannot add more of "${product.name}". Only ${product.stock} units are in stock, and you already have ${currentQty} in your bag.`, "error");
            return false;
        }

        if (existingItem) {
            existingItem.quantity = newQty;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: quantity
            });
        }
        this.saveCart();
        this.showToast(`${product.name} added to cart.`);
        return true;
    }

    removeItem(productId) {
        const index = this.items.findIndex(item => item.id === productId);
        if (index > -1) {
            const itemName = this.items[index].name;
            this.items.splice(index, 1);
            this.saveCart();
            this.showToast(`${itemName} removed from cart.`);
            return true;
        }
        return false;
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                return this.removeItem(productId);
            }
            const product = PRODUCTS.find(p => p.id === productId);
            if (product && quantity > product.stock) {
                this.showToast(`Sorry, only ${product.stock} units of "${product.name}" are available in stock.`, "error");
                item.quantity = product.stock;
                this.saveCart();
                return false;
            }
            item.quantity = parseInt(quantity);
            this.saveCart();
            return true;
        }
        return false;
    }

    applyPromoCode(code) {
        const cleanedCode = code.trim().toUpperCase();
        if (cleanedCode === "WELCOME10") {
            this.promoDiscount = 0.10;
            this.promoCodeApplied = "WELCOME10";
            this.saveCart();
            return { success: true, discount: 10, message: "10% discount applied successfully!" };
        } else if (cleanedCode === "AURA20") {
            this.promoDiscount = 0.20;
            this.promoCodeApplied = "AURA20";
            this.saveCart();
            return { success: true, discount: 20, message: "20% VIP discount applied successfully!" };
        }
        return { success: false, discount: 0, message: "Invalid promotional code." };
    }

    removePromoCode() {
        this.promoDiscount = 0;
        this.promoCodeApplied = "";
        this.saveCart();
    }

    getTotals() {
        const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discountAmount = subtotal * this.promoDiscount;
        const subtotalAfterDiscount = subtotal - discountAmount;
        const taxRate = 0.08; 
        const tax = subtotalAfterDiscount * taxRate;
        
        
        const shipping = subtotal > 0 && subtotalAfterDiscount < 500000 ? 5000 : 0;
        const total = subtotalAfterDiscount + tax + shipping;

        return {
            subtotal,
            discountAmount,
            tax,
            shipping,
            total
        };
    }

    updateBadge() {
        const badges = document.querySelectorAll(".cart-badge");
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? "flex" : "none";
        });
    }

    showToast(message, type = "success") {
        let container = document.getElementById("toast-container");
        if (!container) {
            container = document.createElement("div");
            container.id = "toast-container";
            document.body.appendChild(container);
        }

        const toast = document.createElement("div");
        toast.className = `toast-notification ${type === "error" ? "toast-error" : ""}`;
        
        let icon = `<iconify-icon icon="lucide:check-circle" style="color: var(--color-gold)"></iconify-icon>`;
        if (type === "error") {
            icon = `<iconify-icon icon="lucide:alert-circle" style="color: var(--color-error);"></iconify-icon>`;
        }

        toast.innerHTML = `
            ${icon}
            <span>${message}</span>
        `;
        container.appendChild(toast);

        
        setTimeout(() => toast.classList.add("show"), 10);
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }
}

class Wishlist {
    constructor() {
        this.items = JSON.parse(localStorage.getItem("aura_wishlist")) || [];
        setTimeout(() => this.updateBadge(), 0);
    }

    saveWishlist() {
        localStorage.setItem("aura_wishlist", JSON.stringify(this.items));
        this.updateBadge();
    }

    toggleItem(id) {
        id = parseInt(id) || id;
        const index = this.items.indexOf(id);
        let added = false;
        if (index === -1) {
            this.items.push(id);
            added = true;
            this.showToast("Added to Favorites");
        } else {
            this.items.splice(index, 1);
            this.showToast("Removed from Favorites", "info");
        }
        this.saveWishlist();
        this.updateHeartIcons();

        if (window.location.pathname.includes("products.html")) {
            if (activeFilters.wishlist) {
                filterAndSortProducts();
            }
        }
        return added;
    }

    hasItem(id) {
        id = parseInt(id) || id;
        return this.items.includes(id);
    }

    updateBadge() {
        const badges = document.querySelectorAll(".wishlist-badge");
        const count = this.items.length;
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? "flex" : "none";
        });
    }

    updateHeartIcons() {
        document.querySelectorAll(".favorite-btn").forEach(btn => {
            const id = parseInt(btn.dataset.id);
            if (id) {
                const icon = btn.querySelector("iconify-icon");
                if (this.hasItem(id)) {
                    btn.classList.add("active");
                    if (icon) {
                        icon.setAttribute("icon", "ph:heart-fill");
                        icon.style.color = "var(--color-gold)";
                    }
                } else {
                    btn.classList.remove("active");
                    if (icon) {
                        icon.setAttribute("icon", "lucide:heart");
                        icon.style.color = "";
                    }
                }
            }
        });
    }

    showToast(message, type = "success") {
        let container = document.getElementById("toast-container");
        if (!container) {
            container = document.createElement("div");
            container.id = "toast-container";
            document.body.appendChild(container);
        }

        const toast = document.createElement("div");
        toast.className = `toast-notification ${type === "info" ? "toast-info" : ""}`;
        
        let icon = `<iconify-icon icon="ph:heart-fill" style="color: #e25c5c;"></iconify-icon>`;
        if (type === "info") {
            icon = `<iconify-icon icon="lucide:heart" style="color: var(--color-text-secondary);"></iconify-icon>`;
        }

        toast.innerHTML = `
            ${icon}
            <span>${message}</span>
        `;
        container.appendChild(toast);

        setTimeout(() => toast.classList.add("show"), 10);
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }
}

const cartInstance = new ShoppingCart();
const wishlistInstance = new Wishlist();




function initTheme() {
    const themeToggleBtns = document.querySelectorAll(".theme-toggle");
    const currentTheme = localStorage.getItem("aura_theme") || "light";

    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcons(currentTheme);

    themeToggleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const newTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("aura_theme", newTheme);
            updateThemeIcons(newTheme);
        });
    });
}

function updateThemeIcons(theme) {
    const icons = document.querySelectorAll(".theme-toggle iconify-icon");
    icons.forEach(icon => {
        if (theme === "dark") {
            icon.setAttribute("icon", "lucide:sun");
        } else {
            icon.setAttribute("icon", "lucide:moon");
        }
    });
}




function initHeader() {
    const header = document.querySelector(".header");
    const mobileMenuBtn = document.querySelector(".mobile-menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    }

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            if (header) {
                header.classList.toggle("menu-open");
            }
            const icon = mobileMenuBtn.querySelector("iconify-icon");
            if (navMenu.classList.contains("active")) {
                icon.setAttribute("icon", "lucide:x");
            } else {
                icon.setAttribute("icon", "lucide:menu");
            }
        });
    }
}




function initHeaderSearch() {
    const searchForms = document.querySelectorAll(".header-search-form");
    
    searchForms.forEach(form => {
        const input = form.querySelector(".header-search-input");
        const button = form.querySelector(".search-submit-btn");
        
        button.addEventListener("click", (e) => {
            e.stopPropagation();
            
            
            if (window.location.pathname.toLowerCase().endsWith("products.html")) {
                e.preventDefault();
                focusCatalogSearch();
                return;
            }

            if (!form.classList.contains("active")) {
                e.preventDefault();
                form.classList.add("active");
                input.focus();
            } else {
                if (input.value.trim()) {
                    form.submit();
                } else {
                    e.preventDefault();
                    form.classList.remove("active");
                }
            }
        });

        
        form.addEventListener("submit", (e) => {
            if (window.location.pathname.toLowerCase().endsWith("products.html")) {
                e.preventDefault();
                focusCatalogSearch();
                return;
            }
            if (!input.value.trim()) {
                e.preventDefault();
                form.classList.remove("active");
            }
        });

        
        document.addEventListener("click", (e) => {
            if (!form.contains(e.target)) {
                form.classList.remove("active");
            }
        });

        
        input.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                form.classList.remove("active");
                input.blur();
            }
        });
    });
}




let aosObserver = null;

function initAosObserver() {
    if ("IntersectionObserver" in window) {
        aosObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("aos-animate");
                    aosObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
    }
}

function triggerAosAnimation(elements) {
    if (!elements || elements.length === 0) return;
    if (aosObserver) {
        elements.forEach(el => {
            if (!el.classList.contains("aos-animate")) {
                aosObserver.observe(el);
            }
        });
    } else {
        elements.forEach(el => el.classList.add("aos-animate"));
    }
}




const CATALOG_SEARCH_FOCUS_KEY = "aura_catalog_focus_search";

let activeFilters = {
    category: "All",
    search: "",
    sort: "featured",
    wishlist: false
};

function getCatalogControls() {
    return {
        searchInput: document.getElementById("catalog-search"),
        sortSelect: document.getElementById("catalog-sort"),
        categoryBtns: document.querySelectorAll(".filter-chip")
    };
}

function syncCatalogControls() {
    const { searchInput, sortSelect, categoryBtns } = getCatalogControls();

    if (searchInput) {
        searchInput.value = activeFilters.search;
    }

    if (sortSelect) {
        sortSelect.value = activeFilters.sort;
    }

    categoryBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === activeFilters.category);
    });
}

function focusCatalogSearch() {
    const { searchInput } = getCatalogControls();
    if (!searchInput) return;

    searchInput.focus();
    searchInput.select();
}

function renderProductsGrid(productsToRender) {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    if (productsToRender.length === 0) {
        grid.innerHTML = `
            <div class="empty-catalog">
                <iconify-icon icon="lucide:search-code" class="empty-icon"></iconify-icon>
                <h3>No Jewels Found</h3>
                <p>Try refining your search terms or selecting another category.</p>
                <button class="btn btn-primary btn-gold" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = productsToRender.map(product => `
        <article class="product-card" data-aos="fade-up">
            <div class="product-card-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-card-img" loading="lazy">
                ${product.tag ? `<span class="product-card-tag">${product.tag}</span>` : ""}
                <div class="product-card-actions">
                    <button class="card-btn-icon quick-view-btn" data-id="${product.id}" title="Quick View">
                        <iconify-icon icon="lucide:eye"></iconify-icon>
                    </button>
                    <button class="card-btn-icon favorite-btn ${wishlistInstance.hasItem(product.id) ? 'active' : ''}" data-id="${product.id}" title="Add to Wishlist">
                        <iconify-icon icon="${wishlistInstance.hasItem(product.id) ? 'ph:heart-fill' : 'lucide:heart'}" ${wishlistInstance.hasItem(product.id) ? 'style="color: var(--color-gold);"' : ''}></iconify-icon>
                    </button>
                    <button class="card-btn-icon add-to-compare-btn" data-id="${product.id}" title="Compare Product">
                        <iconify-icon icon="lucide:git-compare"></iconify-icon>
                    </button>
                </div>
            </div>
            <div class="product-card-info">
                <div class="product-card-meta">
                    <span class="product-card-category">${product.category}</span>
                    <div class="product-card-rating">
                        <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                        <span>${product.rating}</span>
                    </div>
                </div>
                <h3 class="product-card-title"><a href="#" class="quick-view-link" data-id="${product.id}">${product.name}</a></h3>
                <p class="product-card-price">Rs. ${product.price.toLocaleString()}</p>
                ${product.stock <= 0 
                    ? `<div class="product-stock-warning" style="color: var(--color-error); font-size: 0.75rem; font-weight: 600; margin-bottom: 12px; display: flex; align-items: center; gap: 4px;"><iconify-icon icon="lucide:x-circle" style="font-size: 0.9rem;"></iconify-icon> Out of Stock</div>` 
                    : (product.stock <= 10 
                        ? `<div class="product-stock-warning" style="color: var(--color-error); font-size: 0.75rem; font-weight: 600; margin-bottom: 12px; display: flex; align-items: center; gap: 4px;"><iconify-icon icon="lucide:alert-circle" style="font-size: 0.9rem;"></iconify-icon> Only ${product.stock} left - Limited Stock</div>` 
                        : "")}
                <button class="btn btn-secondary btn-full add-to-cart-btn" data-id="${product.id}" ${product.stock <= 0 ? "disabled style='opacity: 0.5; cursor: not-allowed;'" : ""}>
                    <iconify-icon icon="lucide:shopping-bag"></iconify-icon> ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>
            </div>
        </article>
    `).join("");

    attachCatalogEventListeners();
    triggerAosAnimation(grid.querySelectorAll("[data-aos]"));
}

function filterAndSortProducts() {
    let results = [...PRODUCTS];

    
    if (activeFilters.category !== "All") {
        const filterFn = CATEGORIES_MAPPING[activeFilters.category];
        if (filterFn) {
            results = results.filter(filterFn);
        }
    }

    
    if (activeFilters.search) {
        const query = activeFilters.search.toLowerCase().trim();
        results = results.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query) || 
            p.materials.some(m => m.toLowerCase().includes(query))
        );
    }

    
    if (activeFilters.wishlist) {
        results = results.filter(p => wishlistInstance.hasItem(p.id));
    }

    
    const heroTitle = document.querySelector(".hero-products .hero-title");
    const heroSubtitle = document.querySelector(".hero-products .hero-subtitle");
    const heroDesc = document.querySelector(".hero-products .hero-desc");
    
    if (activeFilters.wishlist) {
        if (heroTitle) heroTitle.textContent = "Your Favorites";
        if (heroSubtitle) heroSubtitle.textContent = "Saved Masterpieces";
        if (heroDesc) heroDesc.textContent = "Your curated selection of personal favorites, ready for private showroom viewings and secure checkout.";
    } else {
        if (heroTitle && heroTitle.textContent === "Your Favorites") {
            heroTitle.textContent = "The High Jewelry Collection";
            if (heroSubtitle) heroSubtitle.textContent = "Boutique Catalog";
            if (heroDesc) heroDesc.textContent = "Immerse yourself in our catalog of diamonds, platinum, and gold handcrafted to perfection.";
        }
    }

    
    switch (activeFilters.sort) {
        case "price-asc":
            results.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            results.sort((a, b) => b.price - a.price);
            break;
        case "rating":
            results.sort((a, b) => b.rating - a.rating);
            break;
        case "popularity":
            results.sort((a, b) => b.reviews - a.reviews);
            break;
        case "featured":
        default:
            
            break;
    }

    renderProductsGrid(results);
    
    
    const countDisplay = document.getElementById("catalog-count");
    if (countDisplay) {
        countDisplay.textContent = `Showing ${results.length} exquisite jewelry items`;
    }
}

function resetFilters() {
    activeFilters.category = "All";
    activeFilters.search = "";
    activeFilters.sort = "featured";
    activeFilters.wishlist = false;

    syncCatalogControls();

    filterAndSortProducts();
}

function initCatalog() {
    const { searchInput, sortSelect, categoryBtns } = getCatalogControls();

    
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');
    const sortParam = urlParams.get('sort');
    const wishlistParam = urlParams.get('wishlist');

    if (categoryParam) {
        
        const matchingKey = Object.keys(CATEGORIES_MAPPING).find(
            key => key.toLowerCase() === categoryParam.toLowerCase()
        );
        if (matchingKey) {
            activeFilters.category = matchingKey;
            if (categoryBtns.length > 0) {
                categoryBtns.forEach(btn => {
                    if (btn.dataset.category.toLowerCase() === categoryParam.toLowerCase()) {
                        btn.classList.add("active");
                    } else {
                        btn.classList.remove("active");
                    }
                });
            }
        }
    }

    if (searchParam) {
        activeFilters.search = searchParam;
    }

    if (sortParam) {
        const allowedSorts = new Set(["featured", "price-asc", "price-desc", "rating", "popularity"]);
        if (allowedSorts.has(sortParam)) {
            activeFilters.sort = sortParam;
        }
    }

    if (wishlistParam === 'true') {
        activeFilters.wishlist = true;
    }

    syncCatalogControls();

    if (searchInput && sessionStorage.getItem(CATALOG_SEARCH_FOCUS_KEY) === "1") {
        sessionStorage.removeItem(CATALOG_SEARCH_FOCUS_KEY);
        setTimeout(focusCatalogSearch, 0);
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            activeFilters.search = e.target.value;
            activeFilters.wishlist = false;
            filterAndSortProducts();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            activeFilters.sort = e.target.value;
            filterAndSortProducts();
        });
    }

    categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilters.category = btn.dataset.category;
            activeFilters.wishlist = false;
            filterAndSortProducts();
        });
    });

    filterAndSortProducts();
}

function attachCatalogEventListeners() {
    
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            cartInstance.addItem(id);
        });
    });

    
    document.querySelectorAll(".quick-view-btn, .quick-view-link").forEach(el => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const id = el.dataset.id;
            openQuickView(id);
        });
    });

    
    document.querySelectorAll(".add-to-compare-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            addToComparison(id);
        });
    });

    
    document.querySelectorAll(".favorite-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            wishlistInstance.toggleItem(id);
        });
    });
}




function openQuickView(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    let modal = document.getElementById("quickview-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "quickview-modal";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-container quick-view-modal">
            <button class="modal-close-btn">&times;</button>
            <div class="quick-view-content-grid">
                <div class="quick-view-image-panel">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="quick-view-details-panel">
                    <span class="qv-category">${product.category}</span>
                    <h2 class="qv-title">${product.name}</h2>
                    <div class="qv-rating">
                        <div class="stars">
                            <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                            <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                            <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                            <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                            <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                        </div>
                        <span class="qv-reviews">(${product.reviews} customer reviews)</span>
                    </div>
                    <p class="qv-price">Rs. ${product.price.toLocaleString()}</p>
                    ${product.stock <= 0 
                        ? `<p style="color: var(--color-error); font-weight: 600; font-size: 0.85rem; margin-bottom: 15px; display: flex; align-items: center; gap: 4px;"><iconify-icon icon="lucide:x-circle"></iconify-icon> Out of Stock</p>` 
                        : (product.stock <= 10 
                            ? `<p style="color: var(--color-error); font-weight: 600; font-size: 0.85rem; margin-bottom: 15px; display: flex; align-items: center; gap: 4px;"><iconify-icon icon="lucide:alert-circle"></iconify-icon> Only ${product.stock} left - Limited Stock</p>` 
                            : `<p style="color: var(--color-success); font-weight: 600; font-size: 0.85rem; margin-bottom: 15px;">In Stock (${product.stock} available)</p>`)}
                    <p class="qv-description">${product.description}</p>
                    <div class="qv-specs">
                        <h4>Composition:</h4>
                        <ul>
                            ${product.materials.map(m => `<li>${m}</li>`).join("")}
                        </ul>
                    </div>
                    <div class="qv-actions">
                        <div class="qty-stepper">
                            <button class="qty-btn" id="qv-qty-dec" ${product.stock <= 0 ? "disabled" : ""}>-</button>
                            <input type="number" id="qv-qty-input" value="${product.stock <= 0 ? 0 : 1}" min="${product.stock <= 0 ? 0 : 1}" max="${product.stock}" ${product.stock <= 0 ? "disabled" : ""}>
                            <button class="qty-btn" id="qv-qty-inc" ${product.stock <= 0 ? "disabled" : ""}>+</button>
                        </div>
                        <button class="btn btn-primary btn-gold" id="qv-add-to-cart" ${product.stock <= 0 ? "disabled style='opacity: 0.5; cursor: not-allowed;'" : ""}>
                            <iconify-icon icon="lucide:shopping-bag"></iconify-icon> ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                        </button>
                        <button class="btn btn-secondary qv-fav-btn ${wishlistInstance.hasItem(product.id) ? 'active' : ''}" title="Add to Wishlist" style="padding: 12px; display: flex; align-items: center; justify-content: center; height: 45px; width: 45px; border-radius: 5px;">
                            <iconify-icon icon="${wishlistInstance.hasItem(product.id) ? 'ph:heart-fill' : 'lucide:heart'}" style="font-size: 1.3rem; ${wishlistInstance.hasItem(product.id) ? 'color: var(--color-gold);' : ''}"></iconify-icon>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden"; 

    
    const closeBtn = modal.querySelector(".modal-close-btn");
    const qtyInput = modal.querySelector("#qv-qty-input");
    const qtyDec = modal.querySelector("#qv-qty-dec");
    const qtyInc = modal.querySelector("#qv-qty-inc");
    const addBtn = modal.querySelector("#qv-add-to-cart");
    const qvFavBtn = modal.querySelector(".qv-fav-btn");

    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    };

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    qtyDec.addEventListener("click", () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) qtyInput.value = val - 1;
    });

    qtyInc.addEventListener("click", () => {
        let val = parseInt(qtyInput.value);
        if (val < product.stock) {
            qtyInput.value = val + 1;
        }
    });

    qtyInput.addEventListener("change", () => {
        let val = parseInt(qtyInput.value) || 1;
        if (val > product.stock) {
            cartInstance.showToast(`Only ${product.stock} units of this item are available in stock.`, "error");
            qtyInput.value = product.stock;
        } else if (val < 1) {
            qtyInput.value = 1;
        }
    });

    addBtn.addEventListener("click", () => {
        const qty = parseInt(qtyInput.value) || 1;
        if (qty > product.stock) {
            cartInstance.showToast(`Only ${product.stock} units of this item are available in stock.`, "error");
            return;
        }
        cartInstance.addItem(product.id, qty);
        closeModal();
    });

    if (qvFavBtn) {
        qvFavBtn.addEventListener("click", () => {
            const added = wishlistInstance.toggleItem(product.id);
            const icon = qvFavBtn.querySelector("iconify-icon");
            if (icon) {
                icon.setAttribute("icon", added ? "ph:heart-fill" : "lucide:heart");
                icon.style.color = added ? "var(--color-gold)" : "";
            }
        });
    }
}




function renderCartPage() {
    const cartContainer = document.getElementById("cart-page-container");
    if (!cartContainer) return;

    if (cartInstance.items.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-view" data-aos="fade-up">
                <div class="empty-cart-icon-wrapper">
                    <iconify-icon icon="lucide:shopping-bag" class="empty-cart-icon"></iconify-icon>
                </div>
                <h2>Your Jewelry Box is Empty</h2>
                <p>Discover luxurious bespoke creations crafted from fine metals and dazzling diamonds.</p>
                <a href="products.html" class="btn btn-primary btn-gold">Explore Catalog</a>
            </div>
        `;
        triggerAosAnimation(cartContainer.querySelectorAll("[data-aos]"));
        return;
    }

    const totals = cartInstance.getTotals();

    cartContainer.innerHTML = `
        <div class="cart-layout-grid">
            <!-- Items Column -->
            <div class="cart-items-column">
                <div class="cart-header-row">
                    <h3>Item Details</h3>
                    <h3 class="desktop-only">Quantity</h3>
                    <h3>Total</h3>
                </div>
                <div class="cart-items-list">
                    ${cartInstance.items.map(item => `
                        <div class="cart-item-row" data-id="${item.id}">
                            <div class="cart-item-info">
                                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                                <div class="cart-item-text">
                                    <span class="cart-item-category">${item.category}</span>
                                    <h4 class="cart-item-title">${item.name}</h4>
                                    <p class="cart-item-unit-price">Rs. ${item.price.toLocaleString()}</p>
                                    <button class="cart-item-remove-btn" data-id="${item.id}">
                                        <iconify-icon icon="lucide:trash-2"></iconify-icon> Remove
                                    </button>
                                </div>
                            </div>
                            <div class="cart-item-qty">
                                <div class="qty-stepper">
                                    <button class="qty-btn cart-qty-dec" data-id="${item.id}">-</button>
                                    <input type="number" class="qty-input-field" data-id="${item.id}" value="${item.quantity}" min="1">
                                    <button class="qty-btn cart-qty-inc" data-id="${item.id}">+</button>
                                </div>
                            </div>
                            <div class="cart-item-total">
                                <p class="total-val">Rs. ${(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                        </div>
                    `).join("")}
                </div>
                
                <div class="cart-actions-bar">
                    <a href="products.html" class="btn-link">
                        <iconify-icon icon="lucide:arrow-left"></iconify-icon> Continue Shopping
                    </a>
                    <button class="btn btn-secondary btn-small" id="clear-cart-btn">Clear Jewelry Box</button>
                </div>
            </div>

            <!-- Order Summary Column -->
            <div class="cart-summary-column">
                <div class="cart-summary-card">
                    <h3 class="summary-title">Order Summary</h3>
                    
                    <div class="summary-line">
                        <span>Subtotal</span>
                        <span>Rs. ${totals.subtotal.toLocaleString()}</span>
                    </div>

                    ${totals.discountAmount > 0 ? `
                        <div class="summary-line discount">
                            <span>Promo Discount (${cartInstance.promoCodeApplied})</span>
                            <span>-Rs. ${totals.discountAmount.toLocaleString()}</span>
                        </div>
                    ` : ""}

                    <div class="summary-line">
                        <span>Sales Tax (8%)</span>
                        <span>Rs. ${totals.tax.toLocaleString()}</span>
                    </div>

                    <div class="summary-line">
                        <span>Courier Shipping</span>
                        <span>${totals.shipping === 0 ? '<span class="free-shipping">Complimentary</span>' : `Rs. ${totals.shipping.toLocaleString()}`}</span>
                    </div>

                    <div class="divider"></div>

                    <div class="summary-line total-line">
                        <span>Estimated Total</span>
                        <span class="grand-total">Rs. ${totals.total.toLocaleString()}</span>
                    </div>

                    <!-- Promo Code Input -->
                    <div class="promo-box">
                        <label for="promo-input">Promotional Code</label>
                        ${cartInstance.promoCodeApplied ? `
                            <div class="applied-promo">
                                <span>Applied: <strong>${cartInstance.promoCodeApplied}</strong></span>
                                <button id="remove-promo-btn" class="remove-btn">Remove</button>
                            </div>
                        ` : `
                            <div class="promo-input-group">
                                <input type="text" id="promo-input" placeholder="e.g., WELCOME10" class="input-field">
                                <button id="apply-promo-btn" class="btn btn-primary btn-gold">Apply</button>
                            </div>
                            <small class="promo-tip">Tip: Enter WELCOME10 for 10% off, or AURA20 for 20% off.</small>
                        `}
                    </div>

                    <button class="btn btn-primary btn-gold btn-full checkout-btn" id="proceed-checkout">
                        Proceed to Secure Checkout
                    </button>
                    
                    <div class="security-badges">
                        <iconify-icon icon="lucide:shield-check"></iconify-icon>
                        <span>Fully Insured & Encrypted Checkout</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    attachCartPageEvents();
}

function attachCartPageEvents() {
    
    document.querySelectorAll(".cart-qty-dec").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const item = cartInstance.items.find(i => i.id === id);
            if (item) {
                cartInstance.updateQuantity(id, item.quantity - 1);
                renderCartPage();
            }
        });
    });

    document.querySelectorAll(".cart-qty-inc").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const item = cartInstance.items.find(i => i.id === id);
            if (item) {
                cartInstance.updateQuantity(id, item.quantity + 1);
                renderCartPage();
            }
        });
    });

    document.querySelectorAll(".qty-input-field").forEach(input => {
        input.addEventListener("change", () => {
            const id = input.dataset.id;
            const val = parseInt(input.value) || 1;
            cartInstance.updateQuantity(id, val);
            renderCartPage();
        });
    });

    
    document.querySelectorAll(".cart-item-remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            cartInstance.removeItem(id);
            renderCartPage();
        });
    });

    
    const clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            openClearCartConfirmModal(() => {
                cartInstance.items = [];
                cartInstance.removePromoCode();
                cartInstance.saveCart();
                renderCartPage();
            });
        });
    }

    
    const applyPromoBtn = document.getElementById("apply-promo-btn");
    const promoInput = document.getElementById("promo-input");
    if (applyPromoBtn && promoInput) {
        applyPromoBtn.addEventListener("click", () => {
            const code = promoInput.value;
            if (!code) return;
            const res = cartInstance.applyPromoCode(code);
            if (res.success) {
                cartInstance.showToast(res.message);
            } else {
                alert(res.message);
            }
            renderCartPage();
        });
    }

    
    const removePromoBtn = document.getElementById("remove-promo-btn");
    if (removePromoBtn) {
        removePromoBtn.addEventListener("click", () => {
            cartInstance.removePromoCode();
            cartInstance.showToast("Promotional code removed.");
            renderCartPage();
        });
    }

    
    const checkoutBtn = document.getElementById("proceed-checkout");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            const currentUser = getCurrentUser();
            if (!currentUser) {
                cartInstance.showToast("You must be signed in to proceed with secure checkout. Redirecting...", "error");
                setTimeout(() => {
                    const currentPath = window.location.pathname;
                    if (currentPath.includes("/admin/")) {
                        window.location.href = "../auth/login.html";
                    } else {
                        window.location.href = "auth/login.html";
                    }
                }, 1500);
                return;
            }

            
            const dbProducts = JSON.parse(localStorage.getItem("aura_products")) || [];
            let stockValid = true;
            for (const cartItem of cartInstance.items) {
                const prod = dbProducts.find(p => p.id === cartItem.id);
                if (prod) {
                    if (prod.stock < cartItem.quantity) {
                        cartInstance.showToast(`Sorry, we do not have enough stock of "${prod.name}" to complete your order. Only ${prod.stock} units remaining.`, "error");
                        stockValid = false;
                        break;
                    }
                }
            }
            if (!stockValid) return;

            openCheckoutAddressModal((address) => {
                const totals = cartInstance.getTotals();
                const newOrder = {
                    id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
                    userId: currentUser.id,
                    customerName: currentUser.name,
                    items: cartInstance.items.map(item => ({
                        productId: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        image: item.image
                    })),
                    total: totals.total,
                    status: "Pending",
                    date: new Date().toISOString(),
                    shippingAddress: address
                };

                
                const orders = JSON.parse(localStorage.getItem("aura_orders")) || [];
                orders.push(newOrder);
                localStorage.setItem("aura_orders", JSON.stringify(orders));

                
                cartInstance.items.forEach(cartItem => {
                    const prod = dbProducts.find(p => p.id === cartItem.id);
                    if (prod) {
                        prod.stock -= cartItem.quantity;
                    }
                });
                localStorage.setItem("aura_products", JSON.stringify(dbProducts));

                
                cartInstance.items = [];
                cartInstance.removePromoCode();
                cartInstance.saveCart();

                openCheckoutSuccessModal(newOrder.id);
            });
        });
    }

function openClearCartConfirmModal(onConfirm) {
    let modal = document.getElementById("clear-cart-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "clear-cart-modal";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
        <div class="modal-container text-center" style="width: 400px; padding: 30px; background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--border-radius); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            <div style="width: 50px; height: 50px; border-radius: 50%; background-color: rgba(226, 92, 92, 0.1); border: 2px solid var(--color-error); display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto;">
                <iconify-icon icon="lucide:alert-triangle" style="font-size: 1.5rem; color: var(--color-error);"></iconify-icon>
            </div>
            <h3 style="font-family: var(--font-heading); font-size: 1.3rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-text-primary); margin-bottom: 10px;">Clear Jewelry Box</h3>
            <p style="font-size: 0.85rem; color: var(--color-text-secondary); margin-bottom: 25px; line-height: 1.5;">
                Are you sure you want to empty all pieces from your jewelry box? This action cannot be undone.
            </p>
            <div style="display: flex; gap: 15px; justify-content: center;">
                <button class="btn btn-secondary btn-small" id="clear-cart-cancel-btn">Cancel</button>
                <button class="btn btn-primary btn-gold btn-small" id="clear-cart-confirm-btn" style="background-color: var(--color-error) !important; border-color: var(--color-error) !important; color: #ffffff !important;">Empty Box</button>
            </div>
        </div>
    `;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    const cancelBtn = modal.querySelector("#clear-cart-cancel-btn");
    const confirmBtn = modal.querySelector("#clear-cart-confirm-btn");
    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    };
    cancelBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    confirmBtn.addEventListener("click", () => {
        closeModal();
        onConfirm();
    });
}

function openCheckoutAddressModal(onConfirm) {
    let modal = document.getElementById("checkout-address-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "checkout-address-modal";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-container" style="width: 450px; padding: 30px; background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--border-radius); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            <button class="modal-close-btn" style="color: var(--color-text-primary); font-size: 1.5rem; background: transparent; border: none; cursor: pointer; float: right;">&times;</button>
            <h3 style="font-family: var(--font-heading); font-size: 1.4rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-text-primary); margin-bottom: 15px; border-bottom: 1px solid var(--color-border); padding-bottom: 10px;">Secure Valuables Transit</h3>
            <p style="font-size: 0.85rem; color: var(--color-text-secondary); margin-bottom: 20px; line-height: 1.5;">
                Please enter your private delivery address in Pakistan to secure shipment of your high jewelry acquisition:
            </p>
            <div class="form-group" style="margin-bottom: 25px;">
                <textarea id="checkout-address-input" style="width: 100%; height: 80px; padding: 12px; border-radius: var(--border-radius); border: 1px solid var(--color-border); background-color: var(--color-bg-primary); color: var(--color-text-primary); font-family: inherit; font-size: 0.85rem; resize: none;" placeholder="e.g., House 12, Street 3, Clifton Block 5, Karachi, Pakistan">Clifton Block 5, Karachi</textarea>
            </div>
            <div style="display: flex; gap: 15px; justify-content: flex-end;">
                <button class="btn btn-secondary btn-small" id="checkout-cancel-btn">Cancel</button>
                <button class="btn btn-primary btn-gold btn-small" id="checkout-confirm-btn">Confirm Purchase</button>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    const closeBtn = modal.querySelector(".modal-close-btn");
    const cancelBtn = modal.querySelector("#checkout-cancel-btn");
    const confirmBtn = modal.querySelector("#checkout-confirm-btn");
    const addressInput = modal.querySelector("#checkout-address-input");

    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    };

    closeBtn.addEventListener("click", closeModal);
    cancelBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    confirmBtn.addEventListener("click", () => {
        const address = addressInput.value.trim();
        if (!address) {
            cartInstance.showToast("A delivery address is required to place your jewelry order.", "error");
            return;
        }
        closeModal();
        onConfirm(address);
    });
}

function openCheckoutSuccessModal(orderId) {
    let modal = document.getElementById("checkout-success-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "checkout-success-modal";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-container text-center" style="width: 450px; padding: 40px 30px; background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--border-radius); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            <div style="width: 60px; height: 60px; border-radius: 50%; background-color: rgba(197, 168, 128, 0.1); border: 2px solid var(--color-gold); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto;">
                <iconify-icon icon="lucide:check" style="font-size: 2rem; color: var(--color-gold);"></iconify-icon>
            </div>
            <h3 style="font-family: var(--font-heading); font-size: 1.5rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-text-primary); margin-bottom: 12px;">Acquisition Registered</h3>
            <p style="font-size: 0.85rem; color: var(--color-text-secondary); margin-bottom: 25px; line-height: 1.6;">
                Thank you for acquiring fine jewelry from Aura & Co.! Your order <strong style="color: var(--color-gold);">${orderId}</strong> has been logged. Our private courier will contact you shortly to arrange secure transit.
            </p>
            <button class="btn btn-primary btn-gold btn-full" id="checkout-success-done-btn">Return to Boutique</button>
        </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    const doneBtn = modal.querySelector("#checkout-success-done-btn");

    doneBtn.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
        window.location.href = "index.html";
    });
}
}




function initContactForm() {
    const form = document.getElementById("boutique-booking-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        const nameInput = document.getElementById("client-name");
        const emailInput = document.getElementById("client-email");
        const phoneInput = document.getElementById("client-phone");
        const serviceSelect = document.getElementById("booking-service");
        const dateInput = document.getElementById("booking-date");
        const termsCheck = document.getElementById("booking-terms");

        
        const showError = (input, message) => {
            const group = input.closest(".form-group");
            group.classList.add("error");
            let errEl = group.querySelector(".error-message");
            if (!errEl) {
                errEl = document.createElement("small");
                errEl.className = "error-message";
                group.appendChild(errEl);
            }
            errEl.textContent = message;
            isValid = false;
        };

        const clearError = (input) => {
            const group = input.closest(".form-group");
            group.classList.remove("error");
        };

        
        if (!nameInput.value.trim()) {
            showError(nameInput, "Please enter your full name.");
        } else {
            clearError(nameInput);
        }

        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            showError(emailInput, "Please enter your email address.");
        } else if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, "Please enter a valid email address.");
        } else {
            clearError(emailInput);
        }

        
        const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
        if (!phoneInput.value.trim()) {
            showError(phoneInput, "Please enter your phone number.");
        } else if (!phoneRegex.test(phoneInput.value.trim())) {
            showError(phoneInput, "Please enter a valid phone number (min 7 digits).");
        } else {
            clearError(phoneInput);
        }

        
        if (serviceSelect && !serviceSelect.value) {
            showError(serviceSelect, "Please select an appointment service.");
        } else if (serviceSelect) {
            clearError(serviceSelect);
        }

        
        if (dateInput && !dateInput.value) {
            showError(dateInput, "Please select a preferred appointment date.");
        } else if (dateInput) {
            
            const selectedDate = new Date(dateInput.value);
            const today = new Date();
            today.setHours(0,0,0,0);
            if (selectedDate < today) {
                showError(dateInput, "Appointments cannot be booked in the past.");
            } else {
                clearError(dateInput);
            }
        }

        
        if (termsCheck && !termsCheck.checked) {
            showError(termsCheck, "You must accept our privacy policy to request an appointment.");
        } else if (termsCheck) {
            clearError(termsCheck);
        }

        if (isValid) {
            
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const phone = phoneInput.value.trim();
            const service = serviceSelect ? serviceSelect.value : "General Inquiry";
            const date = dateInput ? dateInput.value : "";
            const messageInp = document.getElementById("client-message");
            const messageText = messageInp ? messageInp.value.trim() : "";
            
            const newMsg = {
                id: "msg-" + Math.floor(1000 + Math.random() * 9000),
                name: name,
                email: email,
                phone: phone,
                subject: `Private Viewing Appointment: ${service}`,
                message: messageText || `Private viewing request scheduled for ${date}`,
                date: new Date().toISOString()
            };
            
            const messages = JSON.parse(localStorage.getItem("aura_messages")) || [];
            messages.push(newMsg);
            localStorage.setItem("aura_messages", JSON.stringify(messages));

            showFormSuccess(form);
        }
    });
}

function showFormSuccess(form) {
    const parent = form.parentElement;
    
    
    const successPanel = document.createElement("div");
    successPanel.className = "success-panel text-center";
    successPanel.setAttribute("data-aos", "zoom-in");
    successPanel.innerHTML = `
        <div class="success-icon-wrapper">
            <iconify-icon icon="lucide:check-circle" class="success-icon"></iconify-icon>
        </div>
        <h2 class="section-title">Appointment Requested</h2>
        <p>Thank you for contacting Aura & Co. Our private client liaison officer will review your request and contact you within 24 hours to finalize your private viewing appointment.</p>
        <button class="btn btn-primary btn-gold" id="btn-reset-form">Submit Another Request</button>
    `;

    form.style.display = "none";
    parent.appendChild(successPanel);
    
    triggerAosAnimation([successPanel]);

    document.getElementById("btn-reset-form").addEventListener("click", () => {
        successPanel.remove();
        form.reset();
        form.style.display = "block";
    });
}




function initFaqs() {
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const trigger = item.querySelector(".faq-question");
        trigger.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            
            
            faqItems.forEach(el => el.classList.remove("active"));
            
            
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });
}




let compareList = [];

function addToComparison(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    if (compareList.some(item => item.id === productId)) {
        cartInstance.showToast("Product is already in comparison list.");
        return;
    }

    if (compareList.length >= 3) {
        alert("You can compare up to 3 products at a time.");
        return;
    }

    compareList.push(product);
    cartInstance.showToast(`${product.name} added to comparison list.`);
    updateCompareDrawer();
}

function removeFromComparison(productId) {
    compareList = compareList.filter(item => item.id !== productId);
    updateCompareDrawer();
}


window.resetFilters = resetFilters;

function updateCompareDrawer() {
    let drawer = document.getElementById("compare-drawer");
    if (!drawer) {
        drawer = document.createElement("div");
        drawer.id = "compare-drawer";
        drawer.className = "compare-drawer";
        document.body.appendChild(drawer);
    }

    if (compareList.length === 0) {
        drawer.classList.remove("active");
        return;
    }

    drawer.innerHTML = `
        <div class="compare-drawer-header">
            <h4>Compare Products (${compareList.length}/3)</h4>
            <button class="close-drawer-btn">&times;</button>
        </div>
        <div class="compare-drawer-items">
            ${compareList.map(item => `
                <div class="compare-drawer-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="info">
                        <h5>${item.name}</h5>
                        <span>Rs. ${item.price.toLocaleString()}</span>
                    </div>
                    <button class="remove-compare-item" data-id="${item.id}">&times;</button>
                </div>
            `).join("")}
        </div>
        <div class="compare-drawer-actions">
            <button class="btn btn-secondary btn-small" id="clear-compare-btn">Clear All</button>
            <button class="btn btn-primary btn-gold btn-small" id="open-compare-modal-btn">Compare Now</button>
        </div>
    `;

    drawer.classList.add("active");

    
    drawer.querySelector(".close-drawer-btn").addEventListener("click", () => {
        drawer.classList.remove("active");
    });

    drawer.querySelectorAll(".remove-compare-item").forEach(btn => {
        btn.addEventListener("click", () => {
            removeFromComparison(btn.dataset.id);
        });
    });

    drawer.querySelector("#clear-compare-btn").addEventListener("click", () => {
        compareList = [];
        updateCompareDrawer();
    });

    drawer.querySelector("#open-compare-modal-btn").addEventListener("click", () => {
        openComparisonModal();
    });
}

function openComparisonModal() {
    if (compareList.length === 0) return;

    let modal = document.getElementById("compare-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "compare-modal";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-container compare-modal-container">
            <button class="modal-close-btn">&times;</button>
            <h2 class="section-title text-center">Bespoke Jewelry Comparison</h2>
            
            <div class="compare-table-wrapper">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>Specification</th>
                            ${compareList.map(p => `
                                <th>
                                    <img src="${p.image}" alt="${p.name}" class="compare-th-img">
                                    <h4>${p.name}</h4>
                                    <p class="price">Rs. ${p.price.toLocaleString()}</p>
                                </th>
                            `).join("")}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Category</strong></td>
                            ${compareList.map(p => `<td>${p.category}</td>`).join("")}
                        </tr>
                        <tr>
                            <td><strong>Rating</strong></td>
                            ${compareList.map(p => `<td>${p.rating} / 5.0 (${p.reviews} reviews)</td>`).join("")}
                        </tr>
                        <tr>
                            <td><strong>Fine Materials</strong></td>
                            ${compareList.map(p => `
                                <td>
                                    <ul>
                                        ${p.materials.map(m => `<li>${m}</li>`).join("")}
                                    </ul>
                                </td>
                            `).join("")}
                        </tr>
                        <tr>
                            <td><strong>Signature Details</strong></td>
                            ${compareList.map(p => `<td>${p.description}</td>`).join("")}
                        </tr>
                        <tr>
                            <td><strong>Action</strong></td>
                            ${compareList.map(p => `
                                <td>
                                    <button class="btn btn-primary btn-gold btn-small compare-add-to-cart" data-id="${p.id}">
                                        Add to Cart
                                    </button>
                                </td>
                            `).join("")}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    
    const closeBtn = modal.querySelector(".modal-close-btn");
    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    };

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    
    modal.querySelectorAll(".compare-add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            cartInstance.addItem(btn.dataset.id);
            closeModal();
            
            compareList = [];
            updateCompareDrawer();
        });
    });
}




function renderFeaturedProducts() {
    const container = document.getElementById("featured-products-container");
    if (!container) return;

    
    const featured = PRODUCTS.slice(0, 4);

    container.innerHTML = featured.map(product => `
        <article class="product-card" data-aos="fade-up">
            <div class="product-card-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-card-img" loading="lazy">
                ${product.tag ? `<span class="product-card-tag">${product.tag}</span>` : ""}
                <div class="product-card-actions">
                    <button class="card-btn-icon quick-view-btn" data-id="${product.id}" title="Quick View">
                        <iconify-icon icon="lucide:eye"></iconify-icon>
                    </button>
                    <button class="card-btn-icon favorite-btn ${wishlistInstance.hasItem(product.id) ? 'active' : ''}" data-id="${product.id}" title="Add to Wishlist">
                        <iconify-icon icon="${wishlistInstance.hasItem(product.id) ? 'ph:heart-fill' : 'lucide:heart'}" ${wishlistInstance.hasItem(product.id) ? 'style="color: var(--color-gold);"' : ''}></iconify-icon>
                    </button>
                    <button class="card-btn-icon add-to-compare-btn" data-id="${product.id}" title="Compare Product">
                        <iconify-icon icon="lucide:git-compare"></iconify-icon>
                    </button>
                </div>
            </div>
            <div class="product-card-info">
                <div class="product-card-meta">
                    <span class="product-card-category">${product.category}</span>
                    <div class="product-card-rating">
                        <iconify-icon icon="ic:round-star" class="star-icon"></iconify-icon>
                        <span>${product.rating}</span>
                    </div>
                </div>
                <h3 class="product-card-title"><a href="#" class="quick-view-link" data-id="${product.id}">${product.name}</a></h3>
                <p class="product-card-price">Rs. ${product.price.toLocaleString()}</p>
                ${product.stock <= 0 
                    ? `<div class="product-stock-warning" style="color: var(--color-error); font-size: 0.75rem; font-weight: 600; margin-bottom: 12px; display: flex; align-items: center; gap: 4px;"><iconify-icon icon="lucide:x-circle" style="font-size: 0.9rem;"></iconify-icon> Out of Stock</div>` 
                    : (product.stock <= 10 
                        ? `<div class="product-stock-warning" style="color: var(--color-error); font-size: 0.75rem; font-weight: 600; margin-bottom: 12px; display: flex; align-items: center; gap: 4px;"><iconify-icon icon="lucide:alert-circle" style="font-size: 0.9rem;"></iconify-icon> Only ${product.stock} left - Limited Stock</div>` 
                        : "")}
                <button class="btn btn-secondary btn-full add-to-cart-btn" data-id="${product.id}" ${product.stock <= 0 ? "disabled style='opacity: 0.5; cursor: not-allowed;'" : ""}>
                    <iconify-icon icon="lucide:shopping-bag"></iconify-icon> ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>
            </div>
        </article>
    `).join("");

    attachCatalogEventListeners();
    triggerAosAnimation(container.querySelectorAll("[data-aos]"));
}




let selectedSetItems = {
    ring: null,
    necklace: null,
    earrings: null
};

function initBridalBuilder() {
    const builderContainer = document.getElementById("bridal-builder-container");
    if (!builderContainer) return;

    
    const bridalRings = PRODUCTS.filter(p => p.category === "Rings" && p.isBridal);
    const bridalNecklaces = PRODUCTS.filter(p => p.category === "Necklaces" && p.isBridal);
    const bridalEarrings = PRODUCTS.filter(p => p.category === "Earrings" && p.isBridal);

    
    renderBridalOptions("ring", bridalRings, "Select Bridal Ring");
    renderBridalOptions("necklace", bridalNecklaces, "Select Bridal Necklace");
    renderBridalOptions("earrings", bridalEarrings, "Select Bridal Earrings");

    updateBridalSetSummary();
}

function renderBridalOptions(type, items, placeholderText) {
    const select = document.getElementById(`bridal-${type}-select`);
    if (!select) return;

    select.innerHTML = `<option value="">-- ${placeholderText} --</option>` + 
        items.map(item => {
            const isOutOfStock = item.stock <= 0;
            const isLimitedStock = !isOutOfStock && item.stock <= 10;
            let stockSuffix = "";
            if (isOutOfStock) {
                stockSuffix = " (Out of Stock)";
            } else if (isLimitedStock) {
                stockSuffix = ` (Limited: ${item.stock} left)`;
            }
            return `<option value="${item.id}" ${isOutOfStock ? "disabled style='opacity: 0.5;'" : ""}>${item.name} - Rs. ${item.price.toLocaleString()}${stockSuffix}</option>`;
        }).join("");

    select.addEventListener("change", (e) => {
        const val = e.target.value;
        const product = PRODUCTS.find(p => p.id === val);
        selectedSetItems[type] = product || null;
        updateBridalSetSummary();
    });
}

function updateBridalSetSummary() {
    const summaryDiv = document.getElementById("bridal-set-summary");
    if (!summaryDiv) return;

    let subtotal = 0;
    let itemsHtml = "";

    const types = ["ring", "necklace", "earrings"];
    let selectedCount = 0;

    types.forEach(type => {
        const item = selectedSetItems[type];
        if (item) {
            subtotal += item.price;
            selectedCount++;
            itemsHtml += `
                <div class="summary-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h5>${item.name}</h5>
                        <span>Rs. ${item.price.toLocaleString()}</span>
                    </div>
                </div>
            `;
        }
    });

    if (selectedCount === 0) {
        summaryDiv.innerHTML = `
            <div class="empty-bridal-summary">
                <p>Select items above to custom configure your custom bridal jewelry set and receive a signature suite discount.</p>
            </div>
        `;
        return;
    }

    
    const discountRate = selectedCount >= 2 ? 0.10 : 0;
    const discountVal = subtotal * discountRate;
    const finalVal = subtotal - discountVal;

    summaryDiv.innerHTML = `
        <div class="bridal-summary-list">
            ${itemsHtml}
        </div>
        <div class="divider"></div>
        <div class="bridal-summary-totals">
            <div class="summary-line">
                <span>Subtotal</span>
                <span>Rs. ${subtotal.toLocaleString()}</span>
            </div>
            ${discountVal > 0 ? `
                <div class="summary-line discount">
                    <span>Set Bundle Discount (10% off)</span>
                    <span>-Rs. ${discountVal.toLocaleString()}</span>
                </div>
            ` : ""}
            <div class="summary-line total-line">
                <span>Total Set Price</span>
                <span class="grand-total">Rs. ${finalVal.toLocaleString()}</span>
            </div>
            
            <button class="btn btn-primary btn-gold btn-full" id="add-bridal-set-to-cart">
                Add Selected Suite to Cart
            </button>
        </div>
    `;

    document.getElementById("add-bridal-set-to-cart").addEventListener("click", () => {
        types.forEach(type => {
            const item = selectedSetItems[type];
            if (item) {
                cartInstance.addItem(item.id, 1);
            }
        });
        
        
        if (discountVal > 0) {
            cartInstance.promoDiscount = 0.10;
            cartInstance.promoCodeApplied = "WELCOME10";
            cartInstance.saveCart();
        }
        
        
        selectedSetItems = { ring: null, necklace: null, earrings: null };
        types.forEach(type => {
            const select = document.getElementById(`bridal-${type}-select`);
            if (select) select.value = "";
        });
        updateBridalSetSummary();
        cartInstance.showToast("Complete Bridal Suite added to cart.");
    });
}




function getCurrentUser() {
    return JSON.parse(localStorage.getItem("aura_currentUser")) || null;
}

function updateNavbarUserUI() {
    const accountAction = document.getElementById("account-nav-btn") || document.querySelector(".account-dropdown-wrapper");
    if (!accountAction) return;

    const currentUser = getCurrentUser();
    let btnContent = "";
    
    
    const currentPath = window.location.pathname;
    let prefix = "";
    if (currentPath.includes("/admin/") || currentPath.includes("/auth/")) {
        prefix = "../";
    }

    let dropdownHtml = "";
    if (currentUser) {
        
        const initials = currentUser.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
        btnContent = `<div class="account-avatar-img" style="width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background-color: var(--color-gold); color: #111111; font-weight: 600; font-size: 0.75rem; border: 1.5px solid var(--color-gold);">${initials}</div>`;
        
        dropdownHtml = `
            <div style="padding: 10px; font-size: 0.8rem; border-bottom: 1px solid var(--color-border); margin-bottom: 6px; line-height: 1.4;">
                <strong style="color: var(--color-text-primary);">${currentUser.name}</strong><br>
                <span style="color: var(--color-text-muted); font-size: 0.7rem;">${currentUser.email}</span>
            </div>
            ${currentUser.role === 'admin' ? `<a href="${prefix}admin/dashboard.html" class="admin-nav-link" style="font-size: 0.8rem; padding: 8px 10px; display: flex; align-items: center; gap: 8px; border-radius: 4px; color: var(--color-text-primary);"><iconify-icon icon="lucide:settings" style="font-size: 1rem;"></iconify-icon> Admin Panel</a>` : ''}
            <button onclick="handleLogout()" style="width: 100%; border: none; background: transparent; color: var(--color-error); font-size: 0.8rem; text-align: left; padding: 8px 10px; cursor: pointer; border-radius: 4px; display: flex; align-items: center; gap: 8px; font-family: inherit;">
                <iconify-icon icon="lucide:log-out" style="font-size: 1rem;"></iconify-icon> Log Out
            </button>
        `;
    } else {
        
        btnContent = `<iconify-icon icon="lucide:user" style="font-size: 1.35rem;"></iconify-icon>`;
        
        dropdownHtml = `
            <div style="padding: 10px; font-size: 0.8rem; border-bottom: 1px solid var(--color-border); margin-bottom: 6px; line-height: 1.4;">
                <strong style="color: var(--color-text-primary); font-family: var(--font-heading); font-size: 0.9rem; letter-spacing: 0.05em; text-transform: uppercase;">Welcome Guest</strong><br>
                <span style="color: var(--color-text-muted); font-size: 0.7rem;">Access private vault</span>
            </div>
            <a href="${prefix}auth/login.html" class="admin-nav-link" style="font-size: 0.8rem; padding: 8px 10px; display: flex; align-items: center; gap: 8px; border-radius: 4px; color: var(--color-text-primary);">
                <iconify-icon icon="lucide:log-in" style="font-size: 1rem;"></iconify-icon> Sign In / Register
            </a>
        `;
    }

    const newWrapper = document.createElement("div");
    newWrapper.className = "account-dropdown-wrapper";
    newWrapper.style.position = "relative";
    newWrapper.style.display = "inline-block";
    newWrapper.innerHTML = `
        <button class="account-avatar-btn action-btn" id="account-dropdown-btn" style="background: transparent; border: none; cursor: pointer; padding: 0; display: flex; align-items: center; justify-content: center;">
            ${btnContent}
        </button>
        <div class="glass-card" id="account-dropdown-menu" style="display: none; position: absolute; right: 0; top: 44px; width: 220px; z-index: 105; padding: 8px; text-align: left;">
            ${dropdownHtml}
        </div>
    `;

    accountAction.replaceWith(newWrapper);

    const btn = newWrapper.querySelector("#account-dropdown-btn");
    const menu = newWrapper.querySelector("#account-dropdown-menu");

    if (btn && menu) {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            menu.style.display = menu.style.display === "none" ? "block" : "none";
        });

        document.addEventListener("click", () => {
            menu.style.display = "none";
        });
        
        menu.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    }
}

function handleLogout() {
    localStorage.removeItem("aura_currentUser");
    cartInstance.showToast("Logged out successfully.");
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

function initWishlistUI() {
    wishlistInstance.updateBadge();
    
    document.querySelectorAll(".header-wishlist-btn, .mobile-wishlist-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const isCatalogPage = window.location.pathname.includes("products.html");
            if (isCatalogPage) {
                e.preventDefault();
                activeFilters.wishlist = !activeFilters.wishlist;
                if (activeFilters.wishlist) {
                    activeFilters.category = "All";
                    activeFilters.search = "";
                }
                syncCatalogControls();
                filterAndSortProducts();
                
                const newUrl = activeFilters.wishlist 
                    ? window.location.pathname + "?wishlist=true" 
                    : window.location.pathname;
                window.history.pushState({ path: newUrl }, '', newUrl);
                
                updateMobileBottomBarActiveStates();
            }
        });
    });

    updateMobileBottomBarActiveStates();
}

function updateMobileBottomBarActiveStates() {
    const currentPath = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);
    const isWishlist = urlParams.get('wishlist') === 'true' || activeFilters.wishlist;

    document.querySelectorAll(".mobile-bottom-item").forEach(item => {
        item.classList.remove("active");
        const href = item.getAttribute("href");
        if (href) {
            if (href.includes("wishlist=true")) {
                if (isWishlist) {
                    item.classList.add("active");
                }
            } else if (href.includes("cart.html")) {
                if (currentPath.includes("cart.html")) {
                    item.classList.add("active");
                }
            } else if (href.includes("products.html")) {
                if (currentPath.includes("products.html") && !isWishlist) {
                    item.classList.add("active");
                }
            } else if (href.includes("index.html")) {
                const isOtherPage = currentPath.includes("about.html") || 
                                    currentPath.includes("collections.html") || 
                                    currentPath.includes("contact.html") || 
                                    currentPath.includes("private-view-faqs") || 
                                    currentPath.includes("complimentary-shipping") || 
                                    currentPath.includes("returns-valuations") || 
                                    currentPath.includes("lifetime-warranty") || 
                                    currentPath.includes("bespoke-cleansing");
                if ((currentPath.includes("index.html") || currentPath === "/" || currentPath.endsWith("/")) && !isOtherPage) {
                    item.classList.add("active");
                }
            }
        }
    });
}


window.handleLogout = handleLogout;




document.addEventListener("DOMContentLoaded", () => {
    
    initTheme();
    initHeader();
    initHeaderSearch();
    initWishlistUI();
    updateNavbarUserUI();
    initAosObserver();

    
    renderFeaturedProducts(); 
    initCatalog();            
    renderCartPage();         
    initContactForm();        
    initFaqs();               
    initBridalBuilder();      

    
    triggerAosAnimation(document.querySelectorAll("[data-aos]"));
});
