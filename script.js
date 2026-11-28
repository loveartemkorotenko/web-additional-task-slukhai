

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

const drawButton  = document.getElementById('drawButton');
const eraseButton = document.getElementById('eraseButton');
const stampButton = document.getElementById('stampButton');
const undoButton  = document.getElementById('undoButton');
const clearButton = document.getElementById('clearButton');

const sizeInput  = document.getElementById('sizeInput');
const sizeValue  = document.getElementById('sizeValue');
const colorInput = document.getElementById('colorInput');

const toolButtons = document.querySelectorAll('.tool-button');

const state = {
  tool: 'draw',
  size: Number(sizeInput.value),
  color: colorInput.value,
  isDrawing: false,
};

const undoStack = [];

function setTool(tool, button) {
  state.tool = tool;
  toolButtons.forEach((toolButton) => toolButton.classList.remove('active'));
  button.classList.add('active');
}

toolButtons.forEach((toolButton) => {
  toolButton.addEventListener('click', () =>
    setTool(toolButton.dataset.tool, toolButton),
  );
});

function startDrawing(event) {
    if (state.tool === 'stamp') {
      return;
    }

    saveSnapshot();
    state.isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
    draw(event);
}

function draw(event) {
    if (!state.isDrawing) {
        return;
    }

    ctx.globalCompositeOperation =
    state.tool === 'erase' ? 'destination-out' : 'source-over';
    ctx.lineWidth = state.size;
    ctx.strokeStyle = state.color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
}

function stopDrawing() {
    state.isDrawing = false;
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);

sizeInput.addEventListener('input', () => {
  state.size = Number(sizeInput.value);
  sizeValue.textContent = sizeInput.value;
});

colorInput.addEventListener('input', () => {
  state.color = colorInput.value;
});

clearButton.addEventListener('click', () => {
  saveSnapshot();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

const MAX_UNDO = 30;

function saveSnapshot() {
  undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));

  if (undoStack.length > MAX_UNDO) {
    undoStack.shift();
  }
}

function undo() {
  if (undoStack.length === 0) {
    return;
  }

  const snapshot = undoStack.pop();
  ctx.putImageData(snapshot, 0, 0);
}

undoButton.addEventListener('click', undo);

const STAMP_SYMBOL = '★';
const STAMP_SIZE = 52 //da zdrastvuet kyiv;

function placeStamp(event) {
  if (state.tool !== 'stamp') {
    return;
  }

  saveSnapshot();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = state.color;
  ctx.font = `${STAMP_SIZE}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(STAMP_SYMBOL, event.offsetX, event.offsetY);
}

canvas.addEventListener('click', placeStamp);