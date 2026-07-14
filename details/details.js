document.addEventListener("DOMContentLoaded",()=>{
    let allproducts=JSON.parse(localStorage.getItem("allproducts"));
    let productId=localStorage.getItem("productId")
    let productDetails=document.getElementById("productDetails");
    // console.log(allproducts,productId,productDetails);


if(allproducts && productId){
    let selectedProduct=allproducts.find((v)=>{
        return v.id == productId;
    });
    if(selectedProduct){
        console.log(selectedProduct);
        let price=Math.round(selectedProduct.price*50);

        let reviewsHTML = "";

        selectedProduct.reviews.forEach((v) => {
            let star = v.rating;
            let a = '⭐'.repeat(star) + '⏳'.repeat(5 - star);

            reviewsHTML += `
                <div class="review">
                    <p>${a}</p>
                    <p>${v.comment}</p>
                </div>
            `;
        });

        productDetails.innerHTML = `
        <main>
        <img src="${selectedProduct.thumbnail}" alt="">
        <div class="box1">
        <h1>${selectedProduct.title}</h1>
        <h3>Brand:${selectedProduct.brand}</h3>
        <h3>Category:${selectedProduct.category}</h3>
        <p><b>Decription:</b> ${selectedProduct.description}</p>
        <h2>price: ₹${price}/-</h2>

        <button id="btn1">Add in Cart</button>
        <button id="btn2">Go to Home</button>
        </div>

        <div class="box2">
        <h2>Customer reviews</h2>
        <hr>
        ${reviewsHTML}
        </div>
        </main>
        `;
        document.getElementById("btn2").addEventListener("click",()=>{
            window.location.href="../home/home.html"});
        document.getElementById("btn1").addEventListener("click",()=>{
            addProductToCart(selectedProduct)
        })

    }else{
        productDetails.innerHtml="<p>product not avaliable.....</p>"
    }
}else{
    productDetails.innerHtml="<p>product not found.....</p>"
    }
})

function addProductToCart(product){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("product added sucessfully")
    
}