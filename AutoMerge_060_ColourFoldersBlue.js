function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var adjustmentsIndex = -1;
    var matchedCount = 0;

    // Step 1: Find the index of '99_Adjustments'
    for (var i = 0; i < rootLayers.length; i++) {
        if (rootLayers[i].typename === "LayerSet" && rootLayers[i].name === "99_Adjustments") {
            adjustmentsIndex = i;
            break;
        }
    }

    if (adjustmentsIndex === -1) {

        return;
    }

    // Step 2: Loop from bottom (layer panel top) up to adjustmentsIndex
    for (var i = 0; i < adjustmentsIndex; i++) {
        var layer = rootLayers[i];
        if (layer.typename !== "LayerSet") continue;

        var match = layer.name.match(/^(\d{2})/);
        if (match) {
            var num = parseInt(match[1], 10);
            if (num >= 1 && num <= 98) {
                try {
                    selectLayerById(layer.id);
                    applyLabelColor("Bl  "); // Blue
                    matchedCount++;
                } catch (e) {

                }
            }
        }
    }


}

// Helper: Selects a layer by ID (quietly)
function selectLayerById(id) {
    var ref = new ActionReference();
    ref.putIdentifier(charIDToTypeID("Lyr "), id);
    var desc = new ActionDescriptor();
    desc.putReference(charIDToTypeID("null"), ref);
    desc.putBoolean(charIDToTypeID("MkVs"), false);
    executeAction(charIDToTypeID("slct"), desc, DialogModes.NO);
}

// Helper: Applies a color label to currently selected layer
function applyLabelColor(colorCode) {
    var desc = new ActionDescriptor();
    var ref = new ActionReference();
    ref.putEnumerated(charIDToTypeID("Lyr "), charIDToTypeID("Ordn"), charIDToTypeID("Trgt"));
    desc.putReference(charIDToTypeID("null"), ref);

    var layerDesc = new ActionDescriptor();
    layerDesc.putEnumerated(charIDToTypeID("Clr "), charIDToTypeID("Clr "), charIDToTypeID(colorCode));
    desc.putObject(charIDToTypeID("T   "), charIDToTypeID("Lyr "), layerDesc);

    executeAction(charIDToTypeID("setd"), desc, DialogModes.NO);
}

main();
