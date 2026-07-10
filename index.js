const inquirer = require("inquirer");
const qr = require("qr-image");
const fs = require("fs");

inquirer
  .prompt([
    {
      type: "input",
      name: "URL",
      message: "Enter the URL you want to convert into QR Code:",
    },
  ])
  .then((answers) => {
    const url = answers.URL;

    console.log("You entered:", url);

    // Generate QR Code
    const qr_png = qr.image(url, {
      type: "png",
    });

    qr_png.pipe(fs.createWriteStream("qr_code.png"));

    // Save URL in a text file
    fs.writeFile("URL.txt", url, (err) => {
      if (err) {
        console.log("Error:", err);
        return;
      }

      console.log("\n✅ QR Code generated successfully!");
      console.log("✅ qr_code.png created.");
      console.log("✅ URL.txt created.");
    });
  })
  .catch((err) => {
    console.log(err);
  });