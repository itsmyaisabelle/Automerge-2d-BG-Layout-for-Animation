#target photoshop

function main() {
    var doc = app.activeDocument;
    processLayers(doc.layers);
}

function processLayers(layers) {
    for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];

        // Check if name contains "Thirds"
        if (layer.name.toLowerCase().indexOf("thirds") !== -1) {
            if (layer.visible) {
                layer.visible = false;
            }
        }

        // If it's a group, recurse into it
        if (layer.typename === "LayerSet") {
            processLayers(layer.layers);
        }
    }
}

main();
