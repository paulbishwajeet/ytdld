
document.addEventListener('DOMContentLoaded', () => {
    const downloadButton = document.getElementById('download');

    downloadButton.addEventListener('click', () => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const url = tabs[0].url;

            if (url.includes('youtube.com/watch')) {
                downloadButton.textContent = 'Downloading...';
                downloadButton.disabled = true;

                fetch('http://localhost:3000/download', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ url }),
                })
                .then(response => response.text())
                .then(data => {
                    downloadButton.textContent = data;
                    setTimeout(() => {
                        window.close();
                    }, 2000);
                })
                .catch(error => {
                    console.error('Error:', error);
                    downloadButton.textContent = 'Error';
                });
            } else {
                downloadButton.textContent = 'Not a YouTube video';
            }
        });
    });
});
