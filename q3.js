function atmSimulation() {
  let balance = 10000;
  let choice;

  do {
    const menuInput = prompt(
      "=== Digital ATM Menu ===\n" +
      "1. Check Balance\n" +
      "2. Deposit Money\n" +
      "3. Withdraw Money\n" +
      "4. Exit\n\n" +
      "Enter your choice (1-4):"
    );
    if (menuInput === null) {
      choice = 4;
    } else {
      choice = Number(menuInput);
    }

    switch (choice) {
      case 1:
        console.log("Your current available balance is: ₹" + balance);
        break;

      case 2:
        const depositInput = prompt("Enter the amount to deposit:");
        const depositAmount = Number(depositInput);
        if (isNaN(depositAmount) || depositAmount <= 0) {
          console.log("Transaction Failed: Deposit amount must be greater than ₹0.");
        } else {
          balance = balance + depositAmount;
          console.log("₹" + depositAmount + " deposited successfully.");
          console.log("Updated balance: ₹" + balance);
        }
        break;

      case 3:
        const withdrawInput = prompt("Enter the amount to withdraw:");
        const withdrawAmount = Number(withdrawInput);
        if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
          console.log("Transaction Failed: Please enter a valid positive amount.");
        } else if (withdrawAmount > balance) {
          console.log("Transaction Failed: Insufficient balance. Available balance is ₹" + balance + ".");
        } else if (withdrawAmount % 100 !== 0) {
          console.log("Transaction Failed: Withdrawal amount must be a multiple of 100.");
        } else {
          balance = balance - withdrawAmount;
          console.log("Please collect your cash: ₹" + withdrawAmount);
          console.log("Remaining balance: ₹" + balance);
        }
        break;

      case 4:
        console.log("Thank you for using the Digital ATM. Goodbye!");
        break;

      default:
        console.log("Invalid choice. Please select an option between 1 and 4.");
    }
  } while (choice !== 4);
}

atmSimulation();