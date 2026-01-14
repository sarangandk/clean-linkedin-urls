# Clean LinkedIn URLs

**Clean LinkedIn URLs** is a lightweight browser extension for Chrome and Edge that automatically removes tracking parameters and unnecessary query strings from LinkedIn job URLs.

## Features

-   **Automatic Cleaning:** Detects LinkedIn job links (e.g., `.../jobs/view/12345/?trackingId=...`) and instantly redirects to the clean version (`.../jobs/view/12345/`).
-   **Prevents Duplicate Bookmarks:** Ensures that when you bookmark a job, you are saving the canonical URL, preventing duplicates caused by changing tracking IDs.
-   **Privacy Focused:** Removes tracking identifiers from the URL before you share or save it.
-   **Lightweight:** Runs only on LinkedIn URLs and uses minimal resources.

## Installation

### From the Web Store (Pending Approval)
*Links will be provided once published.*

### Manual Installation (Developer Mode)

1.  Download or clone this repository.
2.  Open your browser's extensions page:
    *   **Chrome:** `chrome://extensions`
    *   **Edge:** `edge://extensions`
3.  Enable **Developer mode** (toggle usually found in the top-right corner).
4.  Click **Load unpacked**.
5.  Select the folder containing the extension files.

## Usage

1.  Browse LinkedIn jobs as usual.
2.  Click on any job listing.
3.  The extension will automatically clean the URL in the address bar.
4.  You can now copy the link or bookmark the page knowing it is the clean, permanent link.

## Privacy Policy

This extension respects your privacy. It does not collect, store, or transmit any user data. It only modifies the URL in your local browser tab to remove tracking parameters.
