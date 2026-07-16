console.log("background js is working")

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type == "SELECTED_TEXT") {
        console.log(message.payload, "selected text");

        callApi(message.payload, sendResponse)
        return true;
    }
})

async function callApi(message, sendResponse) {

    const body = {
        resumeInBase64: message.resume.content,
        jd: message.jd
    }

    console.log(body, 'body')

    fetch(
        `http://localhost:4000/get-ats`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        }
    )
        .then((data) => data.json())
        .then((dataInObject) => {
            console.log(dataInObject, 'data from api');

            // save full result so the popup (App.jsx) can read it
            chrome.storage.local.set({ atsResult: dataInObject.data }, () => {
                console.log("ATS result saved to storage");
            });

            // show a badge on the extension icon so user knows a result is ready
            chrome.action.setBadgeText({ text: "✓" });
            chrome.action.setBadgeBackgroundColor({ color: "#1a7f4b" });

            sendResponse({ success: true, data: dataInObject.data });
        })
        .catch(err => {
            console.log(err, 'err from fetch');

            // show a red "!" badge so the user knows something failed
            chrome.action.setBadgeText({ text: "!" });
            chrome.action.setBadgeBackgroundColor({ color: "#c0392b" });

            sendResponse({ success: false, error: "Something went wrong" });
        })

}