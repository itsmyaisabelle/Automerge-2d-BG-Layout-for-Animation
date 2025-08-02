#target photoshop

function main() {
    if (!app.documents.length) return;

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var fxRegex = /(fx_|_fx)/i;

    // Step 1: Loop through root folders named fx_/ _fx
    for (var i = 0; i < rootLayers.length; i++) {
        var fxGroup = rootLayers[i];
        if (fxGroup.typename === "LayerSet" && fxRegex.test(fxGroup.name)) {
            processFxFolder(fxGroup);
        }
    }
}

// Process a single fx_ folder
function processFxFolder(fxGroup) {
    var allNestedFolders = [];

    // Step 2: Collect ALL nested folders inside this fx folder
    collectNestedFolders(fxGroup, allNestedFolders);

    // Step 3: Move all layers from those folders into fxGroup
    for (var i = 0; i < allNestedFolders.length; i++) {
        var folder = allNestedFolders[i];

        // Move each layer from top to bottom to preserve order
        while (folder.layers.length > 0) {
            folder.layers[0].move(fxGroup, ElementPlacement.INSIDE);
        }
    }

    // Step 4: Delete all folders inside fxGroup (clean it up)
    deleteAllFoldersInside(fxGroup);
}

// Recursively collect ALL nested folders
function collectNestedFolders(group, outputArray) {
    for (var i = 0; i < group.layers.length; i++) {
        var layer = group.layers[i];
        if (layer.typename === "LayerSet") {
            outputArray.push(layer);
            collectNestedFolders(layer, outputArray);
        }
    }
}

// Delete all folders inside a given group (non-recursive)
function deleteAllFoldersInside(group) {
    for (var i = group.layers.length - 1; i >= 0; i--) {
        var layer = group.layers[i];
        if (layer.typename === "LayerSet") {
            layer.remove();
        }
    }
}

main();
