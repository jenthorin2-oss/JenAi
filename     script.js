const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, sender){

    const message = document.createElement("div");

    message.classList.add("message");

    message.classList.add(sender);

    message.textContent = text;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;

}

sendBtn.addEventListener("click", function(){

    const text = userInput.value.trim();

    if(text === "") return;

    addMessage(text,"user");

    userInput.value = "";

    setTimeout(function(){

        addMessage("🤖 আমি এখনো Demo Mode-এ আছি। শীঘ্রই OpenAI AI যুক্ত হবে!","bot");

    },500);

});

userInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendBtn.click();

    }

});