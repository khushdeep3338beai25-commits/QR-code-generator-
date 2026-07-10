QR Code Generator
A lightweight QR Code Generator built using Node.js. This project allows users to enter any URL or text from the command line and instantly generates a QR code image (PNG) that can be scanned by any QR code reader.
Features
Generate QR codes from any URL or text
Interactive command-line interface using Inquirer
Saves the generated QR code as a PNG image
Stores the entered URL/text in a .txt file
Simple and beginner-friendly Node.js project
Technologies Used
Node.js
JavaScript
Inquirer
qr-image
File System (fs) module
How It Works
Run the application.
Enter a URL or any text when prompted.
The program generates a QR code.
The QR code is saved as qr_img.png.
The entered text is stored in URL.txt.
Installation
npm install
Run the Project
node index.js
Example
Input:
https://github.com/yourusername
Output:
qr_img.png
URL.txt
