// Telegram Bot Configuration
const TELEGRAM_BOT_TOKEN = '8317987400:AAFjCANyA9LU9oa0OLOtlgaE2G5NGOsKgpw';
const TELEGRAM_CHAT_ID = '5562993440';

// Product Data
const products = {
    1: {
        name: "Ethiopian Yirgacheffe",
        price: "$4.50",
        description: "Our Ethiopian Yirgacheffe is sourced from small farms in the famed Yirgacheffe region of Ethiopia. Known for its bright acidity and complex floral notes, this coffee is perfect for those who appreciate a vibrant cup.",
        notes: "Blueberry, Lemon, Jasmine, Bergamot",
        brewing: "We recommend brewing with a pour-over method to bring out the delicate floral and fruity notes. Use water at 200°F and a medium grind.",
        image: "./image/Ethiopian-Yirgacheffe..jpeg",
        rating: "4.8 (120 reviews)"
    },
    2: {
        name: "Colombian Supremo",
        price: "$4.25",
        description: "Colombian Supremo is our most popular dark roast, offering a well-balanced cup with rich body and smooth finish. Grown in the high-altitude regions of Colombia's Andes mountains.",
        notes: "Caramel, Dark Chocolate, Almond, Citrus",
        brewing: "Excellent for espresso or French press brewing. The full body and chocolate notes shine through with these methods.",
        image: "./image/Colombian-Supremo.jpeg",
        rating: "4.6 (95 reviews)"
    },
    3: {
        name: "Guatemalan Antigua",
        price: "$4.75",
        description: "Grown in the volcanic soil of Guatemala's Antigua Valley, this coffee boasts a rich, full body with spicy undertones. The unique microclimate contributes to its distinctive flavor profile.",
        notes: "Dark Chocolate, Spice, Apple, Brown Sugar",
        brewing: "Works beautifully with a drip brewer or as a cold brew. The chocolate and spice notes become more pronounced as it cools.",
        image: "./image/guatemalan-antigua..jpeg",
        rating: "4.9 (150 reviews)"
    },
    4: {
        name: "Sumatra Mandheling",
        price: "$5.00",
        description: "Sumatra Mandheling is known for its earthy, complex flavor profile and low acidity. Processed using the unique wet-hulling method that gives it a distinctive syrupy body.",
        notes: "Earthy, Cedar, Dark Chocolate, Herbal",
        brewing: "Best enjoyed with a French press or espresso machine to highlight its full body and earthy characteristics.",
        image: "./image/Sumatra-Mandheling..jpeg", 
        rating: "4.7 (85 reviews)"
    },
    5: {
        name: "Costa Rican Tarrazú",
        price: "$4.80",
        description: "From the renowned Tarrazú region of Costa Rica, this light roast coffee offers bright acidity and clean flavors. Grown at high elevations, it's known for its exceptional quality.",
        notes: "Orange, Honey, Brown Sugar, Walnut",
        brewing: "Perfect for pour-over or AeroPress brewing. Use a slightly finer grind to extract the bright citrus notes.",
        image: "./image/Costa-Rican-Tarrazú.jpeg",
        rating: "4.5 (70 reviews)"
    },
    6: {
        name: "Brazilian Santos",
        price: "$4.00",
        description: "Brazilian Santos is a smooth, approachable coffee with mild acidity and nutty flavors. As Brazil's most famous coffee, it's known for its consistent quality and easy-drinking character.",
        notes: "Nutty, Milk Chocolate, Caramel, Mild Citrus",
        brewing: "Versatile brewing options - works well with drip, French press, or even as a base for specialty coffee drinks.",
        image: "./image/Brazilian-Santos.jpeg",
        rating: "4.4 (60 reviews)"
    }
};

// Shopping cart data
let cart = [];

// DOM Elements
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const slideshowContainer = document.getElementById('slideshow-container');
const slides = document.querySelectorAll('.slide');
const slideDots = document.querySelectorAll('.slide-dot');
const prevButton = document.getElementById('prev-slide');
const nextButton = document.getElementById('next-slide');
const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
const productModal = document.getElementById('product-modal');
const closeModalButton = document.getElementById('close-modal');
const orderNowButton = document.getElementById('order-now-btn');
const orderModal = document.getElementById('order-modal');
const closeOrderModalButton = document.getElementById('close-order-modal');
const cancelOrderButton = document.getElementById('cancel-order');
const successModal = document.getElementById('success-modal');
const closeSuccessModalButton = document.getElementById('close-success-modal');
const contactSuccessModal = document.getElementById('contact-success-modal');
const closeContactSuccessModal = document.getElementById('close-contact-success-modal');
const orderForm = document.getElementById('order-form');
const orderSummaryElement = document.getElementById('order-summary');
const contactForm = document.getElementById('contact-form');

// Navbar buttons
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const mobileSearchBtn = document.getElementById('mobile-search-btn');
const mobileSearchContainer = document.getElementById('mobile-search-container');
const mobileSearchInput = document.getElementById('mobile-search-input');
const notificationBtn = document.getElementById('notification-btn');
const mobileNotificationBtn = document.getElementById('mobile-notification-btn');
const notificationModal = document.getElementById('notification-modal');
const closeNotificationModal = document.getElementById('close-notification-modal');
const clearNotificationsBtn = document.getElementById('clear-notifications');
const cartBtn = document.getElementById('cart-btn');
const mobileCartBtn = document.getElementById('mobile-cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartModal = document.getElementById('close-cart-modal');
const continueShoppingBtn = document.getElementById('continue-shopping');
const checkoutBtn = document.getElementById('checkout-btn');
const userBtn = document.getElementById('user-btn');
const mobileUserBtn = document.getElementById('mobile-user-btn');
const userModal = document.getElementById('user-modal');
const closeUserModal = document.getElementById('close-user-modal');

// Cart elements
const cartCount = document.getElementById('cart-count');
const mobileCartCount = document.getElementById('mobile-cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const emptyCartMessage = document.getElementById('empty-cart-message');

// Current state
let currentSlide = 0;
let currentProduct = null;
let slideInterval;

// Mobile menu toggle
mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    if (!mobileMenu.contains(event.target) && !mobileMenuButton.contains(event.target)) {
        mobileMenu.classList.add('hidden');
    }
});

// Search functionality
searchBtn.addEventListener('click', () => {
    searchInput.classList.toggle('hidden');
    searchInput.classList.toggle('search-expanded');
    if (!searchInput.classList.contains('hidden')) {
        searchInput.focus();
    }
});

mobileSearchBtn.addEventListener('click', () => {
    mobileSearchContainer.classList.toggle('hidden');
    if (!mobileSearchContainer.classList.contains('hidden')) {
        mobileSearchInput.focus();
    }
});

// Search input handler
searchInput.addEventListener('input', handleSearch);
mobileSearchInput.addEventListener('input', handleSearch);

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    if (searchTerm.length > 0) {
        console.log(`Searching for: ${searchTerm}`);
    }
}

// Notification functionality
notificationBtn.addEventListener('click', () => {
    notificationModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

mobileNotificationBtn.addEventListener('click', () => {
    notificationModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    mobileMenu.classList.add('hidden');
});

closeNotificationModal.addEventListener('click', () => {
    notificationModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

clearNotificationsBtn.addEventListener('click', () => {
    alert('Notifications cleared!');
    notificationModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Cart functionality
function updateCart() {
    // Update cart count
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = itemCount;
    mobileCartCount.textContent = itemCount;
    
    // Update cart modal
    renderCartItems();
    
    // Update cart total
    const total = cart.reduce((sum, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return sum + (price * item.quantity);
    }, 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMessage.classList.remove('hidden');
        return;
    }
    
    emptyCartMessage.classList.add('hidden');
    
    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'flex items-center justify-between p-3 bg-gray-50 rounded-lg';
        itemElement.innerHTML = `
            <div class="flex items-center">
                <div class="w-12 h-12 bg-cover bg-center rounded-md mr-3" style="background-image: url('${item.image}')"></div>
                <div>
                    <h4 class="font-bold coffee-text">${item.name}</h4>
                    <p class="text-sm text-gray-600">${item.price} × ${item.quantity}</p>
                </div>
            </div>
            <div class="flex items-center">
                <button class="remove-from-cart text-red-500 hover:text-red-700 mr-2" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
                <span class="font-bold coffee-text">$${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = e.target.closest('button').getAttribute('data-index');
            cart.splice(index, 1);
            updateCart();
        });
    });
}

cartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

mobileCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeCartModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

continueShoppingBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    cartModal.style.display = 'none';
    orderModal.style.display = 'block';
    
    // Create order summary
    const summary = cart.map(item => 
        `${item.name} (${item.quantity} × ${item.price})`
    ).join('\n');
    
    const total = cart.reduce((sum, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return sum + (price * item.quantity);
    }, 0);
    
    orderSummaryElement.textContent = `${summary}\n\nTotal: $${total.toFixed(2)}`;
    currentProduct = { name: 'Multiple Items', price: `$${total.toFixed(2)}` };
});

// User account functionality
userBtn.addEventListener('click', () => {
    userModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

mobileUserBtn.addEventListener('click', () => {
    userModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    mobileMenu.classList.add('hidden');
});

closeUserModal.addEventListener('click', () => {
    userModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// CONTACT FORM FUNCTIONALITY - FIXED
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data from the contact form
        const email = document.getElementById('contact-email').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;
        
        // Get name from the form if it exists
        let name = '';
        const nameInput = document.getElementById('contact-name');
        if (nameInput) {
            name = nameInput.value;
        } else {
            // If no name field, use email as identifier
            name = email.split('@')[0] || 'Anonymous User';
        }
        
        // Prepare subject text
        const subjectText = {
            'general': 'General Inquiry',
            'feedback': 'Feedback',
            'event': 'Event Booking',
            'wholesale': 'Wholesale Inquiry',
            'careers': 'Careers',
            'other': 'Other'
        }[subject] || 'General Inquiry';
        
        // Prepare message for Telegram
        const telegramMessage = `
📧 *New Contact Form Submission from Coffee Shop Website* 📧

*Contact Details:*
• *Name:* ${name || 'Not provided'}
• *Email:* ${email}
• *Subject:* ${subjectText}

*Message:*
${message}

*Submission Time:* ${new Date().toLocaleString()}

*Please respond within 24 hours.*
        `;
        
        try {
            // Send to Telegram bot
            const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: telegramMessage,
                    parse_mode: 'Markdown'
                })
            });
            
            if (response.ok) {
                // Show success modal
                if (contactSuccessModal) {
                    contactSuccessModal.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                } else {
                    alert('Message sent successfully to Telegram! We will contact you soon.');
                }
                
                // Reset form
                contactForm.reset();
            } else {
                alert('There was an error sending your message. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('There was an error sending your message. Please try again.');
        }
    });
}

// Close contact success modal
if (closeContactSuccessModal) {
    closeContactSuccessModal.addEventListener('click', () => {
        contactSuccessModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// SLIDESHOW FUNCTIONALITY WITH SCROLLING
function showSlide(n) {
    // Calculate new slide index
    currentSlide = (n + slides.length) % slides.length;
    
    // Scroll to the slide
    if (slideshowContainer) {
        slideshowContainer.scrollTo({
            left: currentSlide * slideshowContainer.offsetWidth,
            behavior: 'smooth'
        });
    }
    
    // Update dots
    updateSlideDots();
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Update slide dots
function updateSlideDots() {
    slideDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Handle scroll to update current slide
if (slideshowContainer) {
    slideshowContainer.addEventListener('scroll', () => {
        if (!slideshowContainer) return;
        
        const scrollPosition = slideshowContainer.scrollLeft;
        const slideWidth = slideshowContainer.offsetWidth;
        const newSlide = Math.round(scrollPosition / slideWidth);
        
        if (newSlide !== currentSlide && !isNaN(newSlide)) {
            currentSlide = newSlide;
            updateSlideDots();
        }
    });
}

// Start slideshow
function startSlideShow() {
    if (slides.length > 0) {
        slideInterval = setInterval(nextSlide, 5000);
    }
}

// Event listeners for slideshow controls
if (prevButton) {
    prevButton.addEventListener('click', () => {
        prevSlide();
        resetSlideInterval();
    });
}

if (nextButton) {
    nextButton.addEventListener('click', () => {
        nextSlide();
        resetSlideInterval();
    });
}

// Event listeners for slide dots
slideDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        resetSlideInterval();
    });
});

// Reset slide interval when user interacts
function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideShow();
}

// Product detail modal functionality
viewDetailsButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productId = button.getAttribute('data-product');
        currentProduct = products[productId];
        
        if (currentProduct) {
            // Populate modal with product data
            document.getElementById('modal-product-name').textContent = currentProduct.name;
            document.getElementById('modal-product-price').textContent = currentProduct.price;
            document.getElementById('modal-product-description').textContent = currentProduct.description;
            document.getElementById('modal-product-notes').textContent = currentProduct.notes;
            document.getElementById('modal-product-brewing').textContent = currentProduct.brewing;
            document.getElementById('modal-product-rating').textContent = currentProduct.rating;
            document.getElementById('modal-product-image').style.backgroundImage = `url('${currentProduct.image}')`;
            
            // Show modal
            productModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close product modal
closeModalButton.addEventListener('click', () => {
    productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const modals = [
        productModal, orderModal, successModal, contactSuccessModal,
        notificationModal, cartModal, userModal
    ];
    
    modals.forEach(modal => {
        if (modal && event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Order now button in product modal
if (orderNowButton) {
    orderNowButton.addEventListener('click', () => {
        if (currentProduct) {
            // Update order summary
            orderSummaryElement.textContent = `${currentProduct.name} - ${currentProduct.price}`;
            
            // Close product modal and open order modal
            productModal.style.display = 'none';
            orderModal.style.display = 'block';
        }
    });
}

// Close order modal
closeOrderModalButton.addEventListener('click', () => {
    orderModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

cancelOrderButton.addEventListener('click', () => {
    orderModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close success modals
closeSuccessModalButton.addEventListener('click', () => {
    successModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    if (orderForm) orderForm.reset();
});

if (closeContactSuccessModal) {
    closeContactSuccessModal.addEventListener('click', () => {
        contactSuccessModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Add to cart button functionality
const addToCartButton = document.getElementById('add-to-cart');
if (addToCartButton) {
    addToCartButton.addEventListener('click', () => {
        if (currentProduct) {
            // Check if product is already in cart
            const existingItemIndex = cart.findIndex(item => item.name === currentProduct.name);
            
            if (existingItemIndex !== -1) {
                // Increase quantity
                cart[existingItemIndex].quantity += 1;
            } else {
                // Add new item
                cart.push({
                    name: currentProduct.name,
                    price: currentProduct.price,
                    image: currentProduct.image,
                    quantity: 1
                });
            }
            
            updateCart();
            alert(`${currentProduct.name} has been added to your cart!`);
            productModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Handle order form submission
if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const instructions = document.getElementById('instructions').value;
        
        // Prepare message for Telegram
        let message = '';
        
        if (cart.length > 0) {
            // Cart order
            const items = cart.map(item => 
                `• ${item.name} (${item.quantity} × ${item.price})`
            ).join('\n');
            
            const total = cart.reduce((sum, item) => {
                const price = parseFloat(item.price.replace('$', ''));
                return sum + (price * item.quantity);
            }, 0);
            
            message = `
🛒 *New Coffee Order from Brew & Bean Website* 🛒

*Order Items:*
${items}

*Total:* $${total.toFixed(2)}

*Customer Details:*
• *Name:* ${name}
• *Phone:* ${phone}
• *Email:* ${email}

*Special Instructions:* ${instructions || 'None'}

*Order Time:* ${new Date().toLocaleString()}
            `;
            
            // Clear cart after order
            cart = [];
            updateCart();
        } else if (currentProduct) {
            // Single product order
            message = `
🛒 *New Coffee Order from Brew & Bean Website* 🛒

*Product:* ${currentProduct.name}
*Price:* ${currentProduct.price}

*Customer Details:*
• *Name:* ${name}
• *Phone:* ${phone}
• *Email:* ${email}

*Special Instructions:* ${instructions || 'None'}

*Order Time:* ${new Date().toLocaleString()}
            `;
        } else {
            alert('No product selected for ordering!');
            return;
        }
        
        try {
            // Send to Telegram bot
            const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'Markdown'
                })
            });
            
            if (response.ok) {
                // Show success modal
                orderModal.style.display = 'none';
                successModal.style.display = 'block';
            } else {
                alert('There was an error sending your order. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('There was an error sending your order. Please try again.');
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
        }
    });
});

// Initialize slideshow on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize slide dots
    updateSlideDots();
    
    // Start slideshow
    startSlideShow();
});