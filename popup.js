// ===== Extract User IDs =====
document.getElementById("extractIds").addEventListener("click", async function() {
    let tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    let tab = tabs[0];

    const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: function() {
            var records = document.querySelectorAll("#record_list div[data-user]");
            var arr = [];
            for (var i = 0; i < records.length; i++) {
                var el = records[i];
                var circleBox = el.querySelector(".circle_box");
                if (!circleBox) continue;
                var val = parseInt(circleBox.textContent.trim(), 10);
                if (isNaN(val) || val <= 0) continue;

                var id = el.getAttribute("data-user");
                var nameEl = el.querySelector(".author_name");
                var name = nameEl ? nameEl.innerText.trim() : "";
                arr.push({ id: id, name: name });
            }
            return arr;
        }
    });

    var users = (results && results[0] && results[0].result) ? results[0].result : [];
    var list = document.getElementById("userList");
    list.innerHTML = "";

    if (users.length === 0) {
        list.innerHTML = "<li>No users found</li>";
    } else {
        users.forEach(function(u) {
            var li = document.createElement("li");
            var link = document.createElement("a");
            link.textContent = u.name ? (u.id + " → " + u.name) : u.id;
            link.onclick = function() {
                chrome.tabs.create({ url: "https://www.z2u.com/Chat/" + u.id });
            };
            li.appendChild(link);
            list.appendChild(li);
        });
    }
});

// ===== Read Messages =====
document.getElementById("readMessages").addEventListener("click", async function() {
    let tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    let tab = tabs[0];

    const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: function() {
            var messages = document.querySelectorAll(".chat_message_li.message_left");
            var arr = [];
            for (var i = 0; i < messages.length; i++) {
                var el = messages[i];
                var textEl = el.querySelector(".textbox");
                var dateEl = el.querySelector(".text_date");
                var text = textEl ? textEl.innerText.trim() : "";
                var date = dateEl ? dateEl.innerText.trim() : "";
                arr.push({ text: text, date: date });
            }
            return arr;
        }
    });

    var messages = (results && results[0] && results[0].result) ? results[0].result : [];
    var container = document.getElementById("messages");
    container.innerHTML = "";

    if (messages.length === 0) {
        container.innerHTML = "<p>No messages found on this page</p>";
    } else {
        messages.forEach(function(msg) {
            var div = document.createElement("div");
            div.className = "message";
            div.innerHTML = "<strong>" + msg.date + "</strong><br>" + msg.text;
            container.appendChild(div);
        });
    }
});