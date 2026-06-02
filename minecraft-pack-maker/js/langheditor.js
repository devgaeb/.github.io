function downloadLangPack() {

    const zip = new JSZip();

    zip.file("pack.mcmeta",
`{
  "pack": {
    "pack_format": 34,
    "description": "Language Pack"
  }
}`);

    zip.file(
        "assets/minecraft/lang/en_us.json",
        document.getElementById("langText").value
    );

    zip.generateAsync({type:"blob"})
    .then(content=>{
        saveAs(content,"langpack.zip");
    });
}