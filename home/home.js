let product=[]

function fetchData(){
    fetch("http://dummyjson.com/products")
    .then((res)=>{
        return res.json();
    })
    .then((v)=>{
        // console.log(v.products);
        product=v.products;

        localStorage.setItem("allproducts",JSON.stringify(product));
        displayproduct(product) 
    })
}

function displayproduct(prod){
    console.log(prod);
    let output="";
    prod.map((val)=>{
        output +=`
        <main>
        <img src="${val.thumbnail}" alt="">
        <h1>${val.title}</h1>
        <div class="one">
        <p>Rating:${Math.round(val.rating)}⭐</p>
        <h2>InStock:${val.stock}</h2>
        </div>
        <div id="two">
        <h2>₹${Math.round(val.price*50)}</h2>
        <button onClick="viewMore(${val.id})">Details</button>
        </div>
        </main>`;
    })
    document.getElementById("productcontainer").innerHTML=output;
}
fetchData();

document.getElementById("searchProduct").addEventListener("input",(e)=>{
    let searchterm=e.target.value.toLowerCase();
    let filteredProduct=product.filter((v)=>{
        return( 
            v.title.toLowerCase().includes(searchterm) ||
            v.category.toLowerCase().includes(searchterm)
        )
    });

    displayproduct(filteredProduct)
});

function viewMore(id){
    // console.log(id);
    localStorage.setItem("productId",id)
    window.location.href="../details/details.html"
    
}