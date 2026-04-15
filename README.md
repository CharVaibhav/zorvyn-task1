# Obfuscation Pipeline Demo

This repository demonstrates how to integrate a code obfuscation tool into a modern build workflow. It is designed to bridge the gap between manual GUI-based tools and an automated development pipeline.

## The Concept

In many production environments, code needs to be obfuscated before deployment to protect intellectual property. While specialized software like MutaCryptor is often used, lite versions are frequently GUI-based and lack a direct API for automation.

This project solves that by using a smart watcher script. Instead of forcing a manual build check, the pipeline waits for you to save your work and then takes over the deployment preparation automatically.

## How to Run the Demo

1. Start the pipeline
Run the following command in your terminal to begin the build process:
```bash
npm run build
```

2. Obfuscate your source
Open your obfuscation software (e.g., MutaCryptorLite) and process the source file located at `src/index.js`.

3. Save the output
Save or download the obfuscated result directly into the `dist/` folder. The script is configured to look for `index.obf.js` or the default output name `index_obfuscated.js`.

4. Automatic Completion
The moment the file is detected, the script will validate the artifact, perform any necessary renaming, and finalize the build.