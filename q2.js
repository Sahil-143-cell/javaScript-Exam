function classifyNumber() {
  const input = prompt("Enter a number:");
  const num = Number(input);
  if (input === null || input.trim() === "" || isNaN(num)) {
    console.log("Invalid input. Please enter a valid number.");
    return;
  }

  console.log("Number entered: " + num);
  if (num > 0) {
    console.log("Sign: Positive");
  } else if (num < 0) {
    console.log("Sign: Negative");
  } else {
    console.log("Sign: Zero");
  }
  if (num !== 0) {
    if (num % 2 === 0) {
      console.log("Parity: Even");
    } else if (num % 2 === 1 || num % 2 === -1) {
      console.log("Parity: Odd");
    } else {
      console.log("Parity: Not an integer (decimal number)");
    }
  } else {
    console.log("Parity: Not applicable (number is zero)");
  }
  if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisibility: Divisible by both 3 and 5");
  } else {
    console.log("Divisibility: Not divisible by both 3 and 5");
  }
  let absNum = num < 0 ? -num : num;
  if (absNum % 1 !== 0) {
    console.log("Digit Count: Other number (decimal)");
  } else if (absNum >= 10 && absNum <= 99) {
    console.log("Digit Count: Two-digit number");
  } else if (absNum >= 100 && absNum <= 999) {
    console.log("Digit Count: Three-digit number");
  } else {
    console.log("Digit Count: Other number");
  }
}
classifyNumber();