export function generateVerificationOtpEmailTemplate(otpCode) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Email Verification</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
        <tr>
          <td style="background-color: #4CAF50; padding: 20px; color: white; text-align: center;">
            <h2>SecureShare Verification</h2>
          </td>
        </tr>
        <tr>
          <td style="padding: 30px; text-align: center;">
            <p style="font-size: 18px; margin-bottom: 20px;">Hello</p>
            <p style="font-size: 16px; color: #555;">Your verification code is:</p>
            <h1 style="color: #4CAF50; font-size: 36px; margin: 20px 0;">${otpCode}</h1>
            <p style="font-size: 14px; color: #888;">This code will expire in 10 minutes.</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 20px; text-align: center; font-size: 12px; color: #aaa;">
            If you didn't request this, please ignore this email.
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

export function generateForgotPasswordEmailTemplate(resetPasswordUrl){
  return`<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Password Reset</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
  <table width="100%" cellpadding="0" cellspacing="0" 
         style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
    <tr>
      <td style="background-color: #4CAF50; padding: 20px; color: white; text-align: center;">
        <h2>SecureShare Password Reset</h2>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px; text-align: center;">
        <p style="font-size: 18px; margin-bottom: 20px;">Hello,</p>
        <p style="font-size: 16px; color: #555;">You requested to reset your password. Click the button below:</p>
        
        <!-- ✅ Reset Button -->
        <a href="${resetPasswordUrl}" 
           style="display: inline-block; padding: 12px 24px; margin: 20px 0; 
                  font-size: 18px; color: #ffffff; background-color: #4CAF50; 
                  text-decoration: none; border-radius: 6px;">
          Reset Password
        </a>

        <p style="font-size: 14px; color: #888;">This link will expire in 10 minutes.</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 20px; text-align: center; font-size: 12px; color: #aaa;">
        If you didn't request a password reset, you can safely ignore this email.
      </td>
    </tr>
  </table>
</body>
</html>

`
}