#target photoshop

function main() {
    if (!app.documents.length) {

        return;
    }

    var doc = app.activeDocument;

    // Store visibility state of all root layers
    var visibilityMap = {};
    for (var i = 0; i < doc.layers.length; i++) {
        var l = doc.layers[i];
        visibilityMap[l.id] = l.visible;
    }

    var targetGroup = null;

    // Find root-level group named "99_Adjustments"
    for (var i = 0; i < doc.layers.length; i++) {
        var layer = doc.layers[i];
        if (layer.typename === "LayerSet" && layer.name === "99_Adjustments") {
            targetGroup = layer;
            break;
        }
    }

    if (!targetGroup) {

        return;
    }

    // Process only folders directly inside 99_Adjustments
    var children = targetGroup.layers;
    for (var j = children.length - 1; j >= 0; j--) {
        var sub = children[j];

        if (sub.typename === "LayerSet") {
            applyMathMePlease(sub);
        }
    }

    // Restore all root visibility states
    for (var i = 0; i < doc.layers.length; i++) {
        var l = doc.layers[i];
        if (visibilityMap.hasOwnProperty(l.id)) {
            l.visible = visibilityMap[l.id];
        }
    }
}

// "Math Me Please" logic
function applyMathMePlease(group) {
    group.name = "Math Me Please";

    var groupOpacity = group.opacity / 100.0;
    var layers = group.layers;

    for (var i = layers.length - 1; i >= 0; i--) {
        var layer = layers[i];

        if (layer.typename === "ArtLayer") {
            var originalOpacity = layer.opacity / 100.0;
            var newOpacity = Math.round(originalOpacity * groupOpacity * 100);
            layer.opacity = newOpacity;
        }
    }

    // Move all layers above the group
    for (var j = layers.length - 1; j >= 0; j--) {
        layers[j].move(group, ElementPlacement.PLACEBEFORE);
    }

    group.remove();
}

main();
