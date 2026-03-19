        // MAHSULOTLAR
        const products = [
            { id: 1, name: "iPhone 15 Pro Max", price: 16000000, oldPrice: 18000000, img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80", discount: 15 },
            { id: 2, name: "MacBook Air M2", price: 19500000, oldPrice: 22000000, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80", discount: 10 },
            { id: 3, name: "Sony Headphones", price: 4200000, oldPrice: 5000000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80", discount: 16 },
            { id: 4, name: "Apple Watch", price: 6500000, oldPrice: 7000000, img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80", discount: 7 },
            { id: 5, name: "Canon Camera", price: 32000000, oldPrice: 35000000, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80", discount: 8 },
            { id: 6, name: "Nike Shoes", price: 2500000, oldPrice: 3000000, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", discount: 17 },
            { id: 7, name: "Chair", price: 4500000, oldPrice: 5000000, img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=600&q=80", discount: 10 },
            { id: 8, name: "Samsung S24", price: 14500000, oldPrice: 15500000, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80", discount: 6 }
        ];

        let cart = [];

        // RENDER
        const productGrid = document.getElementById('product-grid');
        function renderProducts() {
            productGrid.innerHTML = products.map(p => `
                <div class="product-card">
                    <div class="card-img">
                        <img src="${p.img}" alt="${p.name}">
                        <span class="badge">-${p.discount}%</span>
                        <div class="card-actions">
                            <div class="action-circle" onclick="addToCart(${p.id})"><i class="fas fa-shopping-cart"></i></div>
                        </div>
                    </div>
                    <div class="card-info">
                        <h3 class="product-title">${p.name}</h3>
                        <div class="price-box">
                            <span class="current-price">${p.price.toLocaleString()} so'm</span>
                            <span class="old-price">${p.oldPrice.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        renderProducts();

        // CART
        function addToCart(id) {
            const product = products.find(p => p.id === id);
            const existing = cart.find(item => item.id === id);
            if(existing) { existing.qty++; } else { cart.push({...product, qty: 1}); }
            updateCart();
        }
        
        function updateCart() {
            const cartItems = document.getElementById('cart-items');
            const cartCount = document.getElementById('cart-count');
            const totalPrice = document.getElementById('total-price');
            let total = 0, count = 0;
            cartItems.innerHTML = cart.map(item => {
                total += item.price * item.qty;
                count += item.qty;
                return `<div class="cart-item"><img src="${item.img}"><div class="item-detail"><h4>${item.name}</h4><div class="item-price">${item.price.toLocaleString()} so'm</div></div></div>`;
            }).join('');
            cartCount.innerText = count;
            document.getElementById('cart-total-items').innerText = count;
            totalPrice.innerText = total.toLocaleString() + " so'm";
        }

        function toggleCart() {
            document.getElementById('cart-sidebar').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
        }
        function toggleMobileNav() {
            document.getElementById('mobile-nav').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
        }

        // TIMER
        let hours=8, mins=45, secs=30;
        setInterval(() => {
            secs--;
            if(secs<0){secs=59; mins--;}
            if(mins<0){mins=59; hours--;}
            document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
            document.getElementById('minutes').innerText = mins.toString().padStart(2, '0');
            document.getElementById('seconds').innerText = secs.toString().padStart(2, '0');
        }, 1000);