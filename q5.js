function validateUsername() {
  const username = prompt("Enter a username to validate:");

  if (username === null) {
    console.log("Invalid: No username entered.");
    return;
  }

  let isValid = true;
  if (username.length < 5) {
    console.log("Invalid: Username must contain at least 5 characters.");
    isValid = false;
  }
  if (username.length > 0) {
    const firstChar = username[0];
    const isAlphabet =
      (firstChar >= "A" && firstChar <= "Z") ||
      (firstChar >= "a" && firstChar <= "z");

    if (!isAlphabet) {
      console.log("Invalid: Username must start with an alphabet.");
      isValid = false;
    }
    const lastChar = username[username.length - 1];
    const endsWithNumber = lastChar >= "0" && lastChar <= "9";

    if (endsWithNumber) {
      console.log("Invalid: Username must not end with a number.");
      isValid = false;
    }
  }
  let hasSpace = false;
  let hasNumber = false;

  for (let i = 0; i < username.length; i++) {
    const ch = username[i];

    if (ch === " ") {
      hasSpace = true;
    }

    if (ch >= "0" && ch <= "9") {
      hasNumber = true;
    }
  }
  if (hasSpace) {
    console.log("Invalid: Username must not contain spaces.");
    isValid = false;
  }
  if (!hasNumber) {
    console.log("Invalid: Username must contain at least one number.");
    isValid = false;
  }
  if (isValid) {
    console.log("Valid Username! '" + username + "' meets all requirements.");
  }
}
validateUsername();