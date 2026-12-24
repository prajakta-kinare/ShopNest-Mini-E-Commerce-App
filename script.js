// PRODUCT DATA

const products = [

    {
        id: 1,
        name: "Classic Notebook",
        price: 120,
        category: "Stationery",
        icon: "📓"
    },

    {
        id: 2,
        name: "Pen Pack",
        price: 80,
        category: "Stationery",
        icon: "🖊️"
    },

    {
        id: 3,
        name: "Desk Lamp",
        price: 650,
        category: "Home",
        icon: "💡"
    },

    {
        id: 4,
        name: "Travel Bottle",
        price: 299,
        category: "Lifestyle",
        icon: "🧴"
    },

    {
        id: 5,
        name: "Canvas Tote",
        price: 249,
        category: "Accessories",
        icon: "👜"
    },

    {
        id: 6,
        name: "Wireless Mouse",
        price: 499,
        category: "Electronics",
        icon: "🖱️"
    },

    {
        id: 7,
        name: "Coffee Mug",
        price: 180,
        category: "Home",
        icon: "☕"
    },

    {
        id: 8,
        name: "Study Planner",
        price: 199,
        category: "Stationery",
        icon: "📔"
    }

];


// CART

let cart = {};

try {

    cart = JSON.parse(
        localStorage.getItem("cart") || "{}"
    );

} catch (error) {

    cart = {};

}


// DISPLAY PRODUCTS

function displayProducts() {

    const productList =
        document.getElementById("product-list");

    productList.innerHTML = products.map(product => `

        <div class="product-card">

            <div class="product-icon">
                ${product.icon}
            </div>

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p>₹${product.price}</p>

            <button class="add-button"
                onclick="addToCart(${product.id}, this)">

                Add to Cart

            </button>

        </div>

    `).join("");

}


// ADD TO CART

function addToCart(id, button) {

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

    showToast();

    button.textContent = "✓ Added!";

    button.classList.add("added");

    setTimeout(() => {

        button.textContent = "Add to Cart";

        button.classList.remove("added");

    }, 1200);


    const count =
        document.getElementById("cart-count");

    count.classList.add("pop");

    setTimeout(() => {

        count.classList.remove("pop");

    }, 250);

}


// SUCCESS NOTIFICATION

let toastTimer;

function showToast() {

    const toast =
        document.getElementById("toast");

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}


// CHANGE QUANTITY

function changeQuantity(id, delta) {

    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {

        delete cart[id];

    }

    saveCart();

}


// REMOVE ITEM

function removeItem(id) {

    delete cart[id];

    saveCart();

}


// CALCULATE TOTAL

function calculateTotals() {

    const subtotal = Object.keys(cart).reduce(

        (sum, id) => {

            const product = products.find(

                p => p.id === Number(id)

            );

            if (!product) return sum;

            return sum + product.price * cart[id];

        },

        0

    );


    const delivery =

        subtotal > 0 && subtotal < 500 ? 40 : 0;


    return {

        subtotal: subtotal,

        delivery: delivery,

        total: subtotal + delivery

    };

}


// SAVE CART

function saveCart() {

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    displayCart();

}


// DISPLAY CART

function displayCart() {

    const cartContent =

        document.getElementById("cart-content");


    const cartSummary =

        document.getElementById("cart-summary");


    const entries = Object.entries(cart).filter(

        ([id, quantity]) =>

            products.some(p => p.id === Number(id)) &&
            Number.isInteger(quantity) &&
            quantity > 0

    );


    const itemCount = entries.reduce(

        (sum, [, quantity]) => sum + quantity,

        0

    );


    document.getElementById("cart-count")

        .textContent = itemCount;


    if (entries.length === 0) {

        cartContent.innerHTML =

            "<p>Your cart is empty!</p>";

    }

    else {

        cartContent.innerHTML = `

            <table class="cart-table">

                <tr>

                    <th>Product</th>

                    <th>Quantity</th>

                    <th>Price</th>

                    <th>Action</th>

                </tr>


                ${entries.map(([id, quantity]) => {

                    const product = products.find(

                        p => p.id === Number(id)

                    );


                    return `

                        <tr>

                            <td>${product.name}</td>

                            <td>

                                <button class="quantity-btn"

                                    onclick="changeQuantity(${id}, -1)">

                                    -

                                </button>


                                ${quantity}


                                <button class="quantity-btn"

                                    onclick="changeQuantity(${id}, 1)">

                                    +

                                </button>

                            </td>


                            <td>

                                ₹${product.price * quantity}

                            </td>


                            <td>

                                <button class="remove-btn"

                                    onclick="removeItem(${id})">

                                    Remove

                                </button>

                            </td>

                        </tr>

                    `;

                }).join("")}

            </table>

        `;

    }


    const totals = calculateTotals();


    cartSummary.innerHTML = `

        <p>

            Subtotal: ₹${totals.subtotal}

        </p>


        <p>

            Delivery: ₹${totals.delivery}

        </p>


        <h3>

            Grand Total: ₹${totals.total}

        </h3>

    `;


    document.getElementById("checkout-button")

        .disabled = entries.length === 0;

}


// CHECKOUT PREVIEW

function checkout() {

    const totals = calculateTotals();

    const details =

        document.getElementById("checkout-details");


    const entries = Object.entries(cart).filter(

        ([id, quantity]) =>

            products.some(p => p.id === Number(id)) &&
            quantity > 0

    );


    details.innerHTML = `

        ${entries.map(([id, quantity]) => {

            const product = products.find(

                p => p.id === Number(id)

            );

            return `

                <p>

                    ${product.name} × ${quantity}

                    = ₹${product.price * quantity}

                </p>

            `;

        }).join("")}


        <hr>


        <p>Subtotal: ₹${totals.subtotal}</p>

        <p>Delivery: ₹${totals.delivery}</p>

        <h3>Total: ₹${totals.total}</h3>

    `;


    document.getElementById("checkout-dialog")

        .showModal();

}


// CHECKOUT BUTTON

document.getElementById("checkout-button")

    .addEventListener("click", checkout);


// CLOSE DIALOG

document.getElementById("close-dialog")

    .addEventListener("click", function() {

        document.getElementById("checkout-dialog")

            .close();

    });


// INITIAL DISPLAY

displayProducts();

displayCart();