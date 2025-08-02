function takePreMergeSnapshot() {
    if (app.documents.length === 0) return;

    var desc = new ActionDescriptor();
    var ref = new ActionReference();
    ref.putClass(charIDToTypeID("SnpS")); // Create Snapshot
    desc.putReference(charIDToTypeID("null"), ref);

    var refFrom = new ActionReference();
    refFrom.putEnumerated(charIDToTypeID("HstS"), charIDToTypeID("Ordn"), charIDToTypeID("Trgt")); // From current state
    desc.putReference(charIDToTypeID("From"), refFrom);

    desc.putString(charIDToTypeID("Nm  "), "PreMerge"); // <-- Custom snapshot name
    executeAction(charIDToTypeID("Mk  "), desc, DialogModes.NO);
}

// Call this at the beginning of your scripts
takePreMergeSnapshot();
