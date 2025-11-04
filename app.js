const storeProducts = [
    { id: 1, name: "Ergonomic Mouse", category: "Electronics", price: 27.49 },
    { id: 2, name: "Gaming Laptop", category: "Electronics", price: 1299.99 },
    { id: 3, name: "Portable Speaker", category: "Electronics", price: 59.99 },
    { id: 4, name: "Executive Chair", category: "Furniture", price: 249.99 },
    { id: 5, name: "Adjustable Desk", category: "Furniture", price: 549.99 },
    { id: 6, name: "Stainless Steel Bottle", category: "Accessories", price: 18.99 },
    { id: 7, name: "Yoga Mat", category: "Fitness", price: 49.99 },
    { id: 8, name: "Running Shoes", category: "Footwear", price: 89.99 },
    { id: 9, name: "Luxury Perfume", category: "Beauty", price: 59.99 },
    { id: 10, name: "Camping Tent", category: "Outdoor", price: 199.99 },
    { id: 11, name: "Smartphone", category: "Electronics", price: 899.99 },
    { id: 12, name: "Wireless Headphones", category: "Electronics", price: 129.99 },
    { id: 13, name: "Espresso Machine", category: "Home Appliances", price: 149.99 },
    { id: 14, name: "Toaster Oven", category: "Home Appliances", price: 79.99 },
    { id: 15, name: "Luxury Sofa", category: "Furniture", price: 999.99 },
    { id: 16, name: "Graphic T-Shirt", category: "Clothing", price: 19.99 },
    { id: 17, name: "Stylish Jeans", category: "Clothing", price: 49.99 },
    { id: 18, name: "Sunglasses", category: "Accessories", price: 24.99 },
    { id: 19, name: "Fitness Dumbbells", category: "Fitness", price: 59.99 },
    { id: 20, name: "Trail Hiking Shoes", category: "Footwear", price: 109.99 },
    { id: 21, name: "Digital Watch", category: "Accessories", price: 199.99 },
    { id: 22, name: "Vacuum Cleaner", category: "Home Appliances", price: 129.99 },
    { id: 23, name: "Leather Backpack", category: "Accessories", price: 79.99 },
    { id: 24, name: "Marble Dining Table", category: "Furniture", price: 899.99 },
    { id: 25, name: "Sports Camera", category: "Electronics", price: 249.99 },
    { id: 26, name: "Charcoal Face Wash", category: "Beauty", price: 14.99 },
    { id: 27, name: "Leather Wallet", category: "Accessories", price: 39.99 },
    { id: 28, name: "Adjustable Bench", category: "Fitness", price: 199.99 },
    { id: 29, name: "Waterproof Jacket", category: "Clothing", price: 69.99 },
    { id: 30, name: "Camping Stove", category: "Outdoor", price: 79.99 },
    { id: 31, name: "Pro Tablet", category: "Electronics", price: 599.99 },
    { id: 32, name: "Mechanical Keyboard", category: "Electronics", price: 109.99 },
    { id: 33, name: "Blender", category: "Home Appliances", price: 79.99 },
    { id: 34, name: "2-Slice Toaster", category: "Home Appliances", price: 29.99 },
    { id: 35, name: "Rapid Boil Kettle", category: "Home Appliances", price: 49.99 },
    { id: 36, name: "Tennis Racket", category: "Sports", price: 69.99 },
    { id: 37, name: "Running Tights", category: "Clothing", price: 39.99 },
    { id: 38, name: "Hammock", category: "Outdoor", price: 49.99 },
    { id: 39, name: "Camping Lantern", category: "Outdoor", price: 29.99 },
    { id: 40, name: "Wireless Gaming Controller", category: "Electronics", price: 79.99 },
    { id: 41, name: "Polarized Sunglasses", category: "Accessories", price: 24.99 },
    { id: 42, name: "Professional Blender", category: "Home Appliances", price: 89.99 },
    { id: 43, name: "Yoga Block Set", category: "Fitness", price: 19.99 },
    { id: 44, name: "Luxury Wristwatch", category: "Accessories", price: 299.99 },
    { id: 45, name: "Camping Cooler", category: "Outdoor", price: 149.99 },
    { id: 46, name: "Rain Jacket", category: "Clothing", price: 99.99 },
    { id: 47, name: "Foldable Chair", category: "Outdoor", price: 29.99 },
    { id: 48, name: "Pro DSLR Camera", category: "Electronics", price: 1299.99 },
    { id: 49, name: "Smart Light Bulbs", category: "Electronics", price: 39.99 },
    { id: 50, name: "Insulated Thermos", category: "Accessories", price: 19.99 },
    { id: 51, name: "Stainless Cookware", category: "Home Appliances", price: 249.99 },
    { id: 52, name: "Power Drill", category: "Tools", price: 119.99 },
    { id: 53, name: "Electric Screwdriver", category: "Tools", price: 39.99 },
    { id: 54, name: "Camping Hatchet", category: "Outdoor", price: 49.99 },
    { id: 55, name: "Multi-Tool", category: "Tools", price: 69.99 },
    { id: 56, name: "Cordless Fan", category: "Home Appliances", price: 79.99 },
    { id: 57, name: "Tool Organizer", category: "Tools", price: 59.99 },
    { id: 58, name: "Portable Air Compressor", category: "Tools", price: 99.99 },
    { id: 59, name: "Wooden Bookshelf", category: "Furniture", price: 299.99 },
    { id: 60, name: "Bean Bag Chair", category: "Furniture", price: 199.99 }
  ];
  const container = document.querySelector(".container");
  
  const check = (itemsname) => {
    container.innerHTML = "";
    const filtered = storeProducts.filter((item) => itemsname.innerHTML === item.category);
  
    if (filtered.length === 0) {
      container.innerHTML = "No products found in this category";
      return;
    }
  
for (i = 0; i < filtered.length; i++) {
  item = filtered[i];
  container.innerHTML +=
    '<div class="card">' +
      '<div class="card-info">' +
        '<h2>' + item.name + '</h2>' +
        '<p>Category: ' + item.category + '</p>' +
        '<h3>Price: $' + item.price + '</h3>' +
      '</div>' +
    '</div>';
}
    };
  