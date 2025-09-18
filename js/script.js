// login   sign up + save data in local storage 
// products // add products to cart // add some products fav and delete
// add 1 or more products 
// user without login can see only the products 
///////////////////////////////////////////////////////////////////////////////////
// localStorage.setItem("student1" , "islam")

// console.log(localStorage.getItem("student1"))

// localStorage.setItem("student2" , "ahmed")
// console.log(localStorage.getItem("student2"))
// // localStorage.setItem("student3" , "mohamed")
// localStorage.removeItem("student2")

// localStorage.clear()
//////////////////////////////////////////////////////////////////////////////////
let userInfo = document.querySelector ("#user_info")
let userD= document.querySelector ("#user")
let links = document.querySelector ("#links")
if (localStorage.getItem("firstname")){
    links.remove()
    userInfo.style.display ="flex"
    userD.innerHTML = localStorage.getItem("firstname")
}
let logOutBtn = document.querySelector("#logout")
logOutBtn.addEventListener("click" ,function(){
    localStorage.clear();
    setTimeout(() =>{
        window.location ="login.html";
    }  ,1500)
})
/////////////////////////////////////////////////////////////////////////////////
let allProducts =document.querySelector(".products")
let products =[
    {
        id:1,
        title:"Silver Rings",
        p1:"Price: $400",
        p2:"Category: Rings",
        imageUrl:"./Images/pexels-media-10800871.jpeg"
    },
     {
        id:2,
        title:"Silver Watches",
        p1:"Price: $150",
        p2:"Category: Necklace",
        imageUrl:"./Images/pexels-media-277319.jpeg"
    }, {
        id:3,
        title:"Silver Glasses",
        p1:"Price: $200",
        p2:"Category: Necklace",
        imageUrl:"./Images/pexels-media-13430499.jpeg" 
    }, {
        id:4,
        title:"Silver Rings",
        p1:"Price: $300",
        p2:"Category: Rings",
        imageUrl:"./Images/pexels-media-17482175.jpeg"
    }, {
        id:5,
        title:"Silver Watches",
        p1:"Price: $500",
        p2:"Category: Necklace",
        imageUrl:"./Images/pexels-media-125779.jpeg"
    }, {
        id:6,
        title:"Silver Glasses",
        p1:"Price: $180",
        p2:"Category: Glasses",
        imageUrl:"./Images/pexels-media-5465837.jpeg" 
    }, {
        id:7,
        title:"Silver Rings",
        p1:"Price: $600",
        p2:"Category:Necklace ",
        imageUrl:"./Images/pexels-media-6993815.jpeg"
    }, {
        id:8,
        title:"Silver Watches",
        p1:"Price: $350",
        p2:"Category: Watches",
        imageUrl:"./Images/pexels-media-30250930.jpeg"
    },
     {
        id:9,
        title:"Silver Glasses ",
        p1:"Price: $450",
        p2:"Category: Glasses  ",
        imageUrl:"./Images/pexels-media-701877.jpeg" 
    },
]
function drawItems (){
    let y = products.map((item)=>{
       return`
        <div class="card">
      <img src="${item.imageUrl}"alt="Golden Watch">
      <div class="card-body">
        <h3>${item.title}</h3>
        <p>${item.p1}</p>
        <p>${item.p2}</p>
        <div class="actions">
            <i class="fas fa-heart i5"></i> 
          <button class"add_to_cart" onClick ="addToCart(${item.id})">Add to Cart</button>
        </div>
      </div>
      </div>`
    })
    allProducts.innerHTML =y.join("");

}
drawItems()


let cartProductDiv =document.querySelector(".cart_Products div")
let badge =document.querySelector(".badge")

//let addedItem =[];
let addedItem =localStorage.getItem("ProductsInCart")?JSON.parse(localStorage.getItem("ProductsInCart")):[];

if(addedItem){
    addedItem.map(item =>{
        cartProductDiv.innerHTML += `<p>${item.title}</p>`
    })
    badge.style.display ="block"
    badge.innerHTML = addedItem.length
}

  if(localStorage.getItem=("firstname")){
     function addToCart(id){
         let choosenItem =products.find((item) => item.id === id);
        cartProductDiv.innerHTML += `<p>${choosenItem.title}</p>`;

        addedItem =[...addedItem ,choosenItem]
        localStorage.setItem("ProductsInCart" , JSON.stringify(addedItem))
        let cartProductsLength =document.querySelectorAll(".cart_Products div p")
        // console.log(cartProductsLength.length)
        badge.style.display="block";
        badge.innerHTML =cartProductsLength.length;
     }
   }else{
        window.location="login.html"
   }



/*//////////////////////////////////////////////////////////////*/
    let shoppingCartIcon = document.querySelector(".shopping_Cart")
    let cartProducts=document.querySelector(".cart_Products ")
    shoppingCartIcon.addEventListener("click" , opencart)

    function opencart (){
         if (cartProductDiv.innerHTML !=""){
              if(cartProducts.style.display== "block"){
                 cartProducts.style.display="none"
             }else {
               cartProducts.style.display="block"
             }

         }
    }
  
////////////////////////////////////////////////////////////////////////////
function drawItems(items = products) {
  let y = items.map((item) => {
    return `
      <div class="card">
        <img src="${item.imageUrl}" alt="Golden Watch">
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.p1}</p>
          <p>${item.p2}</p>
          <div class="actions">
            <i class="fas fa-heart i5"></i> 
            <button class="add_to_cart" onClick="addToCart(${item.id})">Add to Cart</button>
          </div>
        </div>
      </div>`;
  });
  allProducts.innerHTML = y.join("");
}
///////////////////////////////////////////////////////////
function searchProdect() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let filtered = products.filter((item) =>
    item.title.toLowerCase().includes(input) ||
    item.p1.toLowerCase().includes(input) ||
    item.p2.toLowerCase().includes(input)
  );
  drawItems(filtered);
    console.log(input);
  }