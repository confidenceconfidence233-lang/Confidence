// GET FORM INPUTS
const businessName = document.getElementById("businessName");
const businessAddress = document.getElementById("businessAddress");
const customerName = document.getElementById("customerName");
const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");
const vatRate = document.getElementById("vatRate");

// GET INVOICE DISPLAY ELEMENTS
const businessDisplay = document.getElementById("businessDisplay");
const addressDisplay = document.getElementById("addressDisplay");
const displayCustomer = document.getElementById("displayCustomer");
const displayInvoiceNumber = document.getElementById("displayInvoiceNumber");
const displayDate = document.getElementById("displayDate");

// GET OTHER ELEMENTS
const itemTable = document.getElementById("itemTable");
const addItemButton = document.getElementById("addItem");
const subtotalDisplay = document.getElementById("subtotal");
const vatDisplay = document.getElementById("vatAmount");
const grandTotalDisplay = document.getElementById("grandTotal");
const printButton = document.getElementById("printInvoice");

// CREATE AN ARRAY FOR ITEMS
let items = [];

// UPDATE BUSINESS AND CUSTOMER DETAILS
function updateDetails() {
    businessDisplay.textContent = businessName.value || "Business Name";
    addressDisplay.textContent = businessAddress.value || "Business Address";
    displayCustomer.textContent = customerName.value || "Customer Name";
    displayInvoiceNumber.textContent = invoiceNumber.value || "---";
    displayDate.textContent = invoiceDate.value || "---";
}

// LISTEN FOR FORM CHANGES
businessName.addEventListener("input", updateDetails);
businessAddress.addEventListener("input", updateDetails);
customerName.addEventListener("input", updateDetails);
invoiceNumber.addEventListener("input", updateDetails);
invoiceDate.addEventListener("input", updateDetails);

// CALCULATE INVOICE TOTALS
function calculateTotals() {
    let subtotal = 0;

    items.forEach(function(item) {
        item.total = item.quantity * item.price;
        subtotal += item.total;
    });

    const rate = Number(vatRate.value) || 0;
    const vat = (subtotal * rate) / 100;
    const grandTotal = subtotal + vat;

    subtotalDisplay.textContent = subtotal.toFixed(2);
    vatDisplay.textContent = vat.toFixed(2);
    grandTotalDisplay.textContent = grandTotal.toFixed(2);

    const rows = itemTable.querySelectorAll("tr");

    items.forEach(function(item, index) {
        rows[index].querySelector(".lineTotal").textContent =
            item.total.toFixed(2);
    });
}

// READ INITIAL ITEMS FROM HTML
function loadItems() {
    const rows = itemTable.querySelectorAll("tr");

    rows.forEach(function(row) {
        items.push({
            description: row.querySelector(".itemDescription").value,
            quantity: Number(row.querySelector(".itemQuantity").value) || 0,
            price: Number(row.querySelector(".itemPrice").value) || 0,
            total: 0
        });
    });

    calculateTotals();
}

// ADD A NEW ITEM
addItemButton.addEventListener("click", function() {
    items.push({
        description: "",
        quantity: 1,
        price: 0,
        total: 0
    });

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td><input type="text" class="itemDescription" placeholder="Item name"></td>
        <td><input type="number" class="itemQuantity" value="1" min="1"></td>
        <td><input type="number" class="itemPrice" value="0" min="0"></td>
        <td class="lineTotal">0.00</td>
        <td class="no-print">
            <button type="button" class="removeItem">Remove</button>
        </td>
    `;

    itemTable.appendChild(newRow);
    calculateTotals();
});

// UPDATE ITEM DETAILS
itemTable.addEventListener("input", function(event) {
    const row = event.target.closest("tr");

    if (!row) return;

    const index = Array.from(itemTable.children).indexOf(row);

    if (event.target.classList.contains("itemDescription")) {
        items[index].description = event.target.value;
    }

    if (event.target.classList.contains("itemQuantity")) {
        items[index].quantity = Number(event.target.value) || 0;
    }

    if (event.target.classList.contains("itemPrice")) {
        items[index].price = Number(event.target.value) || 0;
    }

    calculateTotals();
});

// REMOVE AN ITEM
itemTable.addEventListener("click", function(event) {
    if (event.target.classList.contains("removeItem")) {
        const row = event.target.closest("tr");
        const index = Array.from(itemTable.children).indexOf(row);

        if (items.length > 1) {
            items.splice(index, 1);
            row.remove();
            calculateTotals();
        } else {
            alert("At least one item is required.");
        }
    }
});

// VAT RATE CHANGES
vatRate.addEventListener("input", calculateTotals);

// PRINT INVOICE
printButton.addEventListener("click", function() {
    window.print();
});

// START THE APPLICATION
updateDetails();
loadItems();