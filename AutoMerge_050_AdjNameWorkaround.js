#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var found = false;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];
        if (layer.typename === "LayerSet") {
            var name = layer.name.toLowerCase();
            if (name.indexOf("99_adj") === 0) {
                found = true;
                if (layer.name !== "99_Adjustments") {
                    layer.name = "99_Adjustments";
                }
                break; // only affect the first one found
            }
        }
    }

    if (!found) {
        // Create new folder at the bottom with an empty layer named "Workaround"
        var newGroup = doc.layerSets.add();
        newGroup.name = "99_Adjustments";

        var newLayer = newGroup.artLayers.add();
        newLayer.name = "Workaround";
        newLayer.kind = LayerKind.NORMAL;

        // Move the new group to the bottom of the layer stack
        newGroup.move(doc, ElementPlacement.PLACEATEND);
    }
}

main();
