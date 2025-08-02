#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;

    // Crop to full canvas bounds
    doc.crop([
        0,                          // left
        0,                          // top
        doc.width,                 // right
        doc.height                 // bottom
    ]);
}

main();
