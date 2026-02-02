const nodemailer = require("nodemailer");

async function sendEmail(reportPath) {
  try {
    let transporter = nodemailer.createTransport({
      host: "mail.authsmtp.com",
      port: 587,
      secure: false,
      auth: {
        user: "ac65153",
        pass: "snzjgjn5spmgha",
      },
    //   tls: {
        // rejectUnauthorized: false
    //   }
    });

    const info = await transporter.sendMail({
      from: '"Automation QA" <donotreply@benefitalign.com>',
      to: "sunpreet.bhatiya@speridian.com,anandhakumar.r@speridian.com",
      subject: "Automation Test Report",
      text: "Attached is the latest test execution report.",
      attachments: [
        {
          filename: "report.html",
          path: reportPath,
        }
      ],
    });

    console.log("Email successfully sent!", info.messageId);
  } catch (error) {
    console.error("❌ Email failed:", error);
  }
}

module.exports = sendEmail;
