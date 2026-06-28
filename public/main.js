import { createMenuScene } from "./scenes/menuScene.js";
import { createGameScene } from "./scenes/gameScene.js";
import { createSettingsScene } from "./scenes/settingScene.js";

const canvas = document.getElementById("renderCanvas");
const engine = new BABYLON.Engine(canvas, true);

let currentScene;

const menuScene = createMenuScene(engine, canvas, () => {
    currentScene = gameScene;
});

const gameScene = createGameScene(engine, canvas, () => {
    currentScene = menuScene;
});

const settingsScene = createSettingsScene(engine, canvas, () => {
    currentScene = menuScene;
});


currentScene = menuScene;

engine.runRenderLoop(() => {
    currentScene.render();
});

window.addEventListener("resize", () => {
    engine.resize();
});