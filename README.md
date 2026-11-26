
<div align="center">

# ⚡ QR Code Generator

### Turn Any Text or URL Into a Scannable QR Code!

A simple, lightweight and interactive QR Code Generator built with **Node.js**. Generate QR codes instantly from your terminal and save them as PNG images.

<br>

![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

</div>

---

## ✨ Overview

**QR Code Generator** makes converting URLs and text into QR codes quick and effortless.

Simply enter your desired text or URL in the command line, and the application automatically generates a QR code image that can be scanned using any QR code reader.

No complicated setup. Just run, enter, and generate!

## 🚀 Features

| Feature | Description |
|---|---|
| 🔗 URL to QR | Convert any URL into a QR code |
| 📝 Text to QR | Generate QR codes from plain text |
| ⚡ Instant Generation | Create QR codes directly from the terminal |
| 💾 PNG Export | Automatically save QR codes as PNG images |
| 📄 Text Storage | Store entered content in a `.txt` file |
| 💻 Interactive CLI | Simple and user-friendly command-line interface |

## 🛠️ Tech Stack

- **Node.js** – Runtime environment
- **JavaScript** – Core application logic
- **Inquirer** – Interactive command-line prompts
- **qr-image** – QR code generation
- **File System (fs)** – File handling and storage

## 📂 Project Structure

```text
QR-Code-Generator/
│
├── index.js          # Main application
├── package.json      # Project configuration
├── package-lock.json # Dependency lock file
├── qr_img.png        # Generated QR code
├── URL.txt           # Stores entered content
└── README.md         # Documentation
```

## ⚙️ Getting Started

Follow these simple steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd QR-Code-Generator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
node index.js
```

## 📸 How to Use

**Step 1:** Launch the application in your terminal.

**Step 2:** Enter any URL or text when prompted.

**Step 3:** The application generates your QR code.

**Step 4:** Find your generated files in the project directory.

### 🎯 Example

**Input:**

```text
https://github.com/yourusername
```

**Output:**

```text
✅ QR Code Generated Successfully!

📁 qr_img.png
📄 URL.txt
```

<sub>The QR image and terminal message illustrate the expected output.</sub>

## 📦 Dependencies

This project uses the following npm packages:

- [Inquirer](https://www.npmjs.com/package/inquirer)
- [qr-image](https://www.npmjs.com/package/qr-image)

## 🔮 Future Enhancements

- 🎨 Custom QR code colors
- 📏 Adjustable QR code dimensions
- 🖼️ Multiple image format support
- 📚 QR code history
- 🌐 Web-based user interface
- 📱 Download and share generated QR codes

## 🎓 What I Learned

Through this project, I explored:

- Working with Node.js modules.
- Building interactive CLI applications.
- Handling user input with Inquirer.
- Generating QR codes using npm packages.
- Reading and writing files using the File System module.

---

<div align="center">

### 💡 Simple Input. Smart Output. Instant QR!

**If you like this project, don't forget to ⭐ the repository!**

Made with ❤️ using Node.js

</div>
