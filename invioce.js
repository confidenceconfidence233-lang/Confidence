console.log("Invioce Generator is working!");
// Get the input fields
const businessName = document.getElementById("businessName");
const businessAddress = document.getElementById("businessAddress");
const customerName = document.getElementById("customerName");
const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");

// Get the invoice display areas
const businessDisplay = document.getElementById("businessDisplay");
const displayInvoiceNumber = document.getElementById("displayInvoiceNumber");
const displayDate = document.getElementById("displayDate");
const displayCustomer = document.getElementById("displayCustomer");

// Update business details
function updateInvoice() {
    businessDisplay.innerHTML =
        "<strong>" + businessName.value + "</strong><br>" +
        businessAddress.value;

    displayInvoiceNumber.textContent = invoiceNumber.value;
    displayDate.textContent = invoiceDate.value;
    displayCustomer.textContent = customerName.value;
}

// Listen for changes
businessName.addEventListener("input", updateInvoice);
businessAddress.addEventListener("input", updateInvoice);
customerName.addEventListener("input", updateInvoice);
invoiceNumber.addEventListener("input", updateInvoice);
invoiceDate.addEventListener("input", updateInvoice);

// Run once when the page loads
updateInvoice();


    