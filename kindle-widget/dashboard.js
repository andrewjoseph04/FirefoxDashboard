browser.storage.local.get("kindleStreak").then((data) => {

    const widget = document.getElementById("reading-streak");

    if (!widget) return;

    if (data.kindleStreak) {
        widget.textContent = "🔥 " + data.kindleStreak + " day streak!";
    } else {
        widget.textContent = "Open Kindle Insights once";
    }

});