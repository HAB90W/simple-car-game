const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const timerDisplay = document.getElementById('timer');

canvas.width = 800;
canvas.height = 600;

// 1. GAME STATE
let car = {
    x: 100, // Moved car to the left so you have room to drive to the finish
    y: 300,
    angle: 0,
    speed: 0,
    acceleration: 0.2,
    friction: 0.98,
    turnSpeed: 0.05,
    width: 30,
    height: 15
};

let finishLine = {
    x: 650,
    y: 200,
    width: 50,
    height: 200
};

let gameActive = true;
let keys = {};
let startTime = Date.now();

// 2. INPUT LISTENERS
window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);

// 3. THE BRAIN (Logic)
function update() {
    if (!gameActive) return;

    // Movement Math
    if (keys['ArrowLeft']) car.angle -= car.turnSpeed;
    if (keys['ArrowRight']) car.angle += car.turnSpeed;
    if (keys['ArrowUp']) car.speed += car.acceleration;
    if (keys['ArrowDown']) car.speed -= car.acceleration;

    car.speed *= car.friction;
    car.x += Math.cos(car.angle) * car.speed;
    car.y += Math.sin(car.angle) * car.speed;

    // Wall Logic
    if (car.x < 10) { car.x = 10; car.speed = 0; }
    if (car.x > canvas.width - 10) { car.x = canvas.width - 10; car.speed = 0; }
    if (car.y < 10) { car.y = 10; car.speed = 0; }
    if (car.y > canvas.height - 10) { car.y = canvas.height - 10; car.speed = 0; }

    // Finish Line Collision Check
    if (car.x > finishLine.x && 
        car.x < finishLine.x + finishLine.width &&
        car.y > finishLine.y && 
        car.y < finishLine.y + finishLine.height) {
        
        gameActive = false;
        const finalTime = ((Date.now() - startTime) / 1000).toFixed(1);
        alert("Finished! Your time: " + finalTime + " seconds");
        location.reload(); // Restarts the game after the alert
    }

    timerDisplay.innerText = ((Date.now() - startTime) / 1000).toFixed(1);
}

// 4. THE EYES (Visuals)
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Walls
    ctx.strokeStyle = '#e74c3c'; 
    ctx.lineWidth = 10;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    // Draw Finish Line
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(finishLine.x, finishLine.y, finishLine.width, finishLine.height);

    // Draw Car
    ctx.save(); 
    ctx.translate(car.x, car.y);
    ctx.rotate(car.angle);
    
    // Car Body
    ctx.fillStyle = '#3498db';
    ctx.fillRect(-car.width/2, -car.height/2, car.width, car.height);
    
    // Headlights
    ctx.fillStyle = 'white';
    ctx.fillRect(car.width/2 - 5, -car.height/2, 5, 5);
    ctx.fillRect(car.width/2 - 5, car.height/2 - 5, 5, 5);
    
    ctx.restore();
}

// 5. THE HEARTBEAT (Loop)
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();