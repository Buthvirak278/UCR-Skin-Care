const QRCode = require("qrcode");
const { exec } = require("child_process");

// Read amount + optional description from command line
const amount = parseFloat(process.argv[2]);
const ref = process.argv[3] || "UCR Skin Care"; // default reference

// Validate input
if (isNaN(amount) || amount <= 0) {
  console.error("❌ Please provide a valid amount. Example: node index.js 12.50 'Order#123'");
  process.exit(1);
}

// Format amount in USD
const formattedAmount = amount.toFixed(2);
const formattedUSD = amount.toLocaleString("en-US", {
  style: "currency",
  currency: "USD"
});

// ABA Payment link with ref
const qrLink = `https://pay.ababank.com/oRF8/kne86myz?amount=${formattedAmount}&ref=${encodeURIComponent(ref)}`;

// Generate QR
QRCode.toFile("payment.png", qrLink, {
  color: {
    dark: "#000000",
    light: "#ffffff"
  }
}, function (err) {
  if (err) {
    console.error("❌ Failed to generate QR:", err.message);
    process.exit(1);
  }

  console.log(`✅ QR code saved as payment.png for ${formattedUSD} (Ref: ${ref})`);

  // Auto-open QR image in Preview (Mac)
  exec("open payment.png");
});
