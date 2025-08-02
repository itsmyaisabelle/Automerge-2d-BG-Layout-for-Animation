function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;
    var rootLayers = doc.layers;
    var toggled00 = 0;
    var toggled01to99 = 0;

    for (var i = 0; i < rootLayers.length; i++) {
        var layer = rootLayers[i];

        if (layer.typename !== "LayerSet") continue;

        var name = layer.name;

        // Turn OFF "00_" folders if visible
        if (name.substring(0, 3) === "00_" && layer.visible) {
            layer.visible = false;
            toggled00++;
        }
        // Turn ON folders starting with 01–99 if not visible
        else {
            var match = name.match(/^(\d{2})/);
            if (match) {
                var number = parseInt(match[1], 10);
                if (number >= 1 && number <= 99 && !layer.visible) {
                    layer.visible = true;
                    toggled01to99++;
                }
            }
        }
    }


}

main();
