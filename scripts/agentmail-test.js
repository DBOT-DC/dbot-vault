const { AgentMailClient } = require('agentmail');

async function main() {
  const client = new AgentMailClient({
    apiKey: "am_us_pod_8151e2517eaa26ddda055c835bd0701704ea6a2060b82723fe08ac75a9ff8592",
  });

  console.log("🔧 Creating inbox for DBOT...");
  
  // Try different usernames
  const usernames = ["dbot-ai", "dbotagent", "dbot_ai", "thedbot"];
  
  let inbox = null;
  for (const username of usernames) {
    try {
      console.log(`Trying: ${username}...`);
      inbox = await client.inboxes.create({
        username: username,
        displayName: "DBOT",
        clientId: `dbot-inbox-${username}`
      });
      console.log("✅ Success!");
      break;
    } catch (e) {
      if (e.body?.name === "IsTakenError") {
        console.log(`  ❌ ${username} is taken, trying next...`);
      } else {
        throw e;
      }
    }
  }
  
  if (inbox) {
    console.log("📧 Inbox Details:");
    console.log("  - Username:", inbox.username);
    console.log("  - Email:", inbox.emailAddress);
    console.log("  - Display Name:", inbox.displayName);
    
    // Save to file
    const fs = require('fs');
    fs.writeFileSync('/home/node/shared/00-Internal-Files/AgentMail-Inbox.json', 
      JSON.stringify(inbox, null, 2));
    console.log("📁 Saved to AgentMail-Inbox.json");
  }
}

main().catch(err => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
