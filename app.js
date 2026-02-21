const imageUpload = document.getElementById('imageUpload');
const sourceImage = document.getElementById('sourceImage');
const paletteContainer = document.getElementById('palette');

// Initialize Color Thief
const colorThief = new ColorThief();

imageUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        // Load the uploaded file into the image tag
        sourceImage.src = URL.createObjectURL(file);
        sourceImage.style.display = 'block';

        // Wait for the image to fully load before extracting colors
        sourceImage.onload = function() {
            // Clear any previous colors
            paletteContainer.innerHTML = '';

            // Extract the top 5 dominant colors
            const colors = colorThief.getPalette(sourceImage, 5);

            // Create a visual block for each color
            colors.forEach(color => {
                const [r, g, b] = color;
                const colorBlock = document.createElement('div');
                colorBlock.className = 'color-block';
                colorBlock.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                paletteContainer.appendChild(colorBlock);
            });
        };
    }
});