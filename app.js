const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const productContainer =
    document.getElementById("productContainer");

let products = [];
let filteredProducts = [];

async function fetchProducts() {
    try {
        loading.style.display = "block";
        error.style.display = "none";

        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        products = await response.json();

        filteredProducts = [...products];

        displayProducts(filteredProducts);

    } catch (err) {
        error.textContent = err.message;
        error.style.display = "block";

    } finally {
        loading.style.display = "none";
    }
}


function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p class="price">$${product.price}</p>

            <p class="category">${product.category}</p>
        `;

        productContainer.appendChild(card);
    });

    function searchProducts() {

    const searchText = searchInput.value.toLowerCase();

    filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
}

    function sortProducts() {

    const sortValue = sortSelect.value;

    if (sortValue === "low") {
        filteredProducts.sort((a, b) =>
            a.price - b.price
        );
    }

    else if (sortValue === "high") {
        filteredProducts.sort((a, b) =>
            b.price - a.price
        );
    }

    displayProducts(filteredProducts);
}

    searchInput.addEventListener("input", searchProducts);

sortSelect.addEventListener("change", sortProducts);
}

fetchProducts();
