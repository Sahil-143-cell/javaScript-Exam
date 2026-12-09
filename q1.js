function calculateElectricityBill() {
  const input = prompt("Enter the total electricity units consumed:");
  const units = Number(input);
  if (isNaN(units) || units < 0) {
    console.log("Invalid input. Please enter a valid positive number of units.");
    return;
  }

  let electricityCharges = 0;
  let surcharge = 0;
  if (units <= 100) {
    electricityCharges = units * 2;
  } else if (units <= 200) {
    electricityCharges = (100 * 2) + ((units - 100) * 3);
  } else {
    electricityCharges = (100 * 2) + (100 * 3) + ((units - 200) * 5);
  }
  if (electricityCharges > 1000) {
    surcharge = electricityCharges * 0.05;
  }
  const finalBill = electricityCharges + surcharge;
  console.log("Units consumed: " + units);
  console.log("Electricity charges: ₹" + electricityCharges);
  console.log("Surcharge: ₹" + surcharge);
  console.log("Final bill amount: ₹" + finalBill);
}
calculateElectricityBill();