#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];

        if (layer.typename === "LayerSet") {
            var name = layer.name;
            var firstTwo = name.substring(0, 2);

            // Only skip if both characters are digits
            if (!/^\d{2}$/.test(firstTwo)) {
                layer.name = "66_" + name;
            }
        }
    }


}

main();
