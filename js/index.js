const CHANNEL_ID = 'UCXXXXXXXXXXXXXXX'; 

const youtubeFeedUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${youtubeFeedUrl}`;

fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
        if (data.items && data.items.length > 0) {
            const latestVideo = data.items[0];
            
            const videoId = latestVideo.link.split('v=')[1];
            const highResThumbnail = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

            document.getElementById('latest-video-title').textContent = latestVideo.title;
            document.getElementById('latest-video-thumb').src = highResThumbnail;
            document.getElementById('latest-video-link').href = latestVideo.link;
        }
    })
    .catch(error => {
        console.error('Error al cargar el video de YouTube:', error);
        document.getElementById('latest-video-title').textContent = 'Entrega del premio del concurso del Calendario JICA 2026 #jica #vlog';
    });