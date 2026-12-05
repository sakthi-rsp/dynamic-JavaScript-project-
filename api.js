const API_URL = "https://fakestoreapi.com/products";

async function getProducts() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const data = await response.json();

        return data;

    } catch (error) {

        console.error("API Error:", error);

        throw error;
    }
}
