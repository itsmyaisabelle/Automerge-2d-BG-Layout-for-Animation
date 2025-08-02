function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var unlockedCount = 0;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];

        if (layer.typename !== "LayerSet") continue;

        if (layer.allLocked) {
            try {
                layer.allLocked = false;
                unlockedCount++;
            } catch (e) {

            }
        }
    }


}

main();
