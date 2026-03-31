let cartCount = 0;

const products = [
{
name:"Road",
price:799,
image:"https://picsum.photos/300/300?1"
},

{
name:"forest",
price:1299,
image:"https://picsum.photos/300/300?2"
},

{
name:"Antarctica",
price:1999,
image:"https://picsum.photos/300/300?3"
},

{
name:"Lovely",
price:999,
image:"https://picsum.photos/300/300?4"
},

{
name:"bamboo",
price:1499,
image:"https://picsum.photos/300/300?5"
},

{
name:"Mountains",
price:699,
image:"https://picsum.photos/300/300?6"
}
];

const productList = document.getElementById("product-list");

products.forEach(product => {

const card = document.createElement("div");

card.classList.add("product");

card.innerHTML = `
<img src="${product.image}">
<h3>${product.name}</h3>
<p class="price">₹${product.price}</p>
<button onclick="addToCart()">Add to Cart</button>
`;

productList.appendChild(card);

});

function addToCart(){
cartCount++;
document.getElementById("cart-count").innerText = cartCount;
}