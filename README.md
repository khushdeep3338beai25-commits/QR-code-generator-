
# QR Code Generator

A lightweight and beginner-friendly QR Code Generator built using **Node.js**. This command-line application allows users to enter any URL or text and instantly generate a scannable QR code image.

## Features

- Generate QR codes from any URL or text.
- Interactive command-line interface using Inquirer.
- Generate and save QR codes as PNG images.
- Automatically store entered text or URLs in a `.txt` file.
- Simple, fast, and easy-to-use application.
- Beginner-friendly Node.js project.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **JavaScript** – Application logic.
- **Inquirer** – Interactive command-line prompts.
- **qr-image** – QR code generation.
- **File System (fs)** – File creation and data storage.

## Project Structure

```text
QR-Code-Generator/
│
├── index.js       # Main application file
├── package.json   # Project dependencies
├── package-lock.json
├── qr_img.png     # Generated QR code image
├── URL.txt        # Stores entered URL or text
└── README.md      # Project documentation
```

## Installation

**1. Clone the repository**

```bash
git clone <your-repository-url>
```

**2. Navigate to the project directory**

```bash
cd QR-Code-Generator
```

**3. Install dependencies**

```bash
npm install
```

## Run the Project

Start the application using:

```bash
node index.js
```

Enter your desired URL or text when prompted.

## Example

**Input:**

```text
https://github.com/yourusername
```

**Generated Output:**

- `qr_img.png` – Contains the generated QR code.
- `URL.txt` – Stores the entered URL or text.

## How It Works

1. Run the application using Node.js.
2. Enter a URL or any text in the command-line prompt.
3. Inquirer collects the user input.
4. The `qr-image` package converts the input into a QR code.
5. The QR code is saved as a PNG image.
6. The entered text is stored in `URL.txt`.

## Future Improvements

- Allow users to customize QR code colors.
- Support different image formats.
- Add options to customize QR code size.
- Build a graphical user interface.
- Generate multiple QR codes in one session.

## Author

**Khushdeep Kaur**

---

⭐ If you find this project useful, consider giving it a star!
