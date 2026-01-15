const dotevn = require('dotenv')
const nodemailer = require('nodemailer')

dotevn.config()

const sendEmailOrder = async(email,orderItems) =>{
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true, // Use true for port 465, false for port 587
        auth: {
            user: process.env.EMAIL_ADDRESS,
            pass: process.env.EMAIL_PASSWORD,
        },
});

// Send an email using async/await

    const info = await transporter.sendMail({
        from: `SHOP XE MÁY <${process.env.EMAIL_ADDRESS}>`,
        to: email,
        subject: "Bạn đã đặt hàng thành công ✔",
        text: "Thông tin đơn hàng của bạn : ", // Plain-text version of the message
        html: `
            <h3>Thông tin đơn hàng</h3>
            <ul>
            ${orderItems.map(item => `
                <li>
                ${item.name} - SL: ${item.amount} - Giá: ${item.price}
                </li>
            `).join("")}
            </ul>
        `, // HTML version of the message
    });

    console.log("Message sent:", info.messageId);

}

module.exports = {
    sendEmailOrder
}