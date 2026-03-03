exports.handler = async(event, context) => {
    // 1. Get the user's IP address
    const userIP = event.headers['x-forwarded-for'] || event.connection.remoteAddress;

    // 2. Your folder data (Moved from the HTML to the API for safety)
    const foldersData = [{
            name: "fishFarm07",
            link: "https://fishfarm07-nejim.netlify.app/login/login.html",
            thumbnail: "https://i.ibb.co/nN6Bbf0n/fishfarm.jpg",
            icon: "fa-brands fa-internet-explorer",
            category: "Web Platform"
        },
        // ... (I will help you add the rest of your 15 folders here later)
    ];

    // 3. The Logic: For now, we allow everyone, but we send the HTML structure
    return {
        statusCode: 200,
        body: JSON.stringify({
            ip: userIP,
            data: foldersData
        })
    };
};