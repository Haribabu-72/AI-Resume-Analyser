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
            sendResponse(dataInObject.data.ats);
        })
        .catch(err => {
            console.log(err, 'err from fetch');
            sendResponse("Something went wrong");
        })



}