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

            // New: Trigger the generative art (Phase 3 MVP)
            generateAbstractArt(colors);
        };
    }
});

function generateAbstractArt(colors) {
    const canvas = document.getElementById('generative-canvas');
    const ctx = canvas.getContext('2d');
    const artPreview = document.getElementById('art-preview');

    // 1. Background (using the most dominant color)
    ctx.fillStyle = `rgb(${colors[0][0]}, ${colors[0][1]}, ${colors[0][2]})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. The "Sun" or focal point (using the second color)
    ctx.beginPath();
    ctx.arc(200, 150, 90, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${colors[1][0]}, ${colors[1][1]}, ${colors[1][2]})`;
    ctx.fill();

    // 3. Back Mountain (using the third color)
    ctx.beginPath();
    ctx.moveTo(-50, 400); // Start bottom left
    ctx.lineTo(150, 180); // Peak
    ctx.lineTo(350, 400); // End bottom right
    ctx.fillStyle = `rgb(${colors[2][0]}, ${colors[2][1]}, ${colors[2][2]})`;
    ctx.fill();

    // 4. Front Mountain (using the fourth color)
    ctx.beginPath();
    ctx.moveTo(100, 400); 
    ctx.lineTo(280, 220); 
    ctx.lineTo(450, 400); 
    ctx.fillStyle = `rgb(${colors[3][0]}, ${colors[3][1]}, ${colors[3][2]})`;
    ctx.fill();

    // 5. Foreground Base (using the fifth color)
    ctx.fillStyle = `rgb(${colors[4][0]}, ${colors[4][1]}, ${colors[4][2]})`;
    ctx.fillRect(0, 350, canvas.width, 50);

    // Show the canvas section
    artPreview.style.display = 'block';
}