function printNumberPatterns() {
  const input = prompt("Enter a positive integer n:");
  const n = Number(input);
  if (input === null || input.trim() === "" || isNaN(n) || n <= 0 || n % 1 !== 0) {
    console.log("Invalid input. Please enter a positive whole number.");
    return;
  }
  console.log("--- Forward Pattern ---");
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row = row + j;
    }
    console.log(row);
  }
  console.log("--- Reverse Pattern ---");
  for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row = row + j;
    }
    console.log(row);
  }
}
printNumberPatterns();