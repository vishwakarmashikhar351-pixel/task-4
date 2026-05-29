const products = [
  {
    name: "iPhone 15",
    category: "mobile",
    price: 70000,
    rating: 4.8,
    image: "image/iphone15.jpg"
  },
   {
    name: "zebronic sound bar",
    category: "hot item",
    price: 999,
    rating: 4.8,
    image: "image/zebbronic sound bar.jpg"
  },
  {
    name: "Samsung Galaxy",
    category: "mobile",
    price: 45000,
    rating: 4.5,
    image: "https://via.placeholder.com/200?text=Samsung"
  },
  {
    name: "HP Laptop",
    category: "laptop",
    price: 55000,
    rating: 4.3,
    image: "image/hp laptop.jpg"
  },
  {
    name: "MacBook Air",
    category: "laptop",
    price: 95000,
    rating: 4.9,
    image: "image/macbook.jpg"
  },
  {
    name: "Wireless Mouse",
    category: "accessory",
    price: 800,
    rating: 4.1,
    image: "https://via.placeholder.com/200?text=Mouse"
  },
  {
    name: "Keyboard",
    category: "accessory",
    price: 1200,
    rating: 4.2,
    image: "https://via.placeholder.com/200?text=Keyboard"
  }
];

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

// Local Storage se filter value lana
categoryFilter.value = localStorage.getItem("category") || "all";
sortFilter.value = localStorage.getItem("sort") || "default";

function displayProducts(productList) {
  productContainer.innerHTML = "";

  productList.forEach(product => {
    productContainer.innerHTML += `
      <div class="card">
        <img src="${product.image}" loading="lazy">
        <h3>${product.name}</h3>
        <p>Category: ${product.category}</p>
        <p class="price">₹${product.price}</p>
        <p class="rating">⭐ ${product.rating}</p>
      </div>
    `;
  });
}

function filterAndSortProducts() {
  let filteredProducts = [...products];

  const category = categoryFilter.value;
  const sort = sortFilter.value;

  localStorage.setItem("category", category);
  localStorage.setItem("sort", sort);

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(product => product.category === category);
  }

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  displayProducts(filteredProducts);
}

categoryFilter.addEventListener("change", filterAndSortProducts);
sortFilter.addEventListener("change", filterAndSortProducts);

filterAndSortProducts();