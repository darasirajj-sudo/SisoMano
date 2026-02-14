let count = 0;
const trigger = document.getElementById('secret-trigger');
const lockScreen = document.getElementById('lock-screen');
const chatPage = document.getElementById('chat-page');

// ١. ئەگەر ٥ جاران کلیک ل سەر ناڤێ فیزیا هاتە کرن
trigger.onclick = () => {
    count++;
    if (count === 5) {
        lockScreen.classList.remove('hidden');
        count = 0;
    }
};

// ٢. پشکنینا پاسوۆردێ
function unlock() {
    const pass = document.getElementById('pass-code').value;
    if (pass === "Manom") {
        lockScreen.classList.add('hidden');
        document.getElementById('physics-page').classList.add('hidden');
        chatPage.classList.remove('hidden');
        startChatSync(); // دەستپێکرنا وەرگرتنا نامەیان
    } else {
        alert("کۆد خەلەتە!");
    }
}

// ٣. گرێدان دگەل سێرڤەرێ گوگل (Google Sheets)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxn13SYjCV21Psmawtom0r78Dk8dqjdeIdQSiG2MLuWcnybAeGyH1IT0hO_8jwhNy9GiQ/exec"; 
const USER_NAME = "Me"; // یان ناڤێ وێ

async function sendMsg() {
    const input = document.getElementById('msg-input');
    const msg = input.value.trim();
    if (!msg) return;

    input.value = "";
    await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ user: USER_NAME, msg: msg })
    });
    loadMessages();
}

async function loadMessages() {
    const res = await fetch(GOOGLE_SCRIPT_URL);
    const data = await res.json();
    const box = document.getElementById('chat-messages');
    box.innerHTML = "";
    
    data.forEach(item => {
        const div = document.createElement('div');
        div.className = bubble `${item.u === USER_NAME ? 'sent' : 'received'}`;
        div.innerHTML = `<b>${item.u}:</b><br>${item.m}`;

        // ۱. ب ئێک کلیک ل سەر نامێ، ئەلێرت دهێت
        div.onclick = async () => {
            if (confirm("Are you sure to delete this message?")) {
                // ۲. ئەگەر تە گۆت OK، دێ ب رێکا لینکی نامێ ڕەش کەت
                await fetch(GOOGLE_SCRIPT_URL + "?action=del&r=" + item.r);
                loadMessages(); // نوی کرنا چاتێ
            }
        };

        box.appendChild(div);
    });
}



document.getElementById('send-btn').onclick = sendMsg;



async function sendMsg() {
    const input = document.getElementById('msg-input');
    const msgText = input.value.trim();
    
    if (!msgText) return;

    // ١. ئێکسەر نامێ ل سەر شاشا خۆ نیشان بدە (بۆ هندێ تو ببینی نامە چوو)
    const chatBox = document.getElementById('chat-messages');
    const myMsgDiv = document.createElement('div');
    myMsgDiv.className = 'bubble sent';
    myMsgDiv.innerHTML = `<b>Me:</b><br>${msgText}`;
    chatBox.appendChild(myMsgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    // ٢. پاشان نامێ بنێرە بۆ سێرڤەری
    input.value = "";
    
    if (GOOGLE_SCRIPT_URL !== "لێرەدا_لینکا_خۆ_دانیە") {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify({ user: USER_NAME, msg: msgText })
        });
    }
}



// فەنکشنا کورت بۆ ڕەشکرنێ ب پرسێڤە
async function askAndDelete(rowID) {
    if (confirm("تۆ یێ ڕژدی دێ ڕەش کەی؟")) {
        await fetch(GOOGLE_SCRIPT_URL + "?action=deleteRow&row=" + rowID);
        loadMessages(); // نوی کرنا چاتێ
    }
}