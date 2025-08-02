#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];

        if (layer.typename !== "LayerSet") continue;

        var name = layer.name;

        // Case 1: Rename 00_Siz → 99_Siz and turn everything on
        if (name.substring(0, 6) === "00_Siz") {
            layer.name = "99_Siz" + name.substring(6); // preserve suffix
            if (!layer.visible) layer.visible = true;
            toggleAllLayersInside(layer, true); // turn ON + set opacity
        }

        // Case 2: Rename 99_Red → 00_Red and turn everything off
        else if (name.substring(0, 6) === "99_Red") {
            layer.name = "00_Red" + name.substring(6); // preserve suffix
            if (layer.visible) layer.visible = false;
            toggleAllLayersInside(layer, false); // turn OFF only
        }
    }
}

function toggleAllLayersInside(group, turnOn) {
    for (var j = 0; j < group.layers.length; j++) {
        var innerLayer = group.layers[j];

        if (innerLayer.typename === "LayerSet") {
            toggleAllLayersInside(innerLayer, turnOn);
        } else {
            innerLayer.visible = turnOn;

            // ✅ Set opacity to 100% only when turning ON
            if (turnOn && 'opacity' in innerLayer && innerLayer.opacity !== 100) {
                innerLayer.opacity = 100;
            }
        }
    }
}

main();
