import { m4 } from "./m4.js";

/** @type{HTMLCanvasElement} */
const canvas = document.querySelector("#gl-canvas");
const gl = canvas.getContext("webgl2");
if(!gl){
    throw new Error("There was an error loading the gl context");
}

// Convert from clip space to pixels
gl.viewport(0,0,gl.canvas.width,gl.canvas.height);

// Clear the canvas
gl.clearColor(0,0,0,0);
gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

// Enable culling
gl.enable(gl.CULL_FACE);
// Enable the depth test
gl.enable(gl.DEPTH_TEST);

// Get the source for both shaders
const vertexCode = await getCode("vertex");
const fragmentCode = await getCode("fragment")

// Create a program <
const program = gl.createProgram();

// Create the vertex shader
const vertexShader = gl.createShader(gl.VERTEX_SHADER);
gl.shaderSource(vertexShader, vertexCode);
gl.compileShader(vertexShader);
if(!gl.getShaderParameter(vertexShader,gl.COMPILE_STATUS)){
    throw new Error(gl.getShaderInfoLog(vertexShader));
}

// Create fragment shader
const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
gl.shaderSource(fragmentShader,fragmentCode);
gl.compileShader(fragmentShader);
if(!gl.getShaderParameter(fragmentShader,gl.COMPILE_STATUS)){
    throw new Error(gl.getShaderInfoLog(fragmentShader))
}

// Attach shaders to the program
gl.attachShader(program,vertexShader);
gl.attachShader(program,fragmentShader);
gl.linkProgram(program);
gl.useProgram(program);

// Create how to read the attributes (in a vertex array)
const squareVertexArray = gl.createVertexArray();
gl.bindVertexArray(squareVertexArray)

// Get the position attribute
const positionLoc = gl.getAttribLocation(program, "a_positions");
const positionBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,positionBuffer);
gl.bufferData(gl.ARRAY_BUFFER, getGeometry(), gl.STATIC_DRAW);
gl.enableVertexAttribArray(positionLoc);
gl.vertexAttribPointer(positionLoc,3,gl.FLOAT,false,0,0);

// Set the color attribute
const colorLoc = gl.getAttribLocation(program, "color");
const colorBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,colorBuffer);
gl.bufferData(gl.ARRAY_BUFFER,getColors(),gl.STATIC_DRAW);
gl.enableVertexAttribArray(colorLoc);
gl.vertexAttribPointer(colorLoc, 3, gl.UNSIGNED_BYTE, true, 0, 0);

// Set the textures
const textureLoc = gl.getAttribLocation(program,"a_texcoord");
const texcoordBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,texcoordBuffer);
setTexcoords(gl);
gl.enableVertexAttribArray(textureLoc);
gl.vertexAttribPointer(textureLoc, 2, gl.FLOAT, true, 0, 0);

const texture = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D,texture);

// Fill with a blue pixel
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,255,255]));

// Asynchronously load the image
const image  = new Image();
image.src = "images/f-texture.png";
image.addEventListener("load", function(){
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.generateMipmap(gl.TEXTURE_2D);
})



// Set the resolution uniform
const resLoc = gl.getUniformLocation(program, "u_resolution");
gl.uniform2f(resLoc,gl.canvas.width,gl.canvas.height);

// Get the location of the matrix uniform
const matrixLoc = gl.getUniformLocation(program, "u_matrix");

// Apply translation of the F
let modelMatrix = m4.translation(0, -100, -500);

// Get the projection matrix
let projectionMatrix = m4.perspective(45 * Math.PI / 180, gl.canvas.width / gl.canvas.height, 1, 2000);

// Make the initial multiplication of traslation
let matrix = m4.multiply(projectionMatrix, modelMatrix);

let then = 0;

// Make this for an animation in the window
requestAnimationFrame(drawScene);

// Make function for drawing
function drawScene(now){

  now *= 0.001;
  let deltaTime = now - then;
  then = now;

  matrix = m4.yRotate(matrix,(100 * deltaTime) * Math.PI / 180)
  
  gl.uniformMatrix4fv(matrixLoc, false, matrix);

  gl.drawArrays(gl.TRIANGLES, 0, 16 * 6);

  requestAnimationFrame(drawScene)
}

// Function for fetching the code
async function getCode(kind){
    let res;
    try{
	res = await fetch(`/shaders/${kind}`);
    }catch(err){
	throw new Error(`There was an error trying to fetch source code for ${kind}`,{cause: err});
    }if(!res.ok){
	throw new Error(`There was an error trying to fetch source code for ${kind}`);
}
    const text = await res.text()
    return text;
}



function getGeometry(){
  return new Float32Array([
          // left column front
            0,  150,   0,
           30,  150,   0,
            0,    0,   0,
            0,    0,   0,
           30,  150,   0,
           30,    0,   0,

          // top rung front
           30,  150,   0,
          100,  150,   0,
           30,  120,   0,
           30,  120,   0,
          100,  150,   0,
          100,  120,   0,

          // middle rung front
           30,   90,   0,
           67,   90,   0,
           30,   60,   0,
           30,   60,   0,
           67,   90,   0,
           67,   60,   0,

          // left column back
            0,  150,  30,
            0,    0,  30,
           30,  150,  30,
            0,    0,  30,
           30,    0,  30,
           30,  150,  30,

          // top rung back
           30,  150,  30,
           30,  120,  30,
          100,  150,  30,
           30,  120,  30,
          100,  120,  30,
          100,  150,  30,

          // middle rung back
           30,   90,  30,
           30,   60,  30,
           67,   90,  30,
           30,   60,  30,
           67,   60,  30,
           67,   90,  30,

          // top
            0,  150,   0,
          100,  150,  30,
          100,  150,   0,
            0,  150,   0,
            0,  150,  30,
          100,  150,  30,

          // top rung right
          100,  150,   0,
          100,  120,  30,
          100,  120,   0,
          100,  150,   0,
          100,  150,  30,
          100,  120,  30,

          // under top rung
           30,  120,   0,
          100,  120,  30,
           30,  120,  30,
           30,  120,   0,
          100,  120,   0,
          100,  120,  30,

          // between top rung and middle
           30,  120,   0,
           30,  120,  30,
           30,   90,  30,
           30,  120,   0,
           30,   90,  30,
           30,   90,   0,

          // top of middle rung
           30,   90,   0,
           30,   90,  30,
           67,   90,  30,
           30,   90,   0,
           67,   90,  30,
           67,   90,   0,

          // right of middle rung
           67,   90,   0,
           67,   90,  30,
           67,   60,  30,
           67,   90,   0,
           67,   60,  30,
           67,   60,   0,

          // bottom of middle rung.
           30,   60,   0,
           67,   60,  30,
           30,   60,  30,
           30,   60,   0,
           67,   60,   0,
           67,   60,  30,

          // right of bottom
           30,   60,   0,
           30,   60,  30,
           30,    0,  30,
           30,   60,   0,
           30,    0,  30,
           30,    0,   0,

          // bottom
            0,    0,   0,
           30,    0,  30,
            0,    0,  30,
            0,    0,   0,
           30,    0,   0,
           30,    0,  30,

          // left side
            0,  150,   0,
            0,    0,  30,
            0,  150,  30,
            0,  150,   0,
            0,    0,   0,
            0,    0,  30,
  ])
}


function getColors(){
  return new Uint8Array([
          // left column front
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,

          // top rung front
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,

          // middle rung front
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,
        200,  70, 120,

          // left column back
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,

          // top rung back
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,

          // middle rung back
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,
        80, 70, 200,

          // top
        70, 200, 210,
        70, 200, 210,
        70, 200, 210,
        70, 200, 210,
        70, 200, 210,
        70, 200, 210,

          // top rung right
        200, 200, 70,
        200, 200, 70,
        200, 200, 70,
        200, 200, 70,
        200, 200, 70,
        200, 200, 70,

          // under top rung
        210, 100, 70,
        210, 100, 70,
        210, 100, 70,
        210, 100, 70,
        210, 100, 70,
        210, 100, 70,

          // between top rung and middle
        210, 160, 70,
        210, 160, 70,
        210, 160, 70,
        210, 160, 70,
        210, 160, 70,
        210, 160, 70,

          // top of middle rung
        70, 180, 210,
        70, 180, 210,
        70, 180, 210,
        70, 180, 210,
        70, 180, 210,
        70, 180, 210,

          // right of middle rung
        100, 70, 210,
        100, 70, 210,
        100, 70, 210,
        100, 70, 210,
        100, 70, 210,
        100, 70, 210,

          // bottom of middle rung.
        76, 210, 100,
        76, 210, 100,
        76, 210, 100,
        76, 210, 100,
        76, 210, 100,
        76, 210, 100,

          // right of bottom
        140, 210, 80,
        140, 210, 80,
        140, 210, 80,
        140, 210, 80,
        140, 210, 80,
        140, 210, 80,

          // bottom
        90, 130, 110,
        90, 130, 110,
        90, 130, 110,
        90, 130, 110,
        90, 130, 110,
        90, 130, 110,

          // left side
        160, 160, 220,
        160, 160, 220,
        160, 160, 220,
        160, 160, 220,
        160, 160, 220,
        160, 160, 220,
  ]);
}

function setTexcoords(gl){
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([
      // left column front
      38 / 255, 44 / 255,
      113 / 255, 44 / 255,
      38 / 255, 223 / 255,
      38 / 255, 223 / 255,
      113 / 255, 44 / 255,
      113 / 255, 223 / 255,

      // top rung front
      113 / 255, 44 / 255,
      218 / 255, 44 / 255,
      113 / 255, 85 / 255,
      113 / 255, 85 / 255,
      218 / 255, 44 / 255,
      218 / 255, 85 / 255,

      // middle rung front
      113 / 255, 112 / 255,
      203 / 255, 112 / 255,
      113 / 255, 151 / 255,
      113 / 255, 151 / 255,
      203 / 255, 112 / 255,
      203 / 255, 151 / 255,

      // left column back
      38 / 255, 44 / 255,
      38 / 255, 223 / 255,
      113 / 255, 44 / 255,
      38 / 255, 223 / 255,
      113 / 255, 223 / 255,
      113 / 255, 44 / 255,

      // top rung back
      113 / 255, 44 / 255,
      113 / 255, 85 / 255,
      218 / 255, 44 / 255,
      113 / 255, 85 / 255,
      218 / 255, 85 / 255,
      218 / 255, 44 / 255,

      // middle rung back
      113 / 255, 112 / 255,
      113 / 255, 151 / 255,
      203 / 255, 112 / 255,
      113 / 255, 151 / 255,
      203 / 255, 151 / 255,
      203 / 255, 112 / 255,

      // top
      0, 0,
      1, 1,
      1, 0,
      0, 0,
      0, 1,
      1, 1,

      // top rung right
      1, 0,
      0, 1,
      1, 1,
      1, 0,
      0, 0,
      0, 1,

      // under top rung
      0, 1,
      1, 0,
      0, 0,
      0, 1,
      1, 1,
      1, 0,

      // between top rung and middle
      1, 0,
      0, 0,
      0, 1,
      1, 0,
      0, 1,
      1, 1,

      // top of middle rung
      0, 0,
      0, 1,
      1, 1,
      0, 0,
      1, 1,
      1, 0,

      // right of middle rung
      1, 0,
      0, 0,
      0, 1,
      1, 0,
      0, 1,
      1, 1,

      // bottom of middle rung
      0, 1,
      1, 0,
      0, 0,
      0, 1,
      1, 1,
      1, 0,

      // right of bottom
      1, 0,
      0, 0,
      0, 1,
      1, 0,
      0, 1,
      1, 1,

      // bottom
      0, 1,
      1, 0,
      0, 0,
      0, 1,
      1, 1,
      1, 0,

      // left side
      0, 0,
      1, 1,
      1, 0,
      0, 0,
      0, 1,
      1, 1,
    ]),
    gl.STATIC_DRAW);
}
