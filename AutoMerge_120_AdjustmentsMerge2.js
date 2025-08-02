#target photoshop

// === Check if a layer is red-tagged ===
function isRedLabeled(layer) {
    try {
        var ref = new ActionReference();
        ref.putIdentifier(charIDToTypeID("Lyr "), layer.id);
        var desc = executeActionGet(ref);
        if (!desc.hasKey(stringIDToTypeID("color"))) return false;
        var color = desc.getEnumerationValue(stringIDToTypeID("color"));
        return typeIDToStringID(color) === "red";
    } catch (e) {
        return false;
    }
}

// === Recursively collect all red-tagged ArtLayers ===
function findRedArtLayers(layerSet, result) {
    for (var i = 0; i < layerSet.layers.length; i++) {
        var layer = layerSet.layers[i];
        if (layer.typename === "ArtLayer") {
            if (isRedLabeled(layer)) {
                result.push(layer);
            }
        } else if (layer.typename === "LayerSet") {
            findRedArtLayers(layer, result);
        }
    }
}

// === Merge clipping layers into a base layer (must be red-tagged) ===
function mergeClippingLayers(baseLayer) {
    var doc = app.activeDocument;
    var index = getLayerIndex(baseLayer);

    // Walk upward from baseLayer and merge all clipped layers
    var i = index + 1;
    while (true) {
        try {
            var ref = new ActionReference();
            ref.putIndex(charIDToTypeID("Lyr "), i);
            var desc = executeActionGet(ref);
            if (!desc.hasKey(stringIDToTypeID("group"))) break; // Not a clipping layer

            var isClipping = desc.getBoolean(stringIDToTypeID("group"));
            if (!isClipping) break;

            // Select and merge the clipping layer with the base
            selectLayerByIndex(i);
            executeAction(charIDToTypeID("Mrg2"), undefined, DialogModes.NO);
            // After merge, merged result takes baseLayer's original index

        } catch (e) {
            break;
        }
    }
}

// === Get Photoshop layer index (1-based) ===
function getLayerIndex(layer) {
    var ref = new ActionReference();
    ref.putName(charIDToTypeID("Lyr "), layer.name);
    var desc = executeActionGet(ref);
    return desc.getInteger(charIDToTypeID("ItmI"));
}

// === Select layer by index ===
function selectLayerByIndex(index) {
    var desc = new ActionDescriptor();
    var ref = new ActionReference();
    ref.putIndex(charIDToTypeID("Lyr "), index);
    desc.putReference(charIDToTypeID("null"), ref);
    desc.putBoolean(charIDToTypeID("MkVs"), false);
    executeAction(charIDToTypeID("slct"), desc, DialogModes.NO);
}

// === Main ===
function main() {
    if (!documents.length) {

        return;
    }

    var redLayers = [];
    findRedArtLayers(app.activeDocument, redLayers);

    if (redLayers.length === 0) {

        return;
    }

    for (var i = 0; i < redLayers.length; i++) {
        mergeClippingLayers(redLayers[i]);
    }

}

main();
