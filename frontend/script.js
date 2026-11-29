// Stores all products added to the cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

cartCount = cart.length;
if(document.getElementById("cartCount"))
{
    document.getElementById("cartCount").innerHTML = cartCount;
}

// Add product to cart
// Add product to cart

async function addToCart(product, price, image)
{
    try
    {
        // Get the latest products and stock from database
        let response = await fetch("http://localhost:8080/products");

        if (!response.ok)
        {
            throw new Error("Could not fetch product stock");
        }

        let products = await response.json();

        // Find the selected product
        let databaseProduct = products.find(
            p => p.name === product
        );

        if (!databaseProduct)
        {
            console.error("Product not found in database");
            return;
        }

        // Get available stock
        let availableStock = databaseProduct.stock;

        // Get latest cart from localStorage
        let cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];

        // Find product in cart
        let found = false;

        for (let i = 0; i < cart.length; i++)
        {
            if (cart[i].name === product)
            {
                found = true;

                // Check stock before increasing quantity
                if (cart[i].quantity >= availableStock)
                {
                    showCartMessage(
                        "Only " + availableStock +
                        " units available in stock!"
                    );

                    return;
                }

                cart[i].quantity++;

                break;
            }
        }

        // If product is not already in cart
        if (!found)
        {
            // Do not add if out of stock
            if (availableStock <= 0)
            {
                showCartMessage("This product is out of stock!");

                return;
            }

            cart.push({
                name: product,
                price: price,
                image: image || "",
                quantity: 1
            });
        }

        // Save updated cart
        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        // Update cart count
        let cartCount = 0;

        for (let i = 0; i < cart.length; i++)
        {
            cartCount += cart[i].quantity;
        }

        if (document.getElementById("cartCount"))
        {
            document.getElementById("cartCount").innerHTML =
                cartCount;
        }

        showCartMessage("Product added to cart!");

    }
    catch(error)
    {
        console.error("Cart error:", error);
        showCartMessage("Could not add product. Please try again.");
    }
}


// Display cart messages
function showCartMessage(message)
{
    let msg = document.getElementById("message");

    if (msg)
    {
        msg.textContent = message;
        msg.style.display = "block";

        setTimeout(function()
        {
            msg.style.display = "none";
        }, 2000);
    }
}
function addToWishlist(id)
{
    fetch("http://localhost:8080/products")
    .then(response => response.json())
    .then(products =>
    {
        let product = products.find(p => p.id === id);

        if(!product)
        {
            alert("Product not found!");
            return;
        }

        let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];

        let alreadyExists = false;

        for(let i = 0; i < wishlist.length; i++)
        {
            if(wishlist[i].id === product.id)
            {
                alreadyExists = true;
                break;
            }
        }

        if(alreadyExists)
        {
            alert("❤️ Product is already in your wishlist!");
            return;
        }

        wishlist.push(product);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        alert("❤️ Added to wishlist!");
    })
    .catch(error =>
    {
        console.error("Error adding to wishlist:", error);
    });
}

// View Cart (Temporary)
function viewCart()
{
    if(cart.length === 0)
    {
        alert("Your cart is empty.");
        return;
    }

    let message = "🛒 YOUR CART\n\n";
    let total = 0;

    for(let i = 0; i < cart.length; i++)
    {
        message += (i + 1) + ". " + cart[i].name +
                   " - ₹" + cart[i].price + "\n";

        total += cart[i].price;
    }

    message += "\n-----------------------";
    message += "\nTotal = ₹" + total;

    alert(message);
}
function adminLogin()
{
    let username = document.getElementById("adminUser").value.trim();
    let password = document.getElementById("adminPass").value.trim();

    let strongPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(username === "")
    {
        document.getElementById("adminError").innerHTML =
        "Enter username.";
        return;
    }

    if(!strongPassword.test(password))
    {
        document.getElementById("adminError").innerHTML =
        "Password must contain 8+ characters, uppercase, lowercase, number and special symbol.";
        return;
    }

    window.location.href = "admin.html";
}
function viewDetails(product)
{
    localStorage.setItem("selectedProduct", product);
    window.location.href = "product.html";
}
const products = {

laptop1:{
name:"Dell Inspiron Laptop",
price:45000,
image:"laptop.jpg",
stock:"✔ In Stock",
description:"Dell Inspiron Laptop with Intel Core i5, 16GB RAM and 512GB SSD.",
specs:[
"Intel Core i5 Processor",
"16GB RAM",
"512GB SSD",
"Windows 11",
"15.6 inch Display"
]
},

laptop2:{
name:"HP Pavilion Laptop",
price:55000,
image:"laptop1.jpg",
stock:"✔ In Stock",
description:"HP Pavilion with Intel Core i7 Processor.",
specs:[
"Intel Core i7",
"16GB RAM",
"1TB SSD",
"Windows 11",
"15.6 inch Display"
]
},

phone1:{
name:"Samsung Galaxy",
price:18999,
image:"phone.jpg",
stock:"✔ In Stock",
description:"Samsung Galaxy smartphone with AMOLED display.",
specs:[
"8GB RAM",
"128GB Storage",
"5000mAh Battery",
"50MP Camera"
]
},

phone2:{
name:"Redmi Note",
price:21999,
image:"phone.jpg",
stock:"✔ In Stock",
description:"Redmi Note with Snapdragon Processor.",
specs:[
"8GB RAM",
"256GB Storage",
"5000mAh Battery",
"120Hz Display"
]
},

iphone1:{
name:"iPhone 15",
price:79999,
image:"iphone.jpg",
stock:"Low Stock",
description:"Apple iPhone 15 with A16 Bionic Chip.",
specs:[
"128GB Storage",
"48MP Camera",
"OLED Display",
"Face ID"
]
},

iphone2:{
name:"iPhone 16",
price:92999,
image:"iphone1.jpg",
stock:"Low Stock",
description:"Latest Apple iPhone 16.",
specs:[
"256GB Storage",
"A18 Chip",
"48MP Camera",
"OLED Display"
]
},

mouse1:{
name:"Wireless Mouse",
price:699,
image:"mouse1.jpg",
stock:"✔ In Stock",
description:"Wireless optical mouse.",
specs:[
"USB Receiver",
"1600 DPI",
"Battery Included"
]
},

mouse2:{
name:"Gaming Mouse",
price:999,
image:"mouse.jpg",
stock:"✔ In Stock",
description:"RGB Gaming Mouse.",
specs:[
"6400 DPI",
"RGB Lighting",
"6 Buttons"
]
},

keyboard1:{
name:"Mechanical Keyboard",
price:1999,
image:"keyboard.jpg",
stock:"✔ In Stock",
description:"Mechanical keyboard for programmers.",
specs:[
"Blue Switches",
"RGB",
"USB"
]
},

keyboard2:{
name:"Gaming Keyboard",
price:2999,
image:"keyboard1.jpg",
stock:"Out Of Stock",
description:"Gaming keyboard with RGB.",
specs:[
"Mechanical Keys",
"RGB",
"USB"
]
},

headset1:{
name:"Wireless Headset",
price:3499,
image:"headset.jpg",
stock:"✔ In Stock",
description:"Bluetooth wireless headset.",
specs:[
"40 Hours Battery",
"Noise Cancellation"
]
},

watch1:{
name:"Smart Watch",
price:5999,
image:"smartwatch.jpg",
stock:"✔ In Stock",
description:"Fitness Smart Watch.",
specs:[
"Heart Rate",
"Sleep Tracking",
"Bluetooth Calling"
]
}

};

if(document.getElementById("productImage") &&
   document.getElementById("productSpecs"))
{
    let databaseProduct =
        localStorage.getItem("selectedDatabaseProduct");

    if(databaseProduct)
    {
        let p = JSON.parse(databaseProduct);

        document.getElementById("productImage").src = p.image;

        document.getElementById("productName").innerHTML = p.name;

        document.getElementById("productPrice").innerHTML =
            "₹" + p.price;

        let stockText = "";

        if(p.stock === 0)
        {
            stockText = "Out Of Stock";
        }
        else if(p.stock <= 10)
        {
            stockText = "Low Stock";
        }
        else if(p.stock >= 50)
        {
            stockText = "✔ In Stock";
        }
        else
        {
            stockText = "Average Stock";
        }

        document.getElementById("productStock").innerHTML =
            stockText;

        document.getElementById("productDescription").innerHTML =
            p.description;

        let list = "";

        if(p.description)
        {
            list += "<li>" + p.description + "</li>";
        }

        document.getElementById("productSpecs").innerHTML =
            list;

        document.getElementById("addCartBtn").onclick =
        function()
        {
            addToCart(p.name, p.price, p.image);
        };
    }
}

async function displayCart()
{
    const cartItems = document.getElementById("cartItems");

    if (!cartItems)
    {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Fetch current stock from database
    let response = await fetch("http://localhost:8080/products");
    let products = await response.json();

    // Correct quantities that exceed available stock
    for (let i = 0; i < cart.length; i++)
    {
        let dbProduct = products.find(
            p => p.name === cart[i].name
        );

        if (dbProduct)
        {
            cart[i].stock = dbProduct.stock;

            if (cart[i].quantity > dbProduct.stock)
            {
                cart[i].quantity = dbProduct.stock;
            }
        }
    }

    // Remove products that are now out of stock
    cart = cart.filter(item => item.quantity > 0);

    localStorage.setItem("cart", JSON.stringify(cart));

    let html = "";
    let total = 0;

    if (cart.length === 0)
    {
        document.getElementById("emptyCart").style.display = "block";
        document.getElementById("checkoutBtn").style.display = "none";
        document.getElementById("grandTotal").innerHTML = "";
        cartItems.innerHTML = "";
        return;
    }

    document.getElementById("emptyCart").style.display = "none";
    document.getElementById("checkoutBtn").style.display = "inline-block";

    for (let i = 0; i < cart.length; i++)
    {
        let subtotal = cart[i].price * cart[i].quantity;

        total += subtotal;

        let maxStock = cart[i].stock ?? 0;

        html += `
            <div class="cart-card">

                <img src="${cart[i].image}" class="cart-image">

                <div class="cart-info">

                    <h2>${cart[i].name}</h2>

                    <p>Price : ₹${cart[i].price}</p>

                    <p>Available Stock : ${maxStock}</p>

                    <div class="quantity-box">

                        <button onclick="decreaseQuantity(${i})">-</button>

                        <span>${cart[i].quantity}</span>

                        <button
                            onclick="increaseQuantity(${i})"
                            ${cart[i].quantity >= maxStock ? "disabled" : ""}>
                            +
                        </button>

                    </div>

                    <p><b>Subtotal : ₹${subtotal}</b></p>

                    <button class="remove-btn"
                            onclick="removeItem(${i})">
                        Remove
                    </button>

                </div>

            </div>
        `;
    }

    cartItems.innerHTML = html;

    document.getElementById("grandTotal").innerHTML =
        "Grand Total : ₹" + total;
}

async function increaseQuantity(index)
{
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!cart[index])
    {
        return;
    }

    try
    {
        let response = await fetch("http://localhost:8080/products");
        let products = await response.json();

        let dbProduct = products.find(
            p => p.name === cart[index].name
        );

        if (!dbProduct)
        {
            alert("Product not found in database!");
            return;
        }

        let availableStock = dbProduct.stock;

        if (cart[index].quantity >= availableStock)
        {
            alert("Only " + availableStock + " units available!");
            return;
        }

        cart[index].quantity++;

        cart[index].stock = availableStock;

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
    }
    catch(error)
    {
        console.error("Error checking stock:", error);
    }
}
function decreaseQuantity(index)
{
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity--;

    if(cart[index].quantity<=0)
    {
        cart.splice(index,1);
    }

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();
}

function removeItem(index)
{

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}
function showCheckoutTotal()
{

    if(document.getElementById("checkoutTotal")==null)
    return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    for(let i = 0; i < cart.length; i++)
{
    total += cart[i].price * cart[i].quantity;
}

    document.getElementById("checkoutTotal").innerHTML =
    "Grand Total : ₹" + total;

}

async function placeOrder()
{
    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let address = document.getElementById("address").value.trim();
    let city = document.getElementById("city").value.trim();
    let state = document.getElementById("state").value.trim();
    let pincode = document.getElementById("pincode").value.trim();

    let message =
        document.getElementById("checkoutMessage");


    // ===============================
    // VALIDATION
    // ===============================

    if(name == "" || phone == "" || email == "" ||
       address == "" || city == "" ||
       state == "" || pincode == "")
    {
        message.style.color = "red";
        message.innerHTML =
            "Please fill all the fields.";
        return;
    }


    if(phone.length != 10 || isNaN(phone))
    {
        message.style.color = "red";
        message.innerHTML =
            "Enter a valid 10-digit phone number.";
        return;
    }


    if(!email.includes("@") || !email.includes("."))
    {
        message.style.color = "red";
        message.innerHTML =
            "Enter a valid email.";
        return;
    }


    if(pincode.length != 6 || isNaN(pincode))
    {
        message.style.color = "red";
        message.innerHTML =
            "Enter a valid pincode.";
        return;
    }


    // ===============================
    // GET CART
    // ===============================

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    if(cart.length === 0)
    {
        message.style.color = "red";
        message.innerHTML =
            "Your cart is empty.";
        return;
    }


    // ===============================
    // CALCULATE TOTAL
    // ===============================

    let total = 0;

    for(let i = 0; i < cart.length; i++)
    {
        total +=
            cart[i].price *
            cart[i].quantity;
    }


    // ===============================
    // PAYMENT METHOD
    // ===============================

    let paymentOptions =
        document.getElementsByName("payment");

    let paymentMethod =
        "Cash on Delivery";


    if(paymentOptions[1].checked)
    {
        paymentMethod = "UPI";
    }
    else if(paymentOptions[2].checked)
    {
        paymentMethod =
            "Credit / Debit Card";
    }


    // ===============================
    // CREATE ORDER
    // ===============================

    let order =
    {
        customerName: name,
        phone: phone,
        email: email,
        address: address,
        city: city,
        state: state,
        pincode: pincode,
        paymentMethod: paymentMethod,
        totalAmount: total
    };


    // ===============================
    // CREATE ORDER ITEMS
    // ===============================

    let items = [];


    for(let i = 0; i < cart.length; i++)
    {
        items.push(
        {
            productName: cart[i].name,
            quantity: cart[i].quantity
        });
    }


    // ===============================
    // SEND ORDER TO BACKEND
    // ===============================

    let orderData =
    {
        order: order,
        items: items
    };


    try
    {
        let response =
            await fetch(
                "http://localhost:8080/orders",
                {
                    method: "POST",

                    headers:
                    {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(orderData)
                }
            );


        // ===============================
        // CHECK RESPONSE
        // ===============================

        if(!response.ok)
        {
            let errorText =
                await response.text();

            throw new Error(errorText);
        }


        let savedOrder =
            await response.json();


        // ===============================
        // SUCCESS
        // ===============================

        alert(
            "✅ Order Placed Successfully!\n\n" +
            "Order ID : INV" +
            savedOrder.id +
            "\n\nThank you for shopping!"
        );


        // Clear cart
        localStorage.removeItem("cart");


        // Go to home
        window.location.href =
            "home.html";

    }
    catch(error)
    {
        console.error(
            "Order error:",
            error
        );

        message.style.color = "red";

        message.innerHTML =
            "Unable to place order. " +
            "Please try again.";
    }
}
// ================= SEARCH PRODUCTS =================

function searchProducts()
{
    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.getElementsByClassName("product-card");

    let found = false;

    for(let i = 0; i < cards.length; i++)
    {

        let productName = cards[i]
        .getElementsByTagName("h3")[0]
        .innerText
        .toLowerCase();

        if(productName.includes(input))
        {

            cards[i].style.display = "block";

            found = true;

        }
        else
        {

            cards[i].style.display = "none";

        }

    }

    if(document.getElementById("noProducts"))
    {

        if(found)
        {
            document.getElementById("noProducts").style.display = "none";
        }
        else
        {
            document.getElementById("noProducts").style.display = "block";
        }

    }

}
// ================= CATEGORY FILTER =================

function filterProducts(category)
{
    let cards = document.getElementsByClassName("product-card");

    for(let i = 0; i < cards.length; i++)
    {
        if(category === "all")
        {
            cards[i].style.display = "block";
        }
        else
        {
            if(cards[i].dataset.category === category)
            {
                cards[i].style.display = "block";
            }
            else
            {
                cards[i].style.display = "none";
            }
        }
    }

    // Clear search box when filtering
    document.getElementById("search").value = "";

    // Hide "No Products Found" message
    if(document.getElementById("noProducts"))
    {
        document.getElementById("noProducts").style.display = "none";
    }
}
async function signup()
{
    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if(password !== confirmPassword)
    {
        alert("Passwords do not match!");
        return;
    }

    const response = await fetch("http://localhost:8080/users/signup",
    {
        method:"POST",

        headers:
        {
            "Content-Type":"application/json"
        },

        body:JSON.stringify(
        {
            fullname:fullname,
            email:email,
            username:username,
            password:password,
            role:"USER"
        })
    });

    if(response.ok)
    {
        alert("✅ Account Created Successfully!");

        window.location.href="userlogin.html";
    }
    else
    {
        const message = await response.text();
        alert(message);
    }
}
async function login()
{
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const roleElement = document.querySelector('input[name="role"]:checked');

    const loginMessage = document.getElementById("loginMessage");

    if(username === "" || password === "")
    {
        loginMessage.innerHTML =
        "Please enter username and password.";

        return;
    }

    if(roleElement === null)
    {
        loginMessage.innerHTML =
        "Please select User or Admin.";

        return;
    }

    const selectedRole = roleElement.value;

    try
    {
        const response = await fetch(
            "http://localhost:8080/users/login",
            {
                method: "POST",

                headers:
                {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(
                {
                    username: username,
                    password: password
                })
            }
        );

        const result = await response.text();

        console.log("Response status:", response.status);
        console.log("Response:", result);

        if(response.ok)
        {
            const actualRole = result.trim();

            if(actualRole !== selectedRole)
            {
                loginMessage.innerHTML =
                "Selected role does not match your account.";

                return;
            }

            alert("✅ Login Successful!");

// Store login status for this browser tab
sessionStorage.setItem("isLoggedIn", "true");
sessionStorage.setItem("userRole", actualRole);

if(actualRole === "ADMIN")
{
    window.location.href = "admin.html";
}
else
{
    window.location.href = "home.html";
}
        }
        else
        {
            loginMessage.innerHTML =
            "❌ " + result;
        }
    }
    catch(error)
    {
        console.error("Login error:", error);

        loginMessage.innerHTML =
        "❌ Cannot connect to backend. Make sure Spring Boot is running.";
    }
}
const productForm = document.getElementById("productForm");
if(productForm)
{
    productForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const product = {
            name: document.getElementById("productName").value,
            category: document.getElementById("productCategory").value,
            price: document.getElementById("productPrice").value,
            stock: document.getElementById("productStock").value,
            sold: 0,
            description: document.getElementById("productDescription").value,
            image: document.getElementById("productImage").value
        };

        console.log(product);

        fetch("http://localhost:8080/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        })
        .then(response => {
            if(!response.ok) {
                throw new Error("Failed to add product");
            }

            return response.json();
        })
        .then(data => {
            console.log("Product saved:", data);
            alert("Product added successfully!");

            productForm.reset();
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Failed to add product.");
        });

    });
}
// ===============================
// LOAD INVENTORY FROM DATABASE
// ===============================

function loadInventory()
{
    const inventoryTableBody =
        document.getElementById("inventoryTableBody");

    if(!inventoryTableBody)
    {
        return;
    }

    fetch("http://localhost:8080/products")
    .then(response =>
    {
        if(!response.ok)
        {
            throw new Error("Failed to fetch products");
        }

        return response.json();
    })
    .then(products =>
    {
        console.log("Products from database:", products);

        inventoryTableBody.innerHTML = "";

        for(let i = 0; i < products.length; i++)
        {
            let product = products[i];

            let status = "";
            let statusClass = "";
            let recommendation = "";

            if(product.stock === 0)
            {
                status = "Out Of Stock";
                statusClass = "out";
                recommendation = "Restock Immediately";
            }
            else if(product.stock <= 10)
            {
                status = "Low Stock";
                statusClass = "low";
                recommendation = "Order More Units";
            }
            else if(product.stock >= 50)
            {
                status = "Over Stock";
                statusClass = "over";
                recommendation = "Reduce Purchase";
            }
            else
            {
                status = "Normal";
                statusClass = "normal";
                recommendation = "Maintain Stock";
            }

            inventoryTableBody.innerHTML += `
                <tr>

                    <td>
                        <strong>${product.name}</strong>
                    </td>

                    <td>${product.stock}</td>

                    <td>${product.sold}</td>

                    <td>
                        <span class="status ${statusClass}">
                            ${status}
                        </span>
                    </td>

                    <td>${recommendation}</td>

                </tr>
            `;
        }
    })
    .catch(error =>
    {
        console.error("Error loading inventory:", error);
    });
}
// ===============================
/* =====================================
   LOAD PRODUCTS FROM DATABASE
===================================== */

function loadProducts()
{
    const productsContainer =
        document.getElementById("productsContainer");

    if (!productsContainer)
    {
        return;
    }

    fetch("http://localhost:8080/products")
    .then(response =>
    {
        if (!response.ok)
        {
            throw new Error("Failed to fetch products");
        }

        return response.json();
    })
    .then(products =>
    {
        console.log("Products from database:", products);

        productsContainer.innerHTML = "";

        const noProducts =
            document.getElementById("noProducts");

        if (products.length === 0)
        {
            if (noProducts)
            {
                noProducts.style.display = "block";
            }
            return;
        }

        if (noProducts)
        {
            noProducts.style.display = "none";
        }

        // Get wishlist from localStorage
        let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];

        for (let i = 0; i < products.length; i++)
        {
            let product = products[i];

            // Check if product is in wishlist
            let isWishlisted = wishlist.some(
                p => p.id === product.id
            );

            // Stock status
            let stockText = "";
            let stockClass = "";

            if (product.stock === 0)
            {
                stockText = "Out Of Stock";
                stockClass = "out";
            }
            else if (product.stock <= 10)
            {
                stockText = "Low Stock";
                stockClass = "low";
            }
            else if (product.stock >= 50)
            {
                stockText = "✔ In Stock";
                stockClass = "in";
            }
            else
            {
                stockText = "Average Stock";
                stockClass = "average";
            }

            // Product card
            productsContainer.innerHTML += `

                <div class="product-card"
                     data-category="${(product.category || "").toLowerCase()}">

                    <span class="wishlist"
      style="
          color: ${isWishlisted ? 'red' : 'white'};
          -webkit-text-stroke: ${isWishlisted ? '0px' : '1px black'};
      "
      onclick="addToWishlist(${product.id})">
    ${isWishlisted ? '♥' : '♡'}
</span>

                    <img src="${product.image}"
                         alt="${product.name}">

                    <h3>${product.name}</h3>

                    <p class="rating">
                        ⭐⭐⭐⭐☆
                    </p>

                    <p class="price">
                        ₹${product.price}
                    </p>

                    <p class="stock ${stockClass}">
                        ${stockText}
                    </p>

                    <button
                        class="details-btn"
                        onclick="viewDatabaseProduct(${product.id})">
                        View Details
                    </button>

                    <button
                        onclick="addToCart('${product.name}', ${product.price}, '${product.image}')"
                        ${product.stock === 0 ? "disabled" : ""}>
                        Add to Cart
                    </button>

                </div>

            `;
        }
    })
    .catch(error =>
    {
        console.error("Error loading products:", error);
    });
}


/* =====================================
   VIEW PRODUCT DETAILS
===================================== */

function viewDatabaseProduct(id)
{
    fetch("http://localhost:8080/products")
    .then(response => response.json())
    .then(products =>
    {
        let product = products.find(p => p.id === id);

        if (product)
        {
            localStorage.setItem(
                "selectedDatabaseProduct",
                JSON.stringify(product)
            );

            window.location.href = "product.html";
        }
        else
        {
            alert("Product not found!");
        }
    })
    .catch(error =>
    {
        console.error("Error fetching product:", error);
    });
}


/* =====================================
   ADD OR REMOVE WISHLIST
===================================== */

function addToWishlist(id)
{
    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    let index = wishlist.findIndex(
        product => product.id === id
    );

    // If already in wishlist, remove it
    if (index !== -1)
    {
        wishlist.splice(index, 1);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        loadProducts();

        return;
    }

    // If not in wishlist, fetch product from database
    fetch("http://localhost:8080/products")
    .then(response =>
    {
        if (!response.ok)
        {
            throw new Error("Failed to fetch products");
        }

        return response.json();
    })
    .then(products =>
    {
        let product = products.find(p => p.id === id);

        if (product)
        {
            let currentWishlist =
                JSON.parse(localStorage.getItem("wishlist")) || [];

            // Avoid adding duplicate products
            let alreadyExists = currentWishlist.some(
                p => p.id === product.id
            );

            if (!alreadyExists)
            {
                currentWishlist.push(product);

                localStorage.setItem(
                    "wishlist",
                    JSON.stringify(currentWishlist)
                );
            }

            // Reload cards to update heart color
            loadProducts();
        }
    })
    .catch(error =>
    {
        console.error("Wishlist error:", error);
    });
}


/* =====================================
   DISPLAY WISHLIST PAGE
===================================== */

function displayWishlist()
{
    const wishlistItems =
        document.getElementById("wishlistItems");

    if (!wishlistItems)
    {
        return;
    }

    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlistItems.innerHTML = "";

    const emptyWishlist =
        document.getElementById("emptyWishlist");

    if (wishlist.length === 0)
    {
        if (emptyWishlist)
        {
            emptyWishlist.style.display = "block";
        }

        return;
    }

    if (emptyWishlist)
    {
        emptyWishlist.style.display = "none";
    }

    for (let i = 0; i < wishlist.length; i++)
    {
        let product = wishlist[i];

        wishlistItems.innerHTML += `

            <div class="wishlist-card">

                <img src="${product.image}"
                     alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">
                    Add to Cart
                </button>

                <button class="remove-btn"
                        onclick="removeFromWishlist(${product.id})">
                    Remove
                </button>

            </div>

        `;
    }
}


/* =====================================
   REMOVE FROM WISHLIST PAGE
===================================== */

function removeFromWishlist(id)
{
    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist = wishlist.filter(
        product => product.id !== id
    );

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
}


/* =====================================
   RUN WHEN PAGE OPENS
===================================== */

// Load products on User Home page
loadProducts();

// Load wishlist on Wishlist page
displayWishlist();
function loadAdminDashboard()
{
    fetch("http://localhost:8080/products")
    .then(response => response.json())
    .then(products =>
    {
        // Total Products
        document.getElementById("totalProducts").innerHTML =
            products.length;


        // Total Sales
        let totalSales = 0;

        for(let i = 0; i < products.length; i++)
        {
            totalSales += products[i].sold;
        }

        document.getElementById("totalSales").innerHTML =
            totalSales;
            // Top Product — highest sold quantity
let topProduct = null;

for (let i = 0; i < products.length; i++) {
    if (
        topProduct === null ||
        products[i].sold > topProduct.sold
    ) {
        topProduct = products[i];
    }
}

const topProductElement =
    document.getElementById("topProduct");

if (topProductElement) {
    topProductElement.innerText =
        topProduct && topProduct.sold > 0
            ? topProduct.name
            : "No Sales Yet";
}
    })
    .catch(error =>
    {
        console.error("Product dashboard error:", error);
    });



    // Total Orders
    fetch("http://localhost:8080/orders")
    .then(response => response.json())
    .then(orders =>
    {
        document.getElementById("totalOrders").innerHTML =
            orders.length;
    })
    .catch(error =>
    {
        console.error("Order dashboard error:", error);
    });
}
if(document.getElementById("totalProducts"))
{
    loadAdminDashboard();
}
function loadTotalOrders()
{
    fetch("http://localhost:8080/orders")
    .then(response =>
    {
        if (!response.ok)
        {
            throw new Error("Failed to fetch orders");
        }

        return response.json();
    })
    .then(orders =>
    {
        console.log("Orders received:", orders);

        document.getElementById("totalOrders").innerText =
            orders.length;
    })
    .catch(error =>
    {
        console.error("Total Orders error:", error);
    });
}

if (document.getElementById("totalOrders"))
{
    loadTotalOrders();
}
function loadTotalRevenue()
{
    fetch("http://localhost:8080/orders")
    .then(response =>
    {
        if (!response.ok)
        {
            throw new Error("Failed to fetch orders");
        }

        return response.json();
    })
    .then(orders =>
    {
        let revenue = 0;

        for (let i = 0; i < orders.length; i++)
        {
            revenue += orders[i].totalAmount;
        }

        document.getElementById("totalRevenue").innerText =
            "₹" + revenue.toLocaleString("en-IN");
    })
    .catch(error =>
    {
        console.error("Revenue error:", error);
    });
}

if (document.getElementById("totalRevenue"))
{
    loadTotalRevenue();
}
function loadStockSummary()
{
    fetch("http://localhost:8080/products")
    .then(response =>
    {
        if (!response.ok)
        {
            throw new Error("Failed to fetch products");
        }

        return response.json();
    })
    .then(products =>
    {
        let lowStockCount = 0;
        let outOfStockCount = 0;

        for (let i = 0; i < products.length; i++)
        {
            if (products[i].stock === 0)
            {
                outOfStockCount++;
            }
            else if (products[i].stock <= 10)
            {
                lowStockCount++;
            }
        }

        document.getElementById("lowStock").innerText =
            lowStockCount;

        document.getElementById("outOfStock").innerText =
            outOfStockCount;
    })
    .catch(error =>
    {
        console.error("Stock summary error:", error);
    });
}

if (document.getElementById("lowStock"))
{
    loadStockSummary();
}

function loadInventoryTable()
{
    fetch("http://localhost:8080/products")
    .then(response =>
    {
        if (!response.ok)
        {
            throw new Error("Failed to fetch products");
        }

        return response.json();
    })
    .then(products =>
    {
        let tableBody =
            document.getElementById("inventoryTableBody");

        if (!tableBody)
        {
            return;
        }

        let html = "";

        for (let i = 0; i < products.length; i++)
        {
            let product = products[i];
            let status = "";
            let recommendation = "";

            if (product.stock === 0)
            {
                status = "Out Of Stock";
                recommendation = "Restock immediately";
            }
            else if (product.stock <= 10)
            {
                status = "Low Stock";
                recommendation = "Consider restocking";
            }
            else
            {
                status = "Normal";
                recommendation = "Stock sufficient";
            }

            html += `
                <tr>
                    <td>${product.name}</td>
                    <td>${product.stock}</td>
                    <td>${product.sold}</td>
                    <td>${status}</td>
                    <td>${recommendation}</td>
                </tr>
            `;
        }

        tableBody.innerHTML = html;
    })
    .catch(error =>
    {
        console.error("Inventory table error:", error);
    });
}

if (document.getElementById("inventoryTableBody"))
{
    loadInventoryTable();
}



async function loadDemandForecast() {

    const container = document.getElementById("productDemandForecast");

    if (!container) return;

    try {

        const response = await fetch(
            "http://localhost:8080/orders/product-demand-forecast"
        );

        if (!response.ok) {
            throw new Error("Failed to load product forecast");
        }

        const products = await response.json();

        container.innerHTML = "";

        if (!products || products.length === 0) {
            container.innerHTML = "<p>No forecast data available.</p>";
            return;
        }

        products.forEach(product => {

            const stock = Number(product.currentStock) || 0;
            const demandValue = Number(product.predictedDemand);

            const hasSalesData =
                Number.isFinite(demandValue) && demandValue > 0;

            const demand = hasSalesData
                ? Math.ceil(demandValue)
                : 0;

            const restock = hasSalesData
                ? Math.max(0, demand - stock)
                : 0;

            let status;
            let statusClass;

            if (!hasSalesData) {
                status = "Insufficient sales data";
                statusClass = "no-data";
            } else if (stock === 0) {
                status = "Out of stock";
                statusClass = "urgent";
            } else if (stock < demand) {
                status = "Restock recommended";
                statusClass = "warning";
            } else {
                status = "Stock sufficient";
                statusClass = "good";
            }

            const card = document.createElement("div");
            card.className = "forecast-card";

            const heading = document.createElement("h3");
            heading.textContent = product.productName || "Unknown Product";

            const details = document.createElement("div");
            details.className = "forecast-details";

            details.innerHTML = `
                <p>
                    <span>Current Stock</span>
                    <strong>${stock} units</strong>
                </p>

                <p>
                    <span>Predicted Demand</span>
                    <strong>${hasSalesData ? demand + " units" : "N/A"}</strong>
                </p>

                <p>
                    <span>Suggested Restock</span>
                    <strong>${hasSalesData ? restock + " units" : "N/A"}</strong>
                </p>
            `;

            const statusElement = document.createElement("div");
            statusElement.className = `forecast-status ${statusClass}`;
            statusElement.textContent = status;

            card.appendChild(heading);
            card.appendChild(details);
            card.appendChild(statusElement);

            container.appendChild(card);

        });

    } catch (error) {

        console.error("Demand forecast error:", error);

        container.innerHTML =
            "<p>Unable to load forecast. Check your backend connection.</p>";

    }
}


if (document.getElementById("productDemandForecast")) {
    loadDemandForecast();
}

// ===============================
// LOGOUT
// ===============================

function logout()
{
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("userRole");

    window.location.replace("login.html");
}

// ========================================
// INDIVIDUAL PRODUCT DEMAND PREDICTION
// ========================================

// Load products into the prediction dropdown
async function loadForecastProducts() {

    const productDropdown = document.getElementById("forecastProduct");

    if (!productDropdown) return;

    try {

        const response = await fetch("http://localhost:8080/products");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const products = await response.json();

        productDropdown.innerHTML = '<option value="">Select Product</option>';

        products.forEach(product => {

            const option = document.createElement("option");

            option.value = product.id;
            option.textContent = product.name;

            productDropdown.appendChild(option);

        });

    } catch (error) {

        console.error("Product dropdown error:", error);

        productDropdown.innerHTML =
            '<option value="">Unable to load products</option>';

    }

}


// Set the default month to next month
function setDefaultForecastMonth() {

    const monthInput = document.getElementById("forecastMonth");

    if (!monthInput) return;

    const nextMonth = new Date();

    nextMonth.setMonth(nextMonth.getMonth() + 1);

    const year = nextMonth.getFullYear();
    const month = String(nextMonth.getMonth() + 1).padStart(2, "0");

    monthInput.value = `${year}-${month}`;

}


// Predict demand for the selected product and month
async function predictProductDemand() {

    const productId = document.getElementById("forecastProduct").value;

    const month = document.getElementById("forecastMonth").value;

    const resultDiv = document.getElementById("individualForecastResult");

    if (!productId || !month) {

        resultDiv.innerHTML =
            "<p>Please select both a product and a month.</p>";

        return;

    }

    resultDiv.innerHTML = "<p>Calculating demand...</p>";

    try {

        const url =
            `http://localhost:8080/orders/predict-product-demand?productId=${encodeURIComponent(productId)}&month=${encodeURIComponent(month)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to predict product demand");
        }

        const data = await response.json();

        let historyHTML = "";

        data.monthlySalesHistory.forEach(item => {

            historyHTML += `
                <p>
                    <strong>${item.month}:</strong>
                    ${item.unitsSold} units sold
                </p>
            `;

        });

        resultDiv.innerHTML = `

            <h3>${data.productName}</h3>

            <p><strong>Target Month:</strong> ${data.targetMonth}</p>

            <p><strong>Current Stock:</strong> ${data.currentStock} units</p>

            <p><strong>Predicted Demand:</strong> ${data.predictedDemand} units</p>

            <p><strong>Suggested Restock:</strong> ${data.suggestedRestock} units</p>

            <p><strong>Recommendation:</strong> ${data.recommendation}</p>

            <h4>Monthly Sales History</h4>

            ${historyHTML}

            <p><strong>Prediction Method:</strong> ${data.method}</p>

        `;

    } catch (error) {

        console.error("Demand prediction error:", error);

        resultDiv.innerHTML =
            "<p>Unable to calculate demand. Please check the backend connection.</p>";

    }

}


// Initialize the individual prediction module
loadForecastProducts();
setDefaultForecastMonth();
