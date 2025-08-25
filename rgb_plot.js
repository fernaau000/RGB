function handleImage() {
    const upload = document.getElementById('imageUpload').files[0];
    if (upload) {
        const reader = new FileReader();
        reader.onload = function(e) {
            plotImage(e.target.result);
        };
        reader.readAsDataURL(upload);
    } else {
        const select = document.getElementById('imageSelect');
        plotImage(select.value);
    }
}

function plotImage(src) {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = function() {
        const canvas = document.getElementById('hiddenCanvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, img.width, img.height).data;
        let xs = [], ys = [], zs = [], colors = [];
        for (let i = 0; i < imageData.length; i += 4) {
            let r = imageData[i] / 255;
            let g = imageData[i+1] / 255;
            let b = imageData[i+2] / 255;
            xs.push(r);
            ys.push(g);
            zs.push(b);
            colors.push(`rgb(${imageData[i]},${imageData[i+1]},${imageData[i+2]})`);
        }
        const trace = {
            x: xs,
            y: ys,
            z: zs,
            mode: 'markers',
            type: 'scatter3d',
            marker: {
                size: 2,
                color: colors,
            }
        };
        const layout = {
            scene: {
                xaxis: {title: 'Red', range: [0,1]},
                yaxis: {title: 'Green', range: [0,1]},
                zaxis: {title: 'Blue', range: [0,1]},
            },
            margin: {l:0, r:0, b:0, t:0}
        };
        Plotly.newPlot('plot', [trace], layout);
    };
    img.src = src;
}
