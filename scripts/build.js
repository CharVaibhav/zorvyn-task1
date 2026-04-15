const fs = require("fs");
const path = require("path");

const outputPath = path.resolve(__dirname, "../dist/index.obf.js");

console.log("Starting build pipeline...");

if (fs.existsSync(outputPath))
{
    const stats = fs.statSync(outputPath);
    if ((Date.now() - stats.mtimeMs) / 1000 < 5)
    {
        complete();
    }
    else
    {
        watch();
    }
}
else
{
    watch();
}

function watch()
{
    console.log("Waiting for output at: " + outputPath);
    const watcher = fs.watch(path.dirname(outputPath), (event, file) =>
    {
        if (file === "index.obf.js" || file === "index_obfuscated.js")
        {
            watcher.close();
            setTimeout(complete, 100);
        }
    });

    setTimeout(() =>
    {
        watcher.close();
        process.exit(1);
    }, 300000);
}

function complete()
{
    const alt = path.join(path.dirname(outputPath), "index_obfuscated.js");
    if (fs.existsSync(alt))
    {
        fs.renameSync(alt, outputPath);
    }
    console.log("Build successful");
    process.exit(0);
}
