
async function translateText() {

    const input = document.getElementById("inputText").value.trim();
    const from = document.getElementById("fromLanguage").value;
    const to = document.getElementById("toLanguage").value;

    const output = document.getElementById("outputText");
    const status = document.getElementById("status");

    if (input === "") {
        status.innerText = "Please enter some text!";
        return;
    }

    if (from === to) {
        output.innerText = input;
        status.innerText = "Translation completed!";
        return;
    }

    status.innerText = "Translating...";
    output.innerText = "";

    try {
        const url = "https://api.mymemory.translated.net/get?q="
            + encodeURIComponent(input)
            + "&langpair=" + from + "|" + to;

        const response = await fetch(url);
        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed");
        }

        output.innerText = data.responseData.translatedText;
        status.innerText = "Translation completed successfully!";

    } catch (error) {
        output.innerText = "Translation unavailable. Please try again.";
        status.innerText = error.message;
    }
}

function swapLanguages() {

    const from = document.getElementById("fromLanguage");
    const to = document.getElementById("toLanguage");

    const temp = from.value;
    from.value = to.value;
    to.value = temp;
}

function copyText() {

    const text = document.getElementById("outputText").innerText;

    if (!text || text === "Your translation will appear here...") {
        document.getElementById("status").innerText =
            "Nothing to copy!";
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => {
            document.getElementById("status").innerText =
                "Text copied successfully!";
        })
        .catch(() => {
            document.getElementById("status").innerText =
                "Unable to copy text.";
        });
}

function speakText() {

    const text = document.getElementById("outputText").innerText;

    if (!text || text === "Your translation will appear here...") {
        document.getElementById("status").innerText =
            "Nothing to speak!";
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = document.getElementById("toLanguage").value;

    window.speechSynthesis.speak(speech);
}
