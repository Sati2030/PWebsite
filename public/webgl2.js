const m4 = {
  identity: function () {
    return [
      1,0,0,0,
      0,1,0,0,
      0,0,1,0,
      0,0,0,1,
    ]
  },

  translation: function (tx, ty, tz) {
    return [
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      tx, ty, tz, 1,
    ];
  },

  xRotation: function (angleInRadians) {
    var c = Math.cos(angleInRadians);
    var s = Math.sin(angleInRadians);

    return [
      1, 0, 0, 0,
      0, c, s, 0,
      0, -s, c, 0,
      0, 0, 0, 1,
    ];
  },

  yRotation: function (angleInRadians) {
    var c = Math.cos(angleInRadians);
    var s = Math.sin(angleInRadians);

    return [
      c, 0, -s, 0,
      0, 1, 0, 0,
      s, 0, c, 0,
      0, 0, 0, 1,
    ];
  },

  zRotation: function (angleInRadians) {
    var c = Math.cos(angleInRadians);
    var s = Math.sin(angleInRadians);

    return [
      c, s, 0, 0,
      -s, c, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1,
    ];
  },

  scaling: function (sx, sy, sz) {
    return [
      sx, 0, 0, 0,
      0, sy, 0, 0,
      0, 0, sz, 0,
      0, 0, 0, 1,
    ];
  },

  perspective: function(fieldOfViewInRadians, aspect, near, far) {
    var f = Math.tan(Math.PI * 0.5 - 0.5 * fieldOfViewInRadians);
    var rangeInv = 1.0 / (near - far);
 
    return [
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (near + far) * rangeInv, -1,
      0, 0, near * far * rangeInv * 2, 0
    ];
  },

  translate: function (m, tx, ty, tz) {
    return m4.multiply(m, m4.translation(tx, ty, tz));
  },

  xRotate: function (m, angleInRadians) {
    return m4.multiply(m, m4.xRotation(angleInRadians));
  },

  yRotate: function (m, angleInRadians) {
    return m4.multiply(m, m4.yRotation(angleInRadians));
  },

  zRotate: function (m, angleInRadians) {
    return m4.multiply(m, m4.zRotation(angleInRadians));
  },

  scale: function (m, sx, sy, sz) {
    return m4.multiply(m, m4.scaling(sx, sy, sz));
  },

  perspect: function (m,fov,aspect,near,far){
    return m4.multiply(m,m4.perspective(fov,aspect,near,far));
  },
  
  multiply: function (a, b) {
    var b00 = b[0 * 4 + 0];
    var b01 = b[0 * 4 + 1];
    var b02 = b[0 * 4 + 2];
    var b03 = b[0 * 4 + 3];
    var b10 = b[1 * 4 + 0];
    var b11 = b[1 * 4 + 1];
    var b12 = b[1 * 4 + 2];
    var b13 = b[1 * 4 + 3];
    var b20 = b[2 * 4 + 0];
    var b21 = b[2 * 4 + 1];
    var b22 = b[2 * 4 + 2];
    var b23 = b[2 * 4 + 3];
    var b30 = b[3 * 4 + 0];
    var b31 = b[3 * 4 + 1];
    var b32 = b[3 * 4 + 2];
    var b33 = b[3 * 4 + 3];
    var a00 = a[0 * 4 + 0];
    var a01 = a[0 * 4 + 1];
    var a02 = a[0 * 4 + 2];
    var a03 = a[0 * 4 + 3];
    var a10 = a[1 * 4 + 0];
    var a11 = a[1 * 4 + 1];
    var a12 = a[1 * 4 + 2];
    var a13 = a[1 * 4 + 3];
    var a20 = a[2 * 4 + 0];
    var a21 = a[2 * 4 + 1];
    var a22 = a[2 * 4 + 2];
    var a23 = a[2 * 4 + 3];
    var a30 = a[3 * 4 + 0];
    var a31 = a[3 * 4 + 1];
    var a32 = a[3 * 4 + 2];
    var a33 = a[3 * 4 + 3];

    return [
      b00 * a00 + b01 * a10 + b02 * a20 + b03 * a30,
      b00 * a01 + b01 * a11 + b02 * a21 + b03 * a31,
      b00 * a02 + b01 * a12 + b02 * a22 + b03 * a32,
      b00 * a03 + b01 * a13 + b02 * a23 + b03 * a33,
      b10 * a00 + b11 * a10 + b12 * a20 + b13 * a30,
      b10 * a01 + b11 * a11 + b12 * a21 + b13 * a31,
      b10 * a02 + b11 * a12 + b12 * a22 + b13 * a32,
      b10 * a03 + b11 * a13 + b12 * a23 + b13 * a33,
      b20 * a00 + b21 * a10 + b22 * a20 + b23 * a30,
      b20 * a01 + b21 * a11 + b22 * a21 + b23 * a31,
      b20 * a02 + b21 * a12 + b22 * a22 + b23 * a32,
      b20 * a03 + b21 * a13 + b22 * a23 + b23 * a33,
      b30 * a00 + b31 * a10 + b32 * a20 + b33 * a30,
      b30 * a01 + b31 * a11 + b32 * a21 + b33 * a31,
      b30 * a02 + b31 * a12 + b32 * a22 + b33 * a32,
      b30 * a03 + b31 * a13 + b32 * a23 + b33 * a33,
    ];
  },
};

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
let matrix = m4.identity();
matrix = m4.perspect(matrix,45 * Math.PI/180,gl.canvas.width/gl.canvas.height,1,2000);
matrix = m4.translate(matrix,0,0,-1000);
matrix = m4.xRotate(matrix,30 * Math.PI / 180)
matrix = m4.yRotate(matrix,20 * Math.PI/180)
matrix = m4.zRotate(matrix,10 * Math.PI / 180)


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
