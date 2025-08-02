function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var adjustmentsFound = false;
    var matchedCount = 0;

    // Photoshop DOM is bottom-to-top in stacking order
    for (var i = rootLayers.length - 1; i >= 0; i--) {
        var layer = rootLayers[i];

        if (layer.typename !== "LayerSet") continue;

        if (layer.name === "99_Adjustments") {
            adjustmentsFound = true;
            break; // stop scanning once we hit '99_Adjustments'
        }

        if (!adjustmentsFound) {
            var match = layer.name.match(/^(\d{2})/);
            if (match) {
                var num = parseInt(match[1], 10);
                if (num >= 1 && num <= 98) {
                    try {
                        selectLayerById(layer.id); // force target
                        applyLabelColor("Rd  ");
                        matchedCount++;
                    } catch (e) {

                    }
                }
            }
        }
    }

    if (!adjustmentsFound) {

    } else {
        
    }
}

// Selects a layer by ID without affecting visible selection
function selectLayerById(id) {
    var ref = new ActionReference();
    ref.putIdentifier(charIDToTypeID("Lyr "), id);
    var desc = new ActionDescriptor();
    desc.putReference(charIDToTypeID("null"), ref);
    desc.putBoolean(charIDToTypeID("MkVs"), false); // make visible: false (non-disruptive)
    executeAction(charIDToTypeID("slct"), desc, DialogModes.NO);
}

// Applies a color label to the currently selected layer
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
