const passwordBox = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");

const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const strength = document.getElementById("strength");

const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

// Slider Value
lengthSlider.addEventListener("input", function () {
  lengthValue.textContent = lengthSlider.value;
});

// Generate Password

generateBtn.addEventListener("click", function () {
  let password = "";

  const passwordLength = Number(lengthSlider.value);

  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);

    const randomCharacter = characters[randomIndex];

    password += randomCharacter;
  }

  passwordBox.value = password;

  // Password Strength

  if (passwordLength <= 8) {
    strength.innerHTML = "🔴 <span style='color:red'>Weak Password</span>";

    passwordBox.style.border = "3px solid red";

    passwordBox.style.boxShadow = "0 0 15px rgba(255,0,0,.5)";
  } else if (passwordLength <= 12) {
    strength.innerHTML = "🟡 <span style='color:orange'>Medium Password</span>";

    passwordBox.style.border = "3px solid orange";

    passwordBox.style.boxShadow = "0 0 15px rgba(255,165,0,.5)";
  } else {
    strength.innerHTML = "🟢 <span style='color:green'>Strong Password</span>";

    passwordBox.style.border = "3px solid green";

    passwordBox.style.boxShadow = "0 0 15px rgba(16,185,129,.5)";
  }
});

// Copy Password

copyBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(passwordBox.value);

  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
});
