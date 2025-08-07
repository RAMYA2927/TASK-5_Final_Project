const products = [
  {
    name: "Wireless Headphones",
    price: "$49.99",
    img: "https://hammeronline.in/cdn/shop/files/Bash_2.0_Bluetooth_Headphones.webp?v=1726899059"
  },
  {
    name: "Smart Watch",
    price: "$99.99",
    img: "https://ptron.in/cdn/shop/files/B0C81WSDV1.MAIN.jpg?v=1690546549"
  },
  {
    name: "Bluetooth Speaker",
    price: "$29.99",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPzO2aUkPx4r1SIu1Q6_GPnQu-XQG-1F8Pow&s"
  }
];

const container = document.getElementById("product-container");

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}" loading="lazy" />
    <h3>${product.name}</h3>
    <p>${product.price}</p>
  `;

  container.appendChild(card);
});
