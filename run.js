const { spawn } = require("child_process");
const sendReport = require("./utils/sendEmail.js");
const config = require("./mail-config.json");
const path = require("path");


const testFile = process.argv[2] || "";
const args = ["playwright", "test"];

if (testFile) args.push(testFile);

const child = spawn("npx", args, { shell: true, stdio: "inherit" });

child.on("close", async (code) => {
  console.log(`\nTests completed with code: ${code}`);

  // 🔹 Wait 1.5 seconds to ensure report is fully generated
  await new Promise((res) => setTimeout(res, 2000));

  if (config.sendMail) {
    console.log("Sending email...");
    const reportPath = path.join(__dirname, "playwright-report", "index.html");
    await sendReport(reportPath);
  } else {
    console.log("Email trigger OFF");
  }
});

