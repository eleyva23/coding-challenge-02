// Fetch products using .then() and .catch()
function fetchProductsThen() {
  fetch("https://www.course-api.com/javascript-store-products")
    .then(res => res.json()) // Convert response to JSON
    .then(data => {
      // Log each product's name to the console
      data.forEach(product => console.log(product.fields.name));
    })
    .catch(err => console.error("Fetch error:", err)); // Handle fetch errors
}

// Fetch products using async/await with try/catch
async function fetchProductsAsync() {
  try {
    // Await the API response and convert to JSON
    const res = await fetch("https://www.course-api.com/javascript-store-products");
    const products = await res.json();

    // Pass products to display function
    displayProducts(products);
  } catch (error) {
    // Pass both the error and a short description of where it happened
    handleError(error, "fetchProductsAsync");
  }
}

// Display the first 5 products on the page
function displayProducts(products) {
  const container = document.getElementById("product-container");

  // Loop through the first 5 products
  products.slice(0, 5).forEach(product => {
    // Create elements for each product
    const item = document.createElement("div");
    const name = document.createElement("h2");
    const img = document.createElement("img");
    const price = document.createElement("p");

    // Set element content
    name.textContent = product.fields.name;
    img.src = product.fields.image[0].url;
    price.textContent = `$${product.fields.price / 100}`;

    // Add elements to the product card
    item.append(name, img, price);

    // Add product card to the container
    container.appendChild(item);
  });
}

// Custom Error Handler
function handleError(error, context = "Unknown") {
  console.error(`Error in ${context}: ${error.message}`);
  const container = document.getElementById("product-container");
  container.innerHTML = `<p style="color:red;">Something went wrong while loading products.</p>`;
}


// Run both fetch functions
fetchProductsThen();
fetchProductsAsync();