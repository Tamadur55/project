let ProductsInCart =localStorage.getItem("ProductsInCart")
let allProducts =document.querySelector(".products")

if(ProductsInCart){
    let item = JSON.parse(ProductsInCart);
    drawCartProducts(item);
}

function  drawCartProducts (products){
    let y = products.map((item)=> {
       return`
        <div class="card">
      <img src="${item.imageUrl}"alt="Golden Watch">
      <div class="card-body">
        <h3>${item.title}</h3>
        <p>${item.p1}</p>
        <p>${item.p2}</p>
        <div class="actions">
      <button class"add_to_cart" onClick ="RemoveFromCart(${item.id})">Remove From Cart</button>
        </div>
      </div>
      </div>
          `
    })
        allProducts.innerHTML =y.join("");
}

drawCartProducts()