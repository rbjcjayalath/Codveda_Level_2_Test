window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productImg = urlParams.get('img');
    if (productImg && document.getElementById("selectedProductImg")) {
        document.getElementById("selectedProductImg").src = productImg;
        document.getElementById("itemDisplayName").innerText = "Ordering Item: " + productImg;
    }
};

function addOrder() {
    const name = document.getElementById("itemName").value;
    const status = document.getElementById("statusMsg");
    if (name === "") {
        status.innerText = "Please enter item name!";
        status.style.color = "red";
    } else {
        status.innerText = "✅ Order Placed Successfully!";
        status.style.color = "green";
        localStorage.setItem("lastOrder", name);
    }
}