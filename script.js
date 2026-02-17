let orderCount = 0;
let totalQuantityOrdered = 0;
let totalRevenueAmount = 0;

function initializePage() {
  updateSummary();
}

function getPrice(productType) {
  switch (productType) {
    case "Laptop":
      return 1000;
    case "Tablet":
      return 600;
    case "Phone":
      return 400;
    default:
      return 0;
  }
}

// validate with regex
function validatewithRegExp(regex, inputString) {
  return regex.test(inputString);
}

// calculate discount
function calculateDiscount(subTotal, quantity, promoCode) {
  let discount = 0;

  // Bulk discount: 10% for quantity >= 3
  if (quantity >= 3) {
    discount += subTotal * 0.1;
  }

  // Promo code discount
  if (promoCode && promoCode.toUpperCase() === "SAVE20") {
    discount += 20;
  }

  return discount;
}

// calculate final total with tax
function calculateFinalTotal(subTotal, discount) {
  const afterDiscount = subTotal - discount;
  const tax = afterDiscount * 0.13; // 13% tax
  return afterDiscount + tax;
}

// validate customer name
function validateCustomerName(name) {
  const trimmedName = name.trim();
  if (trimmedName.length < 2) {
    return false;
  }

  for (let i = 0; i < trimmedName.length; i++) {
    if (trimmedName[i] !== " ") {
      return true;
    }
  }
  return false;
}

// validate quantity
function validateQuantity(quantity) {
  const num = parseInt(quantity);
  return !isNaN(num) && num >= 1 && Number.isInteger(num);
}

// validate postal code (Canadian format)
function validatePostalCode(postalCode) {
  const regex = /^[A-Z]\d[A-Z] \d[A-Z]\d$/;
  return validatewithRegExp(regex, postalCode.toUpperCase().trim());
}

// validate phone number
function validatePhoneNumber(phoneNumber) {
  const regex = /^(\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;
  return validatewithRegExp(regex, phoneNumber.trim());
}

// display messages
function displayMessage(message, isError = false) {
  const messageArea = document.getElementById("messageArea");
  messageArea.textContent = message;
  messageArea.className = isError
    ? "message-area error"
    : "message-area success";
}

// add order
function addOrder() {
  const customerName = document.getElementById("customerName").value;
  const productType = document.getElementById("productType").value;
  const quantity = document.getElementById("quantity").value;
  const promoCode = document.getElementById("promoCode").value;
  const postalCode = document.getElementById("postalCode").value;
  const phoneNumber = document.getElementById("phoneNumber").value;

  // Validation
  if (!validateCustomerName(customerName)) {
    displayMessage(
      "Customer name must be at least 2 characters long (excluding spaces)",
      true,
    );
    return;
  }

  if (!productType) {
    displayMessage("Please select a product type", true);
    return;
  }

  if (!validateQuantity(quantity)) {
    displayMessage("Quantity must be a whole number greater than 0", true);
    return;
  }

  if (!validatePostalCode(postalCode)) {
    displayMessage(
      "Postal code must be in Canadian format (e.g., A1B 3X7)",
      true,
    );
    return;
  }

  if (!validatePhoneNumber(phoneNumber)) {
    displayMessage(
      "Phone number must be in format: 123-456-7890, (123) 456-7890, or 123 456 7890",
      true,
    );
    return;
  }

  // Calculate values
  const unitPrice = getPrice(productType);
  const quantityNum = parseInt(quantity);
  const subTotal = unitPrice * quantityNum;
  const discount = calculateDiscount(subTotal, quantityNum, promoCode);
  const finalTotal = calculateFinalTotal(subTotal, discount);

  addOrderToTable(
    customerName,
    productType,
    quantityNum,
    subTotal,
    discount,
    finalTotal,
  );

  orderCount++;
  totalQuantityOrdered += quantityNum;
  totalRevenueAmount += finalTotal;
  updateSummary();

  document.getElementById("orderForm").reset();
  displayMessage("Order placed successfully!", false);
}

// add order to table
function addOrderToTable(
  customer,
  product,
  quantity,
  subtotal,
  discount,
  total,
) {
  const tbody = document.getElementById("ordersTableBody");

  if (orderCount === 0) {
    tbody.innerHTML = "";
  }

  const row = tbody.insertRow();
  row.innerHTML = `
        <td>${orderCount + 1}</td>
        <td>${customer}</td>
        <td>${product}</td>
        <td>${quantity}</td>
        <td>$${subtotal.toFixed(2)}</td>
        <td>$${discount.toFixed(2)}</td>
        <td>$${total.toFixed(2)}</td>
    `;
}

function updateSummary() {
  document.getElementById("totalOrders").textContent = orderCount;
  document.getElementById("totalQuantity").textContent = totalQuantityOrdered;
  document.getElementById("totalRevenue").textContent =
    `$${totalRevenueAmount.toFixed(2)}`;
}
