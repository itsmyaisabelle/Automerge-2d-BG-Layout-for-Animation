#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;

    for (var i = 0; i < rootLayers.length; i++) {
        var group = rootLayers[i];

        // Look for a root-level folder named "00_MergeCheck"
        if (group.typename === "LayerSet" && group.name === "00_MergeCheck") {
            for (var j = 0; j < group.layers.length; j++) {
                var layer = group.layers[j];

                // Look for a layer inside the group also named "00_MergeCheck"
                if (layer.name === "00_MergeCheck") {
                    layer.visible = true; // Turn the layer ON
                    group.visible = false; // Turn the group OFF
                    return; // Exit after doing this once
                }
            }
        }
    }
}

// Alert message for merge completion
alert('Merge Complete! Please check your "00_MergeCheck" folder at the top of the Layer Panel for any inconsistencies.');

main();
