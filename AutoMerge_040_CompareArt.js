#target photoshop

function main() {
    var originalDoc = app.activeDocument;

    // Step 1: Duplicate the document temporarily (unsaved)
    var tempDoc = originalDoc.duplicate();

    // Step 2: Flatten visible layers in the duplicate
    tempDoc.flatten();

    // Step 3: Copy flattened image back to the original doc
    tempDoc.selection.selectAll();
    tempDoc.selection.copy();
    tempDoc.close(SaveOptions.DONOTSAVECHANGES);

    // Step 4: Paste the flattened image in the original doc
    app.activeDocument = originalDoc;
    originalDoc.paste();
    var pastedLayer = originalDoc.activeLayer;
    pastedLayer.name = "00_MergeCheck";

    // Step 5: Create folder and move it to the top
    var mergeFolder = originalDoc.layerSets.add();
    mergeFolder.name = "00_MergeCheck";
    mergeFolder.move(originalDoc.layers[0], ElementPlacement.PLACEBEFORE);

    // Step 6: Move the pasted layer into the new folder
    pastedLayer.move(mergeFolder, ElementPlacement.INSIDE);

    // Step 7: Hide the new folder
    mergeFolder.visible = false;
}

main();
