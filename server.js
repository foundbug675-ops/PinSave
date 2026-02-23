document.addEventListener('DOMContentLoaded', function() {
    const urlInput = document.getElementById('urlInput');
    const downloadBtn = document.getElementById('downloadBtn');
    const progress = document.getElementById('progress');
    const result = document.getElementById('result');
    const progressBar = document.querySelector('.progress-bar');
    const progressText = progress.querySelector('p');

    downloadBtn.addEventListener('click', async function() {
        const url = urlInput.value.trim();
        
        if (!url) {
            alert('Please enter a Pinterest URL');
            return;
        }

        // Show progress
        progress.classList.remove('hidden');
        result.classList.add('hidden');
        updateProgress(0);

        try {
            // Send request to our backend
            const response = await fetch('/api/download', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ url: url })
            });

            updateProgress(50);

            if (!response.ok) {
                throw new Error('Failed to process URL');
            }

            const data = await response.json();
            updateProgress(100);

            // Display result
            displayResult(data);
            
        } catch (error) {
            alert('Error: ' + error.message);
            progress.classList.add('hidden');
        }
    });

    function updateProgress(percent) {
        progressBar.style.width = percent + '%';
        progressText.textContent = `Processing... ${percent}%`;
    }

    function displayResult(data) {
        result.innerHTML = '';
        
        if (data.type === 'video') {
            result.innerHTML = `
                <h3>Your Video is Ready!</h3>
                <video controls>
                    <source src="${data.url}" type="video/mp4">
                </video>
                <div>
                    <a href="${data.url}" download class="download-link">⬇️ Download Video (${data.quality})</a>
                </div>
            `;
        } else if (data.type === 'image') {
            result.innerHTML = `
                <h3>Your Image is Ready!</h3>
                <img src="${data.url}" alt="Downloaded from Pinterest">
                <div>
                    <a href="${data.url}" download class="download-link">⬇️ Download Image</a>
                </div>
            `;
        } else if (data.type === 'gif') {
            result.innerHTML = `
                <h3>Your GIF is Ready!</h3>
                <img src="${data.url}" alt="Downloaded GIF">
                <div>
                    <a href="${data.url}" download class="download-link">⬇️ Download GIF</a>
                </div>
            `;
        }

        result.classList.remove('hidden');
        progress.classList.add('hidden');
    }
});