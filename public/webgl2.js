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
    console.log("Vertex shader:");
    throw new Error(gl.getShaderInfoLog(vertexShader));
}

// Create fragment shader
const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
gl.shaderSource(fragmentShader,fragmentCode);
gl.compileShader(fragmentShader);
if(!gl.getShaderParameter(fragmentShader,gl.COMPILE_STATUS)){
    console.log("Fragment shader:")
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

console.log(gl.canvas.width);
console.log(gl.canvas.height);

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

// Set the resolution uniform
const resLoc = gl.getUniformLocation(program, "u_resolution");
gl.uniform2f(resLoc,gl.canvas.width,gl.canvas.height);

// Get the matrix uniform location
const matrixLoc = gl.getUniformLocation(program,"u_matrix");
let projectionMatrix = m4.perspective(45 * Math.PI/180,gl.canvas.width/gl.canvas.height,1,2000);

const numFs = 5;
const radius = 200;

const fPosition = [radius,0,0,]

let cameraMatrix = m4.yRotation(0 * Math.PI / 180);
cameraMatrix = m4.translate(cameraMatrix,0,50,radius * 3);

const cameraPosition = [cameraMatrix[12], cameraMatrix[13], cameraMatrix[14]];

const up = [0,1,0];

cameraMatrix = m4.lookAt(cameraPosition,fPosition,up);

let viewMatrix = m4.inverse(cameraMatrix);

let viewProjectionMatrix = m4.multiply(projectionMatrix,viewMatrix);


for (var ii = 0; ii < numFs; ++ii) {
  var angle = ii * Math.PI * 2 / numFs;

  var x = Math.cos(angle) * radius;
  var z = Math.sin(angle) * radius;
  // add in the translation for this F
  var matrix = m4.translate(viewProjectionMatrix, x, 0, z);

  // Set the matrix.
  gl.uniformMatrix4fv(matrixLoc, false, matrix);

  // Draw the geometry.
  var primitiveType = gl.TRIANGLES;
  var offset = 0;
  var count = 16 * 6;
  gl.drawArrays(primitiveType, offset, count);
}



gl.uniformMatrix4fv(matrixLoc, false, matrix);

gl.drawArrays(gl.TRIANGLES, 0, 16*6);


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
