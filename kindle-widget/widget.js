async function fetchReadingStats() {

    try {

        const response = await fetch(
            "https://www.amazon.com/kindle/reading/insights",
            { credentials: "include" }
        );

        const html = await response.text();

        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");

        const streakElement = doc.querySelector("[data-testid='streak-count']");

        let streak = "Reading stats unavailable";

        if (streakElement) {
            streak = "🔥 " + streakElement.textContent.trim() + " day streak";
        }

        const widget = document.getElementById("reading-streak");

        if (widget) {
            widget.textContent = streak;
        }

    } catch (error) {
        console.log("Error loading reading stats", error);
    }

}

fetchReadingStats();