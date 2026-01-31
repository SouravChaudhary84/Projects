const qrformEl = document.getElementById("qr-form");
const qrContainerEl = document.getElementById("qrContainer");
const qrCodeImgEl = document.getElementById("qr-code");
const qrInput = document.getElementById("text-input");
const qrBtn = document.getElementById("generate-btn");

// Download QR code image
const downloadBtn = document.createElement("a");
downloadBtn.textContent = "Download QR Code";
downloadBtn.style.display = "none"; // Hide the download link initially
downloadBtn.style.marginTop = "10px"; // Add some margin for spacing
downloadBtn.style.backgroundColor = "#4CAF50"; // Green background
downloadBtn.style.color = "#fff"; // White text
downloadBtn.style.padding = "8px 12px"; // Some padding
downloadBtn.style.cursor = "pointer"; // Pointer cursor on hover
downloadBtn.style.borderRadius = "4px"; // Rounded corners
downloadBtn.style.textDecoration = "none"; // No underline
qrContainerEl.appendChild(downloadBtn); // Append to QR container

// QR display karne ka function
const DisplayQr = (url) => {
  if (!url) return; // Agar URL nahi hai to function se bahar nikal jao

  qrCodeImgEl.src = url; // Image ka source set
  qrBtn.textContent = "Generating QR Code..."; // Button text update
  qrBtn.disabled = true; // Button ko disable kiya

  // QR code image load hone par
  qrCodeImgEl.addEventListener(
    "load",
    () => {
      setTimeout(() => {
        qrContainerEl.classList.add("show"); // QR code container ko dikhana
        qrBtn.textContent = "QR Code"; // Button text reset
        qrBtn.disabled = false; // Button ko enable kiya

        // QR code download link update
        downloadBtn.href = qrCodeImgEl.src;
        downloadBtn.download = "qr-code.png"; // Default file name for download
        downloadBtn.style.display = "block"; // Show the download link
      }, 500); // Thoda delay for smooth transition
    },
    { once: true } // Event listener ko sirf pehli baar trigger hone do
  );
};

// Form submit hone par event listener lagaya hai
qrformEl.addEventListener("submit", (event) => {
  // Default form submit action rok diya
  event.preventDefault();
  // Form ke data ko FormData object me liya
  const formData = new FormData(qrformEl);
  // Form se 'text-input' field ka value nikala
  const qrData = formData.get("text-input");

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`;

  DisplayQr(qrUrl);
});

qrInput.addEventListener("keyup", (event) => {
  event.preventDefault();
  if (!qrInput.value.trim()) {
    qrContainerEl.classList.remove("show");
    qrCodeImgEl.src = ""; // QR code image ko clear kar diya
    downloadBtn.style.display = "none"; // Download link ko hide kar diya
  }
});
