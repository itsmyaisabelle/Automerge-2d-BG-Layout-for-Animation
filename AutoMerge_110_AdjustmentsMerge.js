#target photoshop

// === Find a layer/group by name recursively ===
function findLayerByName(layerSet, name) {
    for (var i = 0; i < layerSet.layers.length; i++) {
        var layer = layerSet.layers[i];
        if (layer.name === name) return layer;
        if (layer.typename === "LayerSet") {
            var found = findLayerByName(layer, name);
            if (found) return found;
        }
    }
    return null;
}

// === Find all "Clipping Layer" layers in the document ===
function findAllClippingLayers(layerSet, result) {
    for (var i = 0; i < layerSet.layers.length; i++) {
        var layer = layerSet.layers[i];
        if (layer.name === "Clipping Layer" && layer.typename === "ArtLayer") {
            result.push(layer);
        }
        if (layer.typename === "LayerSet") {
            findAllClippingLayers(layer, result);
        }
    }
}

// === Duplicate only ArtLayers from group beneath a target layer ===
function duplicateArtLayersBelowTarget(group, targetLayer) {
    for (var i = group.layers.length - 1; i >= 0; i--) {
        var srcLayer = group.layers[i];
        if (srcLayer.typename === "ArtLayer") {
            var dup = srcLayer.duplicate();
            dup.move(targetLayer, ElementPlacement.PLACEAFTER);
        }
    }
}

// === Main ===
function main() {
    if (!documents.length) {

        return;
    }

    var doc = app.activeDocument;

    // Step 1: Find the "99_Adjustments" group
    var adjustmentsGroup = findLayerByName(doc, "99_Adjustments");
    if (!adjustmentsGroup || adjustmentsGroup.typename !== "LayerSet") {

        return;
    }

    // Step 2: Find all layers named "Clipping Layer"
    var clippingLayers = [];
    findAllClippingLayers(doc, clippingLayers);

    if (clippingLayers.length === 0) {

        return;
    }

    // Step 3: Duplicate contents under each Clipping Layer
    for (var i = 0; i < clippingLayers.length; i++) {
        duplicateArtLayersBelowTarget(adjustmentsGroup, clippingLayers[i]);
    }

    // Step 4: Delete the original adjustments folder
    adjustmentsGroup.remove();


}

main();
