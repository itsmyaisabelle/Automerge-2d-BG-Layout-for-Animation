#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var updated = 0;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];

        // Only process folders (LayerSets) at the root
        if (layer.typename === "LayerSet") {
            var nameLC = layer.name.toLowerCase();

            // Check if folder name starts with "99_"
            if (nameLC.indexOf("99_") === 0) {
                if ('opacity' in layer && layer.opacity !== 100) {
                    layer.opacity = 100;
                    updated++;
                }
            }
        }
    }


}

main();
