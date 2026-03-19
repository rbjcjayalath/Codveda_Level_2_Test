window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productImg = urlParams.get('img');
    const productName = urlParams.get('name');

    if (productImg) {
        document.getElementById("selectedProductImg").src = productImg;
    }
    
    if (productName) {
        document.getElementById("itemName").value = productName;
        document.getElementById("itemDisplayName").innerText = productName;
    }

    displayOrders();
};

function addOrder() {
    const name = document.getElementById("itemName").value;
    const wood = document.getElementById("woodType").value;
    const notes = document.getElementById("orderNotes").value;
    const imgSrc = document.getElementById("selectedProductImg").src;
    const status = document.getElementById("statusMsg");
    const editId = document.getElementById("editOrderId").value;

    if (name === "" || notes === "") {
        status.style.color = "red";
        status.innerText = "⚠️ Please fill all details!";
        return;
    }

    let orders = JSON.parse(localStorage.getItem("furnitureOrders")) || [];
    
    if (editId) {
        orders = orders.map(order => {
            if (order.id == editId) {
                return { ...order, item: name, wood: wood, details: notes, image: imgSrc };
            }
            return order;
        });
        document.getElementById("editOrderId").value = "";
        document.getElementById("submitBtn").innerText = "Confirm Order";
        document.getElementById("formTitle").innerText = "Place Custom Order";
    } else {
        const newOrder = {
            id: Date.now(),
            item: name,
            wood: wood,
            details: notes,
            image: imgSrc, 
            date: new Date().toLocaleDateString()
        };
        orders.push(newOrder);
    }

    localStorage.setItem("furnitureOrders", JSON.stringify(orders));
    status.style.color = "green";
    status.innerText = editId ? "✅ Order Updated!" : "✅ Order Added Below!";
    
    document.getElementById("orderNotes").value = "";
    displayOrders();
}

function displayOrders() {
    const displayDiv = document.getElementById("displayOrders");
    let orders = JSON.parse(localStorage.getItem("furnitureOrders")) || [];
    
    displayDiv.innerHTML = "";

    if (orders.length === 0) {
        displayDiv.innerHTML = "<p style='color:gray;'>No orders placed yet.</p>";
        return;
    }

    orders.forEach((order) => {
        // *** වෙනස් කළ කොටස: 'Preview Order' බොත්තම එකතු කිරීම ***
        displayDiv.innerHTML += `
            <div class="order-item">
                <img src="${order.image}" class="order-thumbnail" alt="item">
                <div class="order-details">
                    <h4>${order.item}</h4>
                    <p><strong>Wood:</strong> ${order.wood} | <strong>Notes:</strong> ${order.details}</p>
                    <small>Date: ${order.date}</small>
                </div>
                <div class="order-actions">
                    <button class="preview-btn" onclick="previewImage('${order.image}', '${order.item}')">Preview Order</button>
                    <button class="edit-btn" onclick="editOrder(${order.id})">Change Order</button>
                    <button class="delete-btn" onclick="deleteOrder(${order.id})">Delete Order</button>
                </div>
            </div>
        `;
    });
}

// *** අලුතින් එක් කළ Modal Functions ***

// පින්තූරය විශාලව පෙන්වීමට
function previewImage(imageSrc, itemName) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const captionText = document.getElementById("caption");
    
    modal.style.display = "block";
    modalImg.src = imageSrc;
    captionText.innerHTML = itemName + " - Full Preview";
}

// විශාල පින්තූරය වසා දැමීමට
function closePreview() {
    const modal = document.getElementById("imageModal");
    modal.style.display = "none";
}

function editOrder(id) {
    let orders = JSON.parse(localStorage.getItem("furnitureOrders")) || [];
    const orderToEdit = orders.find(o => o.id === id);

    if (orderToEdit) {
        document.getElementById("itemName").value = orderToEdit.item;
        document.getElementById("woodType").value = orderToEdit.wood;
        document.getElementById("orderNotes").value = orderToEdit.details;
        document.getElementById("selectedProductImg").src = orderToEdit.image;
        document.getElementById("editOrderId").value = orderToEdit.id;

        document.getElementById("submitBtn").innerText = "Update Order Details";
        document.getElementById("formTitle").innerText = "Edit Your Order";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function deleteOrder(id) {
    if(confirm("Are you sure you want to delete this order?")) {
        let orders = JSON.parse(localStorage.getItem("furnitureOrders")) || [];
        orders = orders.filter(order => order.id !== id);
        localStorage.setItem("furnitureOrders", JSON.stringify(orders));
        displayOrders();
    }
}