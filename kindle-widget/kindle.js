function saveStreak() {

    const text = document.body.innerText;

    const match = text.match(/Days in a row\s+(\d+)/i);

    if (match) {

        const streak = match[1];

        browser.storage.local.set({
            kindleStreak: streak
        });

        console.log("Saved Kindle streak:", streak);

    } else {

        console.log("Could not detect streak");

    }

}

setTimeout(saveStreak, 6000);