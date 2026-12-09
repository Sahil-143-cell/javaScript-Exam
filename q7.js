function shoppingMallBilling() {
  const customerName = prompt("Enter customer name:");
  if (customerName === null || customerName === "") {
    console.log("Invalid customer name.");
    return;
  }

  const productCountInput = prompt("Enter the number of different products purchased:");
  const productCount = Number(productCountInput);

  if (productCount !== productCount || productCount <= 0 || productCount % 1 !== 0) {
    console.log("Invalid number of products. Please enter a positive whole number.");
    return;
  }

  let totalAmount = 0;
  let totalQuantity = 0;
  for (let i = 1; i <= productCount; i++) {
    const productName = prompt("Enter name of product " + i + ":");
    const price = Number(prompt("Enter price of " + productName + ":"));
    const quantity = Number(prompt("Enter quantity of " + productName + ":"));

    if (price !== price || price < 0 || quantity !== quantity || quantity <= 0 || quantity % 1 !== 0) {
      console.log("Invalid price or quantity entered for " + productName + ". Please try again.");
      i--; 
      continue;
    }
    totalAmount = totalAmount + (price * quantity);
    totalQuantity = totalQuantity + quantity;
  }
  let discountRate = 0;

  if (totalAmount < 1000) {
    discountRate = 0;
  } else if (totalAmount <= 4999) {
    discountRate = 0.05; 
  } else if (totalAmount <= 9999) {
    discountRate = 0.10; 
  } else {
    discountRate = 0.15;
  }
  const discount = totalAmount * discountRate;
  let additionalDiscount = 0;
  if (totalQuantity > 5) {
    additionalDiscount = 100;
  }
  let finalAmount = totalAmount - discount - additionalDiscount;
  if (finalAmount < 0) {
    finalAmount = 0;
  }
  let customerCategory = "Regular Customer";
  if (finalAmount > 10000) {
    customerCategory = "Premium Customer";
  }
  console.log("Customer Name: " + customerName);
  console.log("");
  console.log("Total Products: " + productCount);
  console.log("Total Amount: ₹" + totalAmount);
  console.log("Discount: ₹" + discount);
  console.log("Additional Discount: ₹" + additionalDiscount);
  console.log("Final Amount: ₹" + finalAmount);
  console.log("");
  console.log("Customer Category: " + customerCategory);
}
shoppingMallBilling();