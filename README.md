# 📧 Email Sender Application

A simple and elegant Node.js application to send emails using Gmail SMTP with a normal web interface.

## Features

✨ **User-Friendly Interface** - Will add beautiful, responsive web form
📨 **Multiple Recipients** - Support for CC and BCC
🔒 **Secure** - Environment variables for credentials
⚡ **Fast** - Built with Express.js and Nodemailer

## Demo

- **Frontend**: Clean HTML form with CSS styling
- **Backend**: Express.js REST API
- **Email Service**: Gmail SMTP

## Prerequisites

- Node.js (v14 or higher)
- npm or pnpm
- Gmail account with [App Password enabled](https://support.google.com/accounts/answer/185833)

## Installation

1. **Clone or download the project**

```bash
cd "Send Email"
```

2. **Install dependencies**

```bash
npm install
# or
pnpm install
```

3. **Setup environment variables**

Create a `.env` file in the root directory:

```env
USER=your-email@gmail.com
PASS=your-app-password
PORT=3000
NODE_ENV=development
```

**How to get Gmail App Password:**
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification (if not already enabled)
3. Generate an App Password for Mail
4. Use the 16-character password in `PASS`

## Usage

1. **Start the server**

```bash
npm start
```

2. **Open browser**

Navigate to `http://localhost:3000`

3. **Send email**

Fill in the form:
- **Recipient Email** - Required (single email)
- **CC Emails** - Optional (comma-separated for multiple)
- **BCC Emails** - Optional (comma-separated for multiple)
- **Subject** - Required
- **Message** - Required

Click "Send Email" button and see the response!

## API Endpoints

### POST `/send-email`

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "cc": "cc1@example.com, cc2@example.com",
  "bcc": "bcc@example.com",
  "subject": "Hello",
  "message": "This is a test email"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Email sent successfully!"
}
```

**Error Response (400/500):**
```json
{
  "error": "Error message here"
}
```

## Project Structure

```
Send Email/
├── index.html          # Frontend form
├── server.js           # Express server & API
├── package.json        # Dependencies
├── .env               # Environment variables (NOT in git)
├── .env.example       # Template for environment variables
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Improvements needs to make:

✅ Add email validation
✅ Improve error handling
✅ Improve CSS styling
✅ Loading indicator
✅ Success/Error messages
✅ Static file serving
✅ Environment variable validation
✅ CC/BCC email parsing
✅ Comprehensive `.gitignore`
✅ `.env.example` template
✅ Improve project documentation

## Security Notes

🔒 **Never commit `.env` file to git**
- Credentials are in `.env` (added to `.gitignore`)
- Use `.env.example` as a template

🔒 **Use Gmail App Passwords**
- Never use your actual Gmail password
- Generate App Password in Google Account settings

## Troubleshooting

**"Email sending failed" error:**
- Check if `.env` file exists with correct credentials
- Verify Gmail App Password is correct
- Check if 2-Step Verification is enabled
- Allow "Less secure apps" if using regular password

**"CORS error" in console:**
- Server CORS is enabled for all origins
- Check if server is running on port 3000

**Can't connect to localhost:3000:**
- Ensure server is running: `npm start`
- Check if port 3000 is available
- Try a different port by setting `PORT` in `.env`

## Scripts

```bash
npm start       # Start server with nodemon (auto-reload on changes)
npm install     # Install dependencies
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Email**: Nodemailer
- **Utilities**: body-parser, cors, dotenv
- **Dev Tools**: nodemon

## License

Free to use for personal and commercial projects.

## Author

Created with ❤️.

---

**Happy Email Sending!** 🚀