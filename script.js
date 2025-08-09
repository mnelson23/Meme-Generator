document.addEventListener('DOMContentLoaded', () => {
    const imageUrlInput = document.getElementById('image-url');
    const topTextInput = document.getElementById('top-text');
    const bottomTextInput = document.getElementById('bottom-text');
    const generateBtn = document.getElementById('generate-btn');
    const memeImage = document.getElementById('meme-image');
    const topMemeText = document.getElementById('top-meme-text');
    const bottomMemeText = document.getElementById('bottom-meme-text');

    // Load saved image URL from local storage
    const savedImageUrl = localStorage.getItem('memeImageUrl');
    if (savedImageUrl) {
        imageUrlInput.value = savedImageUrl;
        memeImage.src = savedImageUrl;
    }

    generateBtn.addEventListener('click', () => {
        const imageUrl = imageUrlInput.value;
        const topText = topTextInput.value;
        const bottomText = bottomTextInput.value;

        // Save the image URL to local storage
        localStorage.setItem('memeImageUrl', imageUrl);

        memeImage.src = imageUrl;
        topMemeText.textContent = topText;
        bottomMemeText.textContent = bottomText;
    });

    // Update text in real-time as the user types
    topTextInput.addEventListener('input', () => {
        topMemeText.textContent = topTextInput.value;
    });

    bottomTextInput.addEventListener('input', () => {
        bottomMemeText.textContent = bottomTextInput.value;
    });

    imageUrlInput.addEventListener('input', () => {
        memeImage.src = imageUrlInput.value;
        localStorage.setItem('memeImageUrl', imageUrlInput.value);
    });
});