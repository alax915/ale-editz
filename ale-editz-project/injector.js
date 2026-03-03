// 1. Function to build the HTML for the folders
function renderUI(folders) {
    const app = document.getElementById('app');

    // Create the Hero container
    let folderHTML = '';
    folders.forEach((folder, index) => {
        folderHTML += `
            <div class="folder-card" onclick="window.open('${folder.link}', '_blank')">
                <div class="card-thumbnail">
                    <img src="${folder.thumbnail}" alt="${folder.name}">
                    <div class="play-overlay"><i class="fas fa-play-circle"></i></div>
                    <span class="folder-tag"><i class="fas fa-folder"></i> folder</span>
                </div>
                <div class="card-details">
                    <div class="channel-icon"><i class="${folder.icon}"></i></div>
                    <div class="card-text">
                        <h3>${folder.name}</h3>
                        <div class="card-meta">
                            <span class="folder-path"><i class="fas fa-folder-open"></i> ${folder.category}</span>
                            <span class="link-badge"><i class="fas fa-link"></i> click to open</span>
                        </div>
                    </div>
                </div>
            </div>`;
    });

    app.innerHTML = `
        <div class="hero">
            <div class="hero-header">
                <h1>Ale.Editz</h1>
                <div class="folder-stats">
                    <i class="fas fa-folder-tree"></i> <span>${folders.length}</span> folders
                </div>
            </div>
            <div class="folders-grid">${folderHTML}</div>
        </div>`;
}

// 2. The API "Handshake"
async function checkAccess() {
    try {
        const response = await fetch('/.netlify/functions/verify');
        if (!response.ok) throw new Error('Unauthorized');

        const result = await response.json();
        renderUI(result.data); // Success! Inject the UI
    } catch (error) {
        console.error("Access Denied");
        window.location.reload(); // Fail! Restart the loop
    }
}

// 3. The Heartbeat (Run every 120,000ms / 2 minutes)
setInterval(checkAccess, 120000);

// Start the process when the page loads
window.onload = checkAccess;