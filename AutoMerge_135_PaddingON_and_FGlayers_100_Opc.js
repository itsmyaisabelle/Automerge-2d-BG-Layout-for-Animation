#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var modified = process99FieldFolders(doc);

    if (modified) {
    } else {

    }
}

// Recursively process folders
function process99FieldFolders(parent) {
    var found = false;

    for (var i = 0; i < parent.layers.length; i++) {
        var layer = parent.layers[i];

        if (layer.typename === "LayerSet") {
            var folderName = layer.name.toLowerCase();

            if (folderName.indexOf("99_field") === 0) {
                if (updatePaddingAndOpacity(layer)) {
                    found = true;
                }
            }

            // Always keep searching deeper
            if (process99FieldFolders(layer)) {
                found = true;
            }
        }
    }

    return found;
}

// Set opacity = 100 on all layers; turn on only "padding" layers
function updatePaddingAndOpacity(group) {
    var changed = false;

    for (var i = 0; i < group.layers.length; i++) {
        var layer = group.layers[i];

        // Set opacity to 100% if applicable
        if ('opacity' in layer && layer.opacity !== 100) {
            layer.opacity = 100;
            changed = true;
        }

        // Turn on only layers with "padding" in name
        if (layer.name.toLowerCase().indexOf("padding") !== -1) {
            if (!layer.visible) {
                layer.visible = true;
                changed = true;
            }
        }

        // Recurse into subfolders
        if (layer.typename === "LayerSet") {
            if (updatePaddingAndOpacity(layer)) {
                changed = true;
            }
        }
    }

    return changed;
}

main();
