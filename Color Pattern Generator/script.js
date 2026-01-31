// Button ko DOM se select kiya jiska ID "GenerateBtn" hai
const btn = document.getElementById("GenerateBtn");

// 🔹 Single hex color generate karne wala function
const singleColor = () => {
  // Hex code banane ke liye 16 possible characters ka array
  const hexRange = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
  let hexValue = "#"; // Hex color always '#' se start hota hai

  // 6 characters randomly choose karke hex code banayenge
  for (let i = 0; i < 6; i++) {
    const randomColor = Math.floor(Math.random() * hexRange.length); // Random index generate kiya
    hexValue += hexRange[randomColor]; // us index ka value hexValue me add kiya
  }
  return hexValue; // final hex color return
};

// 🔹 5 hex colors ek array me generate karega
const multiColor = () => {
  const colors = []; // Empty array
  for (let i = 0; i < 5; i++) {
    colors.push(singleColor()); // singleColor() ko 5 bar call karke array me push kiya
  }
  return colors; // array return
};

// 🔹 Ye function DOM me colors display karega + click par copy karega
const changeColorPalette = () => {
  const colorContainer = document.querySelector(".colors_container"); // container ko select kiya
  colorContainer.innerHTML = ""; // Pehle ke colors clear kiye

  const multiHexcolor = multiColor(); // 5 hex colors generate kiye

  // Har color ke liye ek box aur text banayenge
  multiHexcolor.forEach((color, i) => {
    const colorDiv = document.createElement("div"); // color box banaya
    colorDiv.id = `color${i + 1}`; // id assign ki (color1, color2, ...)
    colorDiv.style.backgroundColor = color; // background color set
    colorDiv.className = "colorBox"; // class assign ki for styling

    const hexName = document.createElement("p"); // hex text ke liye <p> tag
    hexName.textContent = color; // usme color value likhi
    hexName.className = "hexName"; // class assign ki
    colorDiv.appendChild(hexName); // text ko box me add kiya
    colorContainer.appendChild(colorDiv); // box ko container me add kiya
  });

  // 🔹 Click hone par color ko copy karega
  const copyHexColor = (id) => {
    const colorEl = document.getElementById(id); // jis box pe click hua usko select kiya

    // Clipboard me uska text copy kiya
    navigator.clipboard
      .writeText(colorEl.textContent)
      .then(() => {
        alert(`Copied ${colorEl.textContent} to clipboard!`); // Success alert
      })
      .catch((error) => {
        alert(`Failed to copy ${colorEl.textContent} to clipboard: ${error}`); // Error alert
      });
  };

  // 🔹 Sabhi colorBox par click event lagaya
  const colorsTag = document.querySelectorAll(".colorBox"); // sabhi .colorBox select kiye
  colorsTag.forEach((colors, i) => {
    colors.addEventListener("click", () => copyHexColor(`color${i + 1}`)); // click par copyHexColor call
  });
};

// 🔹 Page load hote hi color palette show ho jaye
changeColorPalette();

// 🔹 Button click hone par naye colors generate honge
btn.addEventListener("click", changeColorPalette);
