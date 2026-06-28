import { ROWS, COLS, CELL_SIZE, TETROMINOES, TETROMINO_KEYS, BOARD, hidden_cells } from "./constants.js";
import { rotateMatrix } from "../utils.js";

export function createGameScene(engine, canvas, goBack) {
    const scene = new BABYLON.Scene(engine);
    // This holds the mesh objects for each cell in the grid
    const gridMeshes = [];

    //Score text display
    var score = 0;
    var time = 1000;
    const scoreText = new BABYLON.GUI.TextBlock();
    scoreText.text = "Score: " + score;
    scoreText.color = "white";
    scoreText.fontSize = 32;
    scoreText.top = "-20%";
    scoreText.left = "20%";
    const advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
    advancedTexture.addControl(scoreText);

    // The current falling piece. 
    const randomType = TETROMINO_KEYS[Math.floor(Math.random() * TETROMINO_KEYS.length)];
    const currentpiece = {
        type: randomType,
        matrix: [...TETROMINOES[randomType]],
        x: 4, y: 0
    };


    //Ghost piece function 
    function ghostPiece() {
        let ghost_piece = currentpiece.y;
        while (!checkCollision()) {
            currentpiece.y++;
        }
        currentpiece.y--;
        let calculatedGhostY = currentpiece.y;
        currentpiece.y = ghost_piece;

        return calculatedGhostY;

    }
    //Check game over function
    function checkGameOver() {
        for (let c = 0; c < COLS; c++) {
            if (BOARD[0][c] === 1) {
                return true;
            }
        }
        return false;
    }


    // Handle keyboard input to move and rotate the piece
    window.addEventListener(
        "keydown", (e) => {
            if (e.keyCode === 39) {
                currentpiece.x++;
                if (checkCollision()) currentpiece.x--;
            }
            if (e.keyCode === 37) {
                currentpiece.x--;
                if (checkCollision()) currentpiece.x++;
            }
            if (e.keyCode === 40) {
                currentpiece.y++;
                if (checkCollision()) currentpiece.y--;
            }
            if (e.keyCode === 38) {
                const prevMatrix = currentpiece.matrix;
                currentpiece.matrix = rotateMatrix(currentpiece.matrix);
                if (checkCollision()) currentpiece.matrix = prevMatrix;
            }
            if (e.keyCode === 32) {
                while (!checkCollision()) {
                    currentpiece.y++;
                }
                currentpiece.y--;
                lockPieceandSpawn();
            }
        });

    //Move the tetromino down every second and check for collisions.
    (function foo() {
        currentpiece.y++;
        if (checkCollision()) {
            currentpiece.y--;
            lockPieceandSpawn();
        }
        setTimeout(foo, time);

    }());

    //Camera and light
    const camera = new BABYLON.ArcRotateCamera("camera", -1.5, 1, 35, new BABYLON.Vector3(5, 10, 0), scene);
    camera.attachControl(canvas, true);
    camera.keysUp = [];
    camera.keysDown = [];
    camera.keysLeft = [];
    camera.keysRight = [];
    camera.inputs.removeByType("ArcRotateCameraKeyboardMoveInput");

    const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);

    // Create the grid of boxes representing the Tetris board

    for (let r = 0; r < ROWS; r++) {
        gridMeshes[r] = [];
        for (let c = 0; c < COLS; c++) {
            const box = BABYLON.MeshBuilder.CreateBox("b", { size: CELL_SIZE * 0.9 }, scene);
            box.position.set(c + 0.5, ROWS - r + 0.5, 0);
            box.material = new BABYLON.StandardMaterial("m", scene);
            gridMeshes[r][c] = box;
        }
    }

    // Create the floor
    const floor = BABYLON.MeshBuilder.CreateBox("floor", { width: COLS + 2, height: 1, depth: 2 }, scene);
    floor.position.set(COLS / 0, 0, 0);

    //Function to check for collisions 
    function checkCollision() {
        const matrix = currentpiece.matrix[0];
        for (let r = 0; r < matrix.length; r++) {
            for (let c = 0; c < matrix[r].length; c++) {
                if (matrix[r][c] === 1) {
                    const nextX = currentpiece.x + c;
                    const nextY = currentpiece.y + r;

                    // Check if it hits any of the walls or the floor
                    if (nextX < 0 || nextX >= COLS || nextY >= ROWS) return true;
                    // Check if it hits already placed pieces on the board
                    if (nextY >= 0 && BOARD[nextY][nextX] === 1) return true;
                }
            }
        }
        return false; //No collision instead
    }
    function spawnPiece() {
        const randomType = TETROMINO_KEYS[Math.floor(Math.random() * TETROMINO_KEYS.length)];
        currentpiece.type = randomType;
        currentpiece.matrix = [...TETROMINOES[randomType]];
        currentpiece.x = 4;
        currentpiece.y = 0;
    }

    function lockPieceandSpawn() {
        const matrix = currentpiece.matrix[0];
        for (let r = 0; r < matrix.length; r++) {
            for (let c = 0; c < matrix[r].length; c++) {
                if (matrix[r][c] === 1) {
                    const bX = currentpiece.x + c;
                    const bY = currentpiece.y + r;
                    if (bY >= 0 && bY < ROWS && bX >= 0 && bX < COLS) {
                        BOARD[bY][bX] = 1; // Mark the cell as occupied
                    }
                }
            }
        }
        spawnPiece();
        clearRow();
        if (checkGameOver() == true) {
            alert("Game Over! Reload the page to play again.");
        }

    }

    // Check for completed lines and clear them by pushing new empty rows at the top of the board and removing the completed ones.
    function clearRow() {
        for (let r = 0; r < ROWS; r++) {
            if (BOARD[r].every(cell => cell === 1)) {
                BOARD.splice(r, 1);
                BOARD.unshift(new Array(COLS).fill(0));
                score += 100;
                time -= 50;
                if (time < 300) {
                    time = 300;
                }
                scoreText.text = "Score: " + score;
                console.log("Score: " + score);
                console.log("Current time interval: " + time);
            }
        }
    }

    //Scene and render loop
    scene.registerBeforeRender(() => {
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (BOARD[r][c] === 1) {
                    gridMeshes[r][c].material.diffuseColor = new BABYLON.Color3(0.5, 0.5, 0.5);
                    gridMeshes[r][c].material.alpha = 1;
                } else {
                    gridMeshes[r][c].material.diffuseColor = new BABYLON.Color3(0.1, 0.1, 0.1);
                    gridMeshes[r][c].material.alpha = 0.2;
                }
            }
        }
        let ghost = ghostPiece();
        let m = currentpiece.matrix[0];
        for (let r = 0; r < m.length; r++) {
            for (let c = 0; c < m[r].length; c++) {
                if (m[r][c] === 1) {
                    let bc = currentpiece.x + c;
                    let ghost_bc = ghost + r;
                    if (ghost_bc >= 0 && ghost_bc < ROWS && bc >= 0 && bc < COLS) {
                        gridMeshes[ghost_bc][bc].material.diffuseColor = BABYLON.Color3.Green();
                        gridMeshes[ghost_bc][bc].material.alpha = 0.5;
                    }
                    let br = Math.floor(currentpiece.y) + r;
                    if (br >= 0 && br < ROWS && bc >= 0 && bc < COLS) {
                        gridMeshes[br][bc].material.diffuseColor = BABYLON.Color3.Green();
                        gridMeshes[br][bc].material.alpha = 1;
                    }
                }
            }
        }
    });
    console.log(BOARD);

    engine.runRenderLoop(() => scene.render());
    return scene;
}