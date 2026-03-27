async function refreshKindleIfNeeded() {

    const data = await browser.storage.local.get("lastKindleRefresh");

    const today = new Date().toDateString();

    if (data.lastKindleRefresh === today) {
        console.log("Kindle stats already refreshed today");
        return;
    }

    const tab = await browser.tabs.create({
        url: "https://www.amazon.com/kindle/reading/insights",
        active: false
    });

    console.log("Opening Kindle Insights to refresh stats");

    // close the tab after a few seconds
    setTimeout(() => {
        browser.tabs.remove(tab.id);
    }, 8000);

    browser.storage.local.set({
        lastKindleRefresh: today
    });
}

refreshKindleIfNeeded();