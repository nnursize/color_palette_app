const imageUpload = document.getElementById('imageUpload');
const sourceImage = document.getElementById('sourceImage');
const paletteContainer = document.getElementById('palette');

// New: Grab the Merch elements
const merchPreview = document.getElementById('merch-preview');
const shirtBody = document.getElementById('shirt-body');
const shirtAccent = document.getElementById('shirt-accent');
const shirtGraphic = document.getElementById('shirt-graphic');

const colorThief = new ColorThief();

imageUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        sourceImage.src = URL.createObjectURL(file);
        sourceImage.style.display = 'block';

        sourceImage.onload = function() {
            paletteContainer.innerHTML = '';

            // Extract the top 5 dominant colors
            const colors = colorThief.getPalette(sourceImage, 5);

            colors.forEach(color => {
                const [r, g, b] = color;
                const colorBlock = document.createElement('div');
                colorBlock.className = 'color-block';
                colorBlock.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                paletteContainer.appendChild(colorBlock);
            });

            // New: Apply colors to the SVG
            // colors[0] is the most dominant color, colors[1] is the next, etc.
            shirtBody.setAttribute('fill', `rgb(${colors[0][0]}, ${colors[0][1]}, ${colors[0][2]})`);
            shirtAccent.setAttribute('fill', `rgb(${colors[1][0]}, ${colors[1][1]}, ${colors[1][2]})`);
            shirtGraphic.setAttribute('fill', `rgb(${colors[2][0]}, ${colors[2][1]}, ${colors[2][2]})`);

            // Show the merch preview
            merchPreview.style.display = 'block';
        };
    }
});