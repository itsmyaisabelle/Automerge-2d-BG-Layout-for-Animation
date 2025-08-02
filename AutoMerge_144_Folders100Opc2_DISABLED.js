if (app.documents.length === 0) {
    alert("No document open — nothing to do.");
} else {
    app.activeDocument.suspendHistory("Root Folder Opacity 100%", "setRootOpacity()");
}

function setRootOpacity() {
    var doc = app.activeDocument;
    var roots = doc.layerSets;               // top-level folders only

    for (var i = 0; i < roots.length; i++) {
        var g = roots[i];
        if (g.opacity !== 100) {             // skip if already at 100 %
            g.opacity = 100;
        }
    }
}