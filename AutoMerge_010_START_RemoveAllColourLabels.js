function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var clearedCount = 0;

    // Start at root
    clearedCount = clearLabelsInContainer(doc, clearedCount);


}

// Recursively remove labels from any group/layer
function clearLabelsInContainer(container, count) {
    for (var i = 0; i < container.layers.length; i++) {
        var layer = container.layers[i];

        try {
            if (layer.typename === "LayerSet") {
                selectLayerById(layer.id);
                applyLabelColor("None");
                count++;
                count = clearLabelsInContainer(layer, count); // Recurse
            } else if (layer.typename === "ArtLayer") {
                selectLayerById(layer.id);
                applyLabelColor("None");
                count++;
            }
        } catch (e) {
            // Skip problematic layers (e.g., locked background)
        }
    }
    return count;
}

// Select layer by ID (quietly)
function selectLayerById(id) {
    var ref = new ActionReference();
    ref.putIdentifier(charIDToTypeID("Lyr "), id);
    var desc = new ActionDescriptor();
    desc.putReference(charIDToTypeID("null"), ref);
    desc.putBoolean(charIDToTypeID("MkVs"), false); // don’t change visibility
    executeAction(charIDToTypeID("slct"), desc, DialogModes.NO);
}

// Apply color label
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
