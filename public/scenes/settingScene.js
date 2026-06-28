export function createSettingsScene(engine, canvas, goBack) {
    const scene = new BABYLON.Scene(engine);

    const camera = new BABYLON.FreeCamera("camera",
        new BABYLON.Vector3(0, 5, -10), scene);
    camera.setTarget(BABYLON.Vector3.Zero());

    new BABYLON.HemisphericLight("light",
        new BABYLON.Vector3(0, 1, 0), scene);

    return scene;
}