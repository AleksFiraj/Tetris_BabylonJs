export function createMenuScene(engine, canvas, goToGame) {
    const scene = new BABYLON.Scene(engine);

    const camera = new BABYLON.FreeCamera("camera",
        new BABYLON.Vector3(0, 5, -10), scene);
    camera.setTarget(BABYLON.Vector3.Zero());

    new BABYLON.HemisphericLight("light",
        new BABYLON.Vector3(0, 1, 0), scene);

    // GUI
    const gui = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI", true, scene);

    const playBtn = BABYLON.GUI.Button.CreateSimpleButton("play", "PLAY");
    playBtn.width = "200px";
    playBtn.height = "60px";
    playBtn.color = "white";
    playBtn.background = "green";

    gui.addControl(playBtn);

    playBtn.onPointerClickObservable.add(() => {
        goToGame();
    });

    return scene;
}