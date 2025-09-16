const messagesDiv = document.getElementById("messages");
let selectedCategory = null;
let selectedProblem = null;
const userId = "user_" + Date.now(); // unique user ID for this session


// On page load

window.onload = function() {
  showTypingMessage("🌊 Hello, welcome! What can I assist you with?", showCategories);
};


// Typing animation

function showTypingMessage(text, callback) {
  const botMsg = document.createElement("div");
  botMsg.className = "bot typing";
  messagesDiv.appendChild(botMsg);

  let i = 0;
  function type() {
    if (i < text.length) {
      botMsg.textContent += text.charAt(i);
      i++;
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
      setTimeout(type, 30);
    } else {
      botMsg.classList.remove("typing");
      if (callback) callback();
    }
  }
  type();
}


// Show main categories

function showCategories() {
  const categories = ["Network Problems", "Software Problems", "Hardware Problems"];
  
  categories.forEach(category => {
    const div = document.createElement("div");
    div.className = "bot category-box";

    const btn = document.createElement("button");
    btn.textContent = category;
    btn.onclick = () => handleCategory(category, div);
    div.appendChild(btn);

    messagesDiv.appendChild(div);
  });

  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}


// Handle category selection

function handleCategory(category, div) {
  div.remove();
  selectedCategory = category;
  showUserMessage(category);
  logConversationToRasa("action_log_conversation", {category: category});

  if (category === "Network Problems") showTypingMessage("🌐 Please select your specific network issue:", showNetworkOptions);
  else if (category === "Software Problems") showTypingMessage("💻 Please select your specific software issue:", showSoftwareOptions);
  else if (category === "Hardware Problems") showTypingMessage("🖥️ Please select your specific hardware issue:", showHardwareOptions);
}


// Sub-options (problems)

function createList(options, handler) {
  options.forEach((option, index) => {
    const div = document.createElement("div");
    div.className = "bot problem-box";
    div.innerHTML = `<strong>${index + 1}. ${option}</strong>`;
    div.onclick = () => handler(option, div);
    messagesDiv.appendChild(div);
  });
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function showNetworkOptions() {
  const networkOptions = ["IP Conflict", "Static IP", "Dynamic IP", "Wi-Fi Device Troubleshooting", "Configuration of 802.1x"];
  createList(networkOptions, handleNetworkOption);
}

function showSoftwareOptions() {
  const softwareOptions = ["Blue Screen of Death", "Smart Board Screen Share", "Outlook Profile Error", 
                           "System File Error", "Format", "Clone", "Microsoft Activation", 
                           "Java Installation", "Browser Reset", "Business Skype"];
  createList(softwareOptions, handleSoftwareOption);
}

function showHardwareOptions() {
  const hardwareOptions = ["Printer", "CMOS Battery", "LaserJet 4003 Startup Error"];
  createList(hardwareOptions, handleHardwareOption);
}


// Handle problem selection with solutions

function handleOptionWithSteps(option, div, solutions) {
  div.remove();
  selectedProblem = option;
  showUserMessage(option);
  logConversationToRasa("action_log_conversation", {category: selectedCategory, problem: selectedProblem});

  // Display the solution steps with links
  showBotMessage(solutions[option]);
  setTimeout(askIfProblemSolved, 500);
}


// Problem solutions

function handleNetworkOption(option, div) { handleOptionWithSteps(option, div, {
  "IP Conflict": ["1️⃣ Open Command Prompt as admin.","2️⃣ Type 'ipconfig /release'","3️⃣ Type 'ipconfig /renew'","4️⃣ Check network","📄 ,<a href='./assests/ip_address_conflict.pptx' target='_blank'>Download Guide</a>"],
    "Static IP": ["1️⃣ Go to Network Settings","2️⃣ Use 'Static IP'","3️⃣ Enter IP info","4️⃣ Save & restart","📄 <a href='/assets/static_ip_guide.pdf' target='_blank'>Download Guide</a>"],
  "Dynamic IP": ["1️⃣ Ensure DHCP enabled","2️⃣ Restart device","3️⃣ Verify IP assignment","📄 <a href='assets/dynamic_ip_guide.pdf' target='_blank'>Download Guide</a>"],
  "Wi-Fi Device Troubleshooting": ["1️⃣ Check Wi-Fi","2️⃣ Restart router","3️⃣ Reconnect","4️⃣ Correct password","📄 <a href='./assests/wifi_device_troubleshooting.pptx' target='_blank'>Download Guide</a>"],
  "Configuration of 802.1x": ["1️⃣ Open network properties","2️⃣ Enable 802.1x","3️⃣ Enter credentials","4️⃣ Test connection","📄 <a href='./assests/8021x.pptx' target='_blank'>Download Guide</a>"]
});}

function handleSoftwareOption(option, div) { handleOptionWithSteps(option, div, {
  "Blue Screen of Death": ["1️⃣ Restart PC","2️⃣ Update Windows","3️⃣ Update drivers","4️⃣ Run Memory Diagnostic","📄 <a href='./assests/Blue_Screen_of_Death.pptx' target='_blank'>Download Guide</a>"],
  "Smart Board Screen Share": ["1️⃣ Install drivers","2️⃣ Check connection","3️⃣ Reconnect display","📄 <a href='./assests/smart_board_screen_share.pptx' target='_blank'>Download Guide</a>"],
  "Outlook Profile Error": ["1️⃣ Close Outlook","2️⃣ Control Panel > Mail","3️⃣ Repair/create profile","4️⃣ Restart Outlook","📄 <a href='./assests/OutLook_Profile_Error.pptx' target='_blank'>Download Guide</a>"],
  "System File Error": ["1️⃣ Open Command Prompt as admin","2️⃣ Run 'sfc /scannow'","3️⃣ Restart","📄 <a href='./assests/System_file_error.pptx' target='_blank'>Download Guide</a>"]
});}

function handleHardwareOption(option, div) { handleOptionWithSteps(option, div, {
  "Printer": ["1️⃣ Check power/cables","2️⃣ Restart printer","3️⃣ Install drivers","📄 <a href='assets/printer_guide.pdf' target='_blank'>Download Guide</a>"],
  "CMOS Battery": ["1️⃣ Power off","2️⃣ Open case","3️⃣ Replace battery","📄 <a href='assets/cmos_battery_guide.pdf' target='_blank'>Download Guide</a>"],
  "LaserJet 4003 Startup Error": ["1️⃣ Check toner","2️⃣ Power cycle","3️⃣ Check cables","📄 <a href='./assests/Laserjet_4003_startup_Error.pptx' target='_blank'>Download Guide</a>"]
});}


// Ask if solved

function askIfProblemSolved() {
  showTypingMessage("✅ Did this solution solve your problem?", () => {
    createList(["Yes", "No"], handleProblemSolvedResponse);
  });
}

function handleProblemSolvedResponse(option, div) {
  div.remove();
  showUserMessage(option);
  if(option === "Yes") {
    showBotMessage(["🎉 Great! Happy to help!"]);
    setTimeout(askFeedback, 500);
  } else {
    setTimeout(offerMoreAssistance, 500);
  }
}


// Offer more assistance

function offerMoreAssistance() {
  showTypingMessage("💡 You can now ask our AI assistant for more help or send a request to the help desk.", () => {
    createList(["Ask AI", "Send Request to Help Desk"], handleAssistanceChoice);
  });
}

function handleAssistanceChoice(option, div) {
  div.remove();
  showUserMessage(option);
  if (option === "Ask AI") {
    showBotMessage(["🤖 AI assistant is ready! Type your question below."]);
  } else {
    showBotMessage(["📩 Your request has been sent to the help desk."]);
  }
}


// Feedback

function askFeedback() {
  showTypingMessage("⭐️ How would you rate your experience today?", () => {
    createList(["Excellent", "Good", "Average", "Poor"], handleFeedback);
  });
}

function handleFeedback(option, div) {
  div.remove();
  showUserMessage(option);
  logConversationToRasa("action_store_feedback", {feedback: option, rating: option});
  showBotMessage(["🙏 Thank you for your feedback!"]);
}


// Show user / bot messages

function showUserMessage(text) {
  const userMsg = document.createElement("div");
  userMsg.className = "user";
  userMsg.textContent = text;
  messagesDiv.appendChild(userMsg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function showBotMessage(textArray) {
  const botMsg = document.createElement("div");
  botMsg.className = "bot";
  botMsg.innerHTML = textArray.join("<br>");
  messagesDiv.appendChild(botMsg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}


// Send messages to Rasa actions directly

async function logConversationToRasa(actionName, parameters) {
  try {
    await fetch(`http://localhost:5005/conversations/${userId}/execute`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        name: actionName,
        parameters: parameters
      })
    });
  } catch (err) {
    console.error("Error logging conversation:", err);
  }
}


// User text input

document.getElementById("userInput").addEventListener("keydown", function(e){
    if(e.key === "Enter") sendMessage();
});

function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if(!message) return;

  showUserMessage(message);
  input.value = "";

  // send to Rasa REST API for AI reply
  sendToRasa(message).then(responses => {
    responses.forEach(r => showBotMessage([r.text || ""]));
    logConversationToRasa("action_log_conversation", {message: message}); // log free text
  });
}


// Send message to Rasa bot

async function sendToRasa(message){
  try{
      const response = await fetch("http://localhost:5005/webhooks/rest/webhook",{
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({sender:userId, message:message})
      });
      return await response.json();
  } catch(err){
      console.error(err);
      return [{text:"Sorry, AI is not available right now."}];
  }
}

