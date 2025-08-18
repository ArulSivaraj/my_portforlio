# EmailJS Setup Guide for Gmail Integration

## Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

## Step 2: Add Email Service
1. Go to Email Services in your EmailJS dashboard
2. Click "Add New Service"
3. Choose "Gmail" as your email provider
4. Connect your Gmail account (arulgs003@gmail.com)
5. Note down the Service ID (e.g., "service_xxxxxxx")

## Step 3: Create Email Template
1. Go to Email Templates in your dashboard
2. Click "Create New Template"
3. Use this template structure:

**Template Name**: Portfolio Contact Form

**Subject**: New message from {{from_name}} - {{subject}}

**Content**:
```
Hello Arul,

You have received a new message from your portfolio website:

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Test the template and save it
5. Note down the Template ID (e.g., "template_xxxxxxx")

## Step 4: Get Public Key
1. Go to Account > General in your EmailJS dashboard
2. Find your Public Key (e.g., "xxxxxxxxxxxxxxx")

## Step 5: Update Environment Variables
Update your .env file with the actual values:

```
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxx  
REACT_APP_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

## Step 6: Restart Development Server
After updating .env file, restart your React app:
```bash
npm start
```

## Step 7: Test the Contact Form
1. Fill out the contact form on your portfolio
2. Click "Send Message"
3. Check your Gmail inbox for the message

## Security Notes:
- Public key is safe to expose in frontend code
- EmailJS handles Gmail authentication securely
- All emails will come from your connected Gmail account
- Free plan includes 200 emails/month (upgrade available)

## Troubleshooting:
- If emails don't send, check browser console for errors
- Verify all environment variables are correctly set
- Make sure template field names match form field names
- Check EmailJS dashboard for delivery status

## Alternative Options:
If you prefer other methods:
1. **Formspree**: Simple form backend service
2. **Netlify Forms**: If hosting on Netlify
3. **Custom Backend**: Express.js with Nodemailer
4. **mailto: links**: Opens user's default email client
