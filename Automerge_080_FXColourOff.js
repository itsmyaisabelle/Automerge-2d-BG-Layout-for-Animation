function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var clearedCount = 0;

    // Case-insensitive match for *contains* "_fx" or "fx_"
    var fxRegex = /(_fx|fx_)/i;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];

        if (layer.typename !== "LayerSet") continue;

        if (fxRegex.test(layer.name)) {
            try {
                selectLayerById(layer.id);
                applyLabelColor("None"); // Remove color label
                clearedCount++;
            } catch (e) {

            }
        }
    }
}

// Select layer by ID (non-visible-safe)
function selectLayerById(id) {
    var ref = new ActionReference();
    ref.putIdentifier(charIDToTypeID("Lyr "), id);
    var desc = new ActionDescriptor();
    desc.putReference(charIDToTypeID("null"), ref);
    desc.putBoolean(charIDToTypeID("MkVs"), false);
    executeAction(charIDToTypeID("slct"), desc, DialogModes.NO);
}

// Apply a color label to the selected layer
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
