let allProducts = [];
const productContainer = document.getElementById("productContainer");
const loading = document.getElementById("loading");

// Function to display products
function displayProducts(products) {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const productCard = document.createElement("div");

        productCard.className = "product-card";

productCard.innerHTML = `
    <img src="${product.image}" alt="${product.title}">

    <h3>${product.title}</h3>

    <p class="price">$${product.price}</p>

    <p class="category">${product.category}</p>

    <button class="favorite-btn" data-id="${product.id}">
        Add to Favorites ❤️
    </button>
`;

        productContainer.appendChild(productCard);

    });
}

// Load products from API
async function loadProducts() {

    try {

        loading.style.display = "block";

        allProducts = await fetchProducts();

        displayProducts(allProducts);

        loading.style.display = "none";

    } catch (error) {

        loading.innerHTML = "Unable to load products.";

    }
}

// Start application
loadProducts();

// Search functionality
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase();

    const filteredProducts = allProducts.filter(product => {

        return product.title.toLowerCase().includes(searchText) ||
               product.category.toLowerCase().includes(searchText);

    });

    displayProducts(filteredProducts);

});

// Category filter
const categoryButtons = document.querySelectorAll("[data-category]");

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedCategory = this.dataset.category;

        if (selectedCategory === "all") {

            displayProducts(allProducts);

        } else {

            const filteredProducts = allProducts.filter(product =>
                product.category.toLowerCase() === selectedCategory.toLowerCase()
            );

            displayProducts(filteredProducts);

        }

    });

});

// Sorting functionality
const sortSelect = document.getElementById("sortSelect");

sortSelect.addEventListener("change", function () {

    const selectedSort = this.value;

    let sortedProducts = [...allProducts];

    if (selectedSort === "low") {

        sortedProducts.sort((a, b) => a.price - b.price);

    } else if (selectedSort === "high") {

        sortedProducts.sort((a, b) => b.price - a.price);

    }

    displayProducts(sortedProducts);

});

// Favorites using Local Storage
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

productContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("favorite-btn")) {
        const productId = Number(event.target.dataset.id);

        if (favorites.includes(productId)) {
            favorites = favorites.filter(id => id !== productId);
            event.target.textContent = "Add to Favorites ❤️";
        } else {
            favorites.push(productId);
            event.target.textContent = "Remove from Favorites ❤️";
        }

        saveFavorites();
    }
});