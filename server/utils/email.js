const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_PORT == 465, // Use 'true' if port is 465, 'false' otherwise
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: process.env.SMTP_USER,
    to,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
};

const sendOtpEmail = async (email, otpCode) => {
  const subject = 'Your OTP for Shoe Store';
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #0056b3;">Shoe Store - One-Time Password (OTP)</h2>
      <p>Dear user,</p>
      <p>Your One-Time Password (OTP) for logging into Shoe Store is:</p>
      <h3 style="background-color: #f2f2f2; padding: 10px; border-radius: 5px; display: inline-block; letter-spacing: 2px;">${otpCode}</h3>
      <p>This OTP is valid for ${process.env.OTP_EXPIRE_MINUTES || 5} minutes.</p>
      <p>If you did not request this, please ignore this email.</p>
      <p>Thank you,</p>
      <p>The Shoe Store Team</p>
    </div>
  `;
  await sendEmail({ to: email, subject, html });
};

const sendOrderConfirmationEmail = async (order) => {
  const subject = `Order Confirmation - #${order._id}`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #0056b3;">Order Confirmation - Shoe Store</h2>
      <p>Dear ${order.user.name},</p>
      <p>Thank you for your order! Your order #${order._id} has been successfully placed and will be shipped soon.</p>
      <h3 style="color: #0056b3;">Order Details:</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <thead>
          <tr style="background-color: #f2f2f2;">
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Product</th>
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Size</th>
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Quantity</th>
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${order.orderItems
            .map(
              (item) => `
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.name}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.size}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.qty}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">$${item.price.toFixed(2)}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <p><strong>Total Price:</strong> $${order.totalPrice.toFixed(2)}</p>
      <h3 style="color: #0056b3;">Shipping Address:</h3>
      <p>
        ${order.shippingAddress.address}<br>
        ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}<br>
        ${order.shippingAddress.country}
      </p>
      <p>We will send you another email with tracking information once your order has shipped.</p>
      <p>If you have any questions, please don't hesitate to contact us.</p>
      <p>Thank you,</p>
      <p>The Shoe Store Team</p>
    </div>
  `;
  await sendEmail({ to: order.user.email, subject, html });

  // Also send to the admin email as requested by the user
  const adminSubject = `New Order Placed - #${order._id}`;
  const adminHtml = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #0056b3;">New Order Notification - Shoe Store</h2>
      <p>A new order #${order._id} has been placed by ${order.user.name} (${order.user.email}).</p>
      <h3 style="color: #0056b3;">Order Details:</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <thead>
          <tr style="background-color: #f2f2f2;">
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Product</th>
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Size</th>
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Quantity</th>
            <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${order.orderItems
            .map(
              (item) => `
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.name}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.size}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.qty}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">$${item.price.toFixed(2)}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <p><strong>Total Price:</strong> $${order.totalPrice.toFixed(2)}</p>
      <h3 style="color: #0056b3;">Shipping Address:</h3>
      <p>
        ${order.shippingAddress.address}<br>
        ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}<br>
        ${order.shippingAddress.country}
      </p>
      <p>This is an automated notification. Please check the admin panel for more details.</p>
    </div>
  `;
  await sendEmail({ to: "rahulrasal4361@gmail.com", subject: adminSubject, html: adminHtml });
};

module.exports = { sendOtpEmail, sendOrderConfirmationEmail };
