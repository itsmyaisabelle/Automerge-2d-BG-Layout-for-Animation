// MasterScript_AutoFolderRunner_Fixed.jsx

function runAllScriptsInThisFolder() {
    var thisScript = new File($.fileName);
    var folder = thisScript.parent;
    var thisScriptPath = thisScript.fsName.toLowerCase();

    // Get all .js/.jsx files, excluding "disabled" and this file
    var files = folder.getFiles(function(file) {
        if (!(file instanceof File)) return false;

        var name = file.name.toLowerCase();
        var path = file.fsName.toLowerCase();

        var isJS = name.indexOf(".js") === name.length - 3;
        var isJSX = name.indexOf(".jsx") === name.length - 4;

        return (isJS || isJSX) &&
               name.indexOf("disabled") === -1 &&
               path !== thisScriptPath;
    });

    // Sort alphabetically
    files.sort(function(a, b) {
        return a.name.toLowerCase() > b.name.toLowerCase() ? 1 : -1;
    });

    // Run each script
    for (var i = 0; i < files.length; i++) {
        var file = files[i];
        try {
            $.writeln("✅ Running: " + file.name);
            $.evalFile(file);
        } catch (e) {
            alert("⚠️ Error in: " + file.name + "\n\n" + e.toString());
        }
    }


}

runAllScriptsInThisFolder();
