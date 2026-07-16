//Has access to website dom
console.log("content.js is working")

let btn = null;

document.addEventListener("mouseup", (e) => {
    const selectedText = window.getSelection().toString().trim();
    console.log(selectedText, "selected text");

    if (e.target.id == "btn") {
        return;
    }

    if (selectedText.length > 15) {
        createButton(selectedText);
    }
})


function createButton(selectedText) {

    if (btn) {
        btn.remove();
    }

    btn = document.createElement("button");

    btn.id = "btn"

    btn.innerText = 'Get ATS Score';

    btn.style.backgroundColor = 'black';

    btn.style.position = "fixed";

    btn.style.color = 'white';

    btn.style.padding = '5px';

    btn.style.zIndex = 9999;

    btn.style.top = '100px';

    btn.style.right = '30px';

    console.log(btn, 'btn');

    btn.addEventListener("click", () => sendTextToBackground(selectedText))

    document.body.appendChild(btn);
}

async function sendTextToBackground(text) {

    const storage = await chrome.storage.local.get(["resume"]);
    console.log(storage, "resume complete")

    if (!storage.resume) {
        alert("No resume found! Upload it!!");
        return;
    }

    console.log(storage.resume.content, "resume content");

    btn.disabled = true;
    btn.innerText = "Analyzing...";
    btn.style.opacity = 0.7;

    chrome.runtime.sendMessage(
        {
            type: "SELECTED_TEXT",
            payload: { resume: storage.resume, jd: text }
        },
        (response) => {
            console.log(response, "response coming from background")

            btn.disabled = false;
            btn.style.opacity = 1;

            if (!response || !response.success) {
                btn.innerText = "Failed - try again";
            } else {
                btn.innerText = "Done! Click the extension icon ↗";
            }

            setTimeout(() => {
                btn && btn.remove();
            }, 5000)
        }
    )
}