

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const drawButton  = document.getElementById('drawButton');
const eraseButton = document.getElementById('eraseButton');
const stampButton = document.getElementById('stampButton');
const undoButton  = document.getElementById('undoButton');
const clearButton = document.getElementById('clearButton');

const sizeInput  = document.getElementById('sizeInput');
const sizeValue  = document.getElementById('sizeValue');
const colorInput = document.getElementById('colorInput');

const toolButtons = document.querySelectorAll('.tool-button');