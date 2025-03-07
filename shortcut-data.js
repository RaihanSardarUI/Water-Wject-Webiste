/**
 * Water Eject - Shortcut Data Loader
 * This script fetches the latest shortcut data from the JSON file
 * and updates the website content accordingly.
 */

// Fetch shortcut data from GitHub and update website content
document.addEventListener('DOMContentLoaded', function() {
    fetchShortcutData();
});

/**
 * Fetches the shortcut data from the GitHub repository
 */
function fetchShortcutData() {
    const dataUrl = 'https://raw.githubusercontent.com/RaihanSardarUI/Water-Eject/refs/heads/main/shortcut-data.json';
    
    fetch(dataUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            updateWebsiteContent(data);
        })
        .catch(error => {
            console.error('Error fetching shortcut data:', error);
        });
}

/**
 * Updates the website content with the fetched data
 * @param {Object} data - The shortcut data
 */
function updateWebsiteContent(data) {
    // Check if we have the data
    if (!data) return;
    
    // Extract data sections
    const shortcutData = data.ios_shortcut;
    const androidData = data.android_web_player;
    const websiteData = data.website_info;
    
    // Update iOS shortcut information
    if (shortcutData) {
        updateIosShortcutInfo(shortcutData);
    }
    
    // Update Android web player information
    if (androidData) {
        updateAndroidPlayerInfo(androidData);
    }
    
    // Update website information
    if (websiteData) {
        updateWebsiteInfo(websiteData);
    }
}

/**
 * Updates the iOS shortcut information on the page
 * @param {Object} shortcutData - The iOS shortcut data
 */
function updateIosShortcutInfo(shortcutData) {
    // Update version
    const versionElement = document.getElementById('shortcut-version');
    if (versionElement) {
        versionElement.textContent = `v${shortcutData.version}`;
    }
    
    // Update compatibility
    const compatibilityElement = document.getElementById('shortcut-compatibility');
    if (compatibilityElement) {
        compatibilityElement.textContent = `iOS ${shortcutData.min_ios_version}+`;
    }
    
    // Update description
    const descriptionElement = document.getElementById('shortcut-description');
    if (descriptionElement) {
        descriptionElement.textContent = shortcutData.description;
    }
    
    // Update last updated date
    const lastUpdatedElement = document.getElementById('shortcut-last-updated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = formatDate(shortcutData.last_updated);
    }
    
    // Update download buttons
    const downloadButtons = document.querySelectorAll('.shortcut-download-button');
    if (downloadButtons.length > 0) {
        downloadButtons.forEach(button => {
            button.href = shortcutData.download_url;
        });
    }
    
    // Update changelog if it exists on the page
    updateChangelog(shortcutData.changelog);
}

/**
 * Updates the Android web player information on the page
 * @param {Object} androidData - The Android web player data
 */
function updateAndroidPlayerInfo(androidData) {
    // Update version
    const versionElement = document.getElementById('android-version');
    if (versionElement) {
        versionElement.textContent = androidData.version;
    }
    
    // Update last updated date
    const lastUpdatedElement = document.getElementById('android-last-updated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = formatDate(androidData.last_updated);
    }
    
    // Update frequency
    const frequencyElement = document.getElementById('android-frequency');
    if (frequencyElement) {
        frequencyElement.textContent = androidData.frequency.replace('Hz', '');
    }
    
    // Update description
    const descriptionElement = document.getElementById('android-player-description');
    if (descriptionElement) {
        descriptionElement.textContent = androidData.description;
    }
}

/**
 * Updates the website information on the page
 * @param {Object} websiteData - The website data
 */
function updateWebsiteInfo(websiteData) {
    // Update website version in footer or other locations if needed
    // This is a placeholder for future implementation
}

/**
 * Updates the changelog section if it exists on the page
 * @param {Array} changelog - The changelog data
 */
function updateChangelog(changelog) {
    const changelogContainer = document.getElementById('shortcut-changelog');
    if (!changelogContainer || !changelog || !changelog.length) return;
    
    // Clear existing content
    changelogContainer.innerHTML = '';
    
    // Create and append changelog entries
    changelog.forEach(entry => {
        const entryElement = document.createElement('div');
        entryElement.className = 'changelog-entry';
        
        // Create header with version and date
        const headerElement = document.createElement('div');
        headerElement.className = 'changelog-header';
        headerElement.innerHTML = `
            <span class="changelog-version">Version ${entry.version}</span>
            <span class="changelog-date">${formatDate(entry.date)}</span>
        `;
        
        // Create changes list
        const changesList = document.createElement('ul');
        changesList.className = 'changelog-changes';
        
        entry.changes.forEach(change => {
            const changeItem = document.createElement('li');
            changeItem.textContent = change;
            changesList.appendChild(changeItem);
        });
        
        // Append all elements
        entryElement.appendChild(headerElement);
        entryElement.appendChild(changesList);
        changelogContainer.appendChild(entryElement);
    });
}

/**
 * Formats a date string from YYYY-MM-DD to a more readable format
 * @param {string} dateString - The date string in YYYY-MM-DD format
 * @returns {string} The formatted date string
 */
function formatDate(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
} 