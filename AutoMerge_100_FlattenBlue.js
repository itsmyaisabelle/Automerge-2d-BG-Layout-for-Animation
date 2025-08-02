#target photoshop

// Check if layer is labeled blue using Action Manager
function isBlueLabeled(layer) {
    var ref = new ActionReference();
    ref.putIdentifier(charIDToTypeID("Lyr "), layer.id);
    var desc = executeActionGet(ref);
    if (!desc.hasKey(stringIDToTypeID("color"))) return false;
    var color = desc.getEnumerationValue(stringIDToTypeID("color"));
    return typeIDToStringID(color) === "blue";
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

// Main processing
function main() {
    if (!documents.length) {

        return;
    }

    var doc = app.activeDocument;

    // Collect root-level groups labeled blue (bottom-up order)
    var blueGroups = [];
    for (var i = doc.layerSets.length - 1; i >= 0; i--) {
        var group = doc.layerSets[i];
        if (isBlueLabeled(group)) {
            blueGroups.push(group);
        }
    }

    if (!blueGroups.length) {

        return;
    }

    // Process each blue-labeled group
    for (var j = 0; j < blueGroups.length; j++) {
        var mergedLayer = mergeAndRefolder(blueGroups[j]);

    }

    
}

main();



