import express from "express";
import nodemailer from "nodemailer";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

import cors from "cors";

dotenv.config();
const app = express();
const port = 3000;

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Enable CORS for all routes
app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

// Body parser middleware to parse form data
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/send-email", (req, res) => {
  console.log("API hit hui hai");
  const { to, cc, bcc, subject, message } = req.body;

  if (!to || !subject || !message) {
    return res.status(400).json({ error: "All required fields missing" });
  }

  // Create a transporter with your Gmail credentials or app password (enable 2-step verification and generate app password)
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.USER,
      pass: process.env.PASS, // Use app password, not your regular password
    },
  });

  // Setup email data
  let mailOptions = {
    from: process.env.USER,
    to: to,
    cc: cc,
    bcc: bcc,
    subject: subject,
    text: message,
  };

  // Send email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).send("Email sending failed: " + error.toString());
    }
    res.send("Email sent: " + info.response);
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
