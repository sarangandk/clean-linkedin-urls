chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Check if the URL has changed or if the tab has completed loading.
    // In SPAs like LinkedIn, URL changes often happen without a 'complete' status event.
    if (changeInfo.url || (changeInfo.status === 'complete' && tab.url)) {
        // Use tab.url if available, otherwise fall back to changeInfo.url
        const urlToCheck = tab.url || changeInfo.url;
        if (urlToCheck) {
            cleanUrl(tabId, urlToCheck);
        }
    }
});

function cleanUrl(tabId, url) {
    try {
        const urlObj = new URL(url);

        // Listen only for LinkedIn job view URLs
        if (urlObj.hostname.includes('linkedin.com') && urlObj.pathname.includes('/jobs/view/')) {

            // Regex to capture the job ID.
            // Matches /jobs/view/{digits}
            const match = urlObj.pathname.match(/\/jobs\/view\/(\d+)/);

            if (match) {
                const jobId = match[1];
                // Construct the clean URL: protocol + hostname + /jobs/view/ + jobId + /
                const cleanUrlStr = `${urlObj.origin}/jobs/view/${jobId}/`;

                // Compare current URL with the target clean URL.
                // We shouldn't redirect if it's already clean to avoid loops.
                if (url !== cleanUrlStr) {
                    console.log(`Redirecting ${url} to ${cleanUrlStr}`);
                    chrome.tabs.update(tabId, { url: cleanUrlStr });
                }
            }
        }
    } catch (e) {
        console.error('Error cleaning LinkedIn URL:', e);
    }
}
