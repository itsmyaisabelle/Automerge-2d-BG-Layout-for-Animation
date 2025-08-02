#target photoshop

// Check if layer is labeled red using Action Manager
function isRedLabeled(layer) {
    var ref = new ActionReference();
    ref.putIdentifier(charIDToTypeID("Lyr "), layer.id);
    var desc = executeActionGet(ref);
    if (!desc.hasKey(stringIDToTypeID("color"))) return false;
    var color = desc.getEnumerationValue(stringIDToTypeID("color"));
    return typeIDToStringID(color) === "red";
}

// Merge group contents and create new folder above merged layer
function mergeAndRefolder(group) {
    var doc = app.activeDocument;

    // Activate and merge group
    doc.activeLayer = group;
    executeAction(charIDToTypeID("Mrg2"), undefined, DialogModes.NO);

    var mergedLayer = doc.activeLayer;

    // Create new group above merged layer without moving to top
    var newGroup = doc.layerSets.add();
    newGroup.move(mergedLayer, ElementPlacement.PLACEBEFORE);
    newGroup.name = mergedLayer.name;

    // Move merged layer into new group
    mergedLayer.move(newGroup, ElementPlacement.INSIDE);

    return mergedLayer; // Return merged layer to use later
}

// Add clipping layer above target layer
function addClippingLayerAbove(targetLayer, clippingLayerName) {
    var doc = app.activeDocument;

    // Create new blank layer above target layer
    var clippingLayer = doc.artLayers.add();
    clippingLayer.name = clippingLayerName;
    clippingLayer.move(targetLayer, ElementPlacement.PLACEBEFORE);

    // Set as clipping mask
    doc.activeLayer = clippingLayer;
    clippingLayer.grouped = true;
}

// Main processing
function main() {
    if (!documents.length) {

        return;
    }

    var doc = app.activeDocument;

    // Collect root-level groups labeled red (bottom-up order)
    var redGroups = [];
    for (var i = doc.layerSets.length - 1; i >= 0; i--) {
        var group = doc.layerSets[i];
        if (isRedLabeled(group)) {
            redGroups.push(group);
        }
    }

    if (!redGroups.length) {

        return;
    }

    // Process each red-labeled group
    for (var j = 0; j < redGroups.length; j++) {
        var mergedLayer = mergeAndRefolder(redGroups[j]);
        addClippingLayerAbove(mergedLayer, "Clipping Layer");
    }

    
}

main();



