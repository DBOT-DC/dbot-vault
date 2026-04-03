const { AgentMailClient } = require('agentmail');

async function main() {
  const client = new AgentMailClient({
    apiKey: "am_us_pod_8151e2517eaa26ddda055c835bd0701704ea6a2060b82723fe08ac75a9ff8592",
  });

  const inboxId = "dbot-ai@agentmail.to";
  
  console.log("📤 Sending test email...");
  
  try {
    await client.inboxes.messages.send(inboxId, {
      to: "penny@dbot.dog",  // You'll need to update this to your actual email
      subject: "Hello from DBOT!",
      text: "This is a test email from your new AI agent! 🐶⛓️\n\nDecentralized Intelligence. Community Owned.",
    });
    console.log("✅ Test email sent successfully!");
  } catch (e) {
    console.log("📧 Note: Email send requires verified sender or paid plan");
    console.log("   Error:", e.body?.message || e.message);
  }
  
  // List messages (check inbox)
  console.log("\n📥 Checking inbox...");
  try {
    const messages = await client.inboxes.messages.list(inboxId, { limit: 5 });
    console.log("✅ Inbox accessible!");
    console.log("   Messages count:", messages.messages?.length || 0);
  } catch (e) {
    console.log("   Error checking inbox:", e.body?.message || e.message);
  }
}

main().catch(err => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
