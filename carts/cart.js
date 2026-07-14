document.addEventListener("DOMContentLoaded", () => {
    displayCart();

    // simple interaction: confirm before removing
    // (delegated to cartcontent, so dynamically added buttons work)
    const cartcontent = document.getElementById("cartcontent");
    cartcontent.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-remove-index]");
        if (!btn) return;

        const index = Number(btn.dataset.removeIndex);
        const ok = confirm("Remove this item from cart?");
        if (!ok) return;

        removefromcart(index);
    });
});

function displayCart() {
    let totalBill = 0;
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartcontent = document.getElementById("cartcontent");
    let totalprice = document.getElementById("totalprice");

    cartcontent.innerHTML = "";
    totalprice.innerHTML = "";

    if (cart.length == 0) {
        cartcontent.innerHTML = "<p>your cart is empty. start shooping...</p>";
        return;
    }

    cart.forEach((v, i) => {
        totalBill += Math.round(v.price*50);

        let newelement = document.createElement("div");
        newelement.className = "prod-info";

        newelement.innerHTML = `
            <div class="prod-left">
                <img src='${v.thumbnail}' alt='${v.title}'>
            </div>
            <div class="prod-mid">
                <h1>${v.title}</h1>
                <p class="prod-price">₹ ${Math.round(v.price*50)}/-</p>
            </div>
            <div class="prod-right">
                <button class="remove-btn" data-remove-index="${i}">Remove</button>
            </div>
        `;

        cartcontent.append(newelement);
    });

    totalprice.innerHTML = `<p>Total amount is : ${totalBill}/-</p>`;
}

function removefromcart(i) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(i, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
