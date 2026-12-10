
main();

function main(){
    const canvas = document.querySelector("canvas");  
    const gl = canvas.getContext("webgl");
    

    if(!gl){
	throw new Error("WebGL not supported");
    }   
        
    
	// Shapes vertices
    const vertexData = [
	// Front
	0.5, 0.5, 0.5,
	0.5, -.5, 0.5,
	-.5, 0.5, 0.5,
	-.5, 0.5, 0.5,
	0.5, -.5, 0.5,
	-.5, -.5, 0.5,

	// Left
	-.5, 0.5, 0.5,
	-.5, -.5, 0.5,
	-.5, 0.5, -.5,
	-.5, 0.5, -.5,
	-.5, -.5, 0.5,
	-.5, -.5, -.5,

	// Back
	-.5, 0.5, -.5,
	-.5, -.5, -.5,
	0.5, 0.5, -.5,
	0.5, 0.5, -.5,
	-.5, -.5, -.5,
	0.5, -.5, -.5,

	// Right
	0.5, 0.5, -.5,
	0.5, -.5, -.5,
	0.5, 0.5, 0.5,
	0.5, 0.5, 0.5,
	0.5, -.5, 0.5,
	0.5, -.5, -.5,

	// Top
	0.5, 0.5, 0.5,
	0.5, 0.5, -.5,
	-.5, 0.5, 0.5,
	-.5, 0.5, 0.5,
	0.5, 0.5, -.5,
	-.5, 0.5, -.5,

	// Bottom
	0.5, -.5, 0.5,
	0.5, -.5, -.5,
	-.5, -.5, 0.5,
	-.5, -.5, 0.5,
	0.5, -.5, -.5,
	-.5, -.5, -.5,
    ];

    function randomColor(){
	return [Math.random(), Math.random(), Math.random()]
    }

    let colorData = []
    for(let face = 0; face < 6; face++){
	let faceColor = randomColor();
	for(let vertex = 0; vertex < 6; vertex++){
	    colorData.push(...faceColor);
	}
    }
   
    //Position of vertex Buffer (GPU side)
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertexData),gl.STATIC_DRAW);

    // Color vertex Buffer
    const colorBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,colorBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colorData),gl.STATIC_DRAW);

    // Vertex shader (shades just the points)
    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, `       
        precision mediump float;

        //position vector
        attribute vec3 position;        
        // Color vector
        attribute vec3 color;
        // Data shared from vertex to fragment
        varying vec3 vColor;

        // defined matrix
        uniform mat4 matrix;
        
        void main(){
            vColor = color;
            gl_Position = matrix * vec4(position,1);
        }
    `);
    gl.compileShader(vertexShader);

    // Fragment shader (the parts in between)
    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, `
        precision mediump float;

        // Color shared with vertex Shader
        varying vec3 vColor;
        
        void main(){
            gl_FragColor = vec4(vColor,1);
        }
    `);    
    gl.compileShader(fragmentShader)

    // Create the program that would run the graphics
    const program = gl.createProgram();
    gl.attachShader(program,vertexShader); // attach vertex shader
    gl.attachShader(program,fragmentShader); // attach fragment shader
    gl.linkProgram(program);

    // Get position attribute
    const positionLocation = gl.getAttribLocation(program,"position");
    gl.enableVertexAttribArray(positionLocation); 
    gl.bindBuffer(gl.ARRAY_BUFFER,positionBuffer);
    gl.vertexAttribPointer(positionLocation,3,gl.FLOAT,false,0,0);

    // Get location attribute
    const colorLocation = gl.getAttribLocation(program,"color");
    gl.enableVertexAttribArray(colorLocation);
    gl.bindBuffer(gl.ARRAY_BUFFER,colorBuffer);
    gl.vertexAttribPointer(colorLocation,3,gl.FLOAT,false,0,0);    

    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);

    // Uniforms dictionary
    const uniformLocations = {
	matrix: gl.getUniformLocation(program, "matrix"),
    }

    // Create matrix
    const modelMatrix = mat4.create();
    const viewMatrix = mat4.create();
    const projectionMatrix = mat4.create();
    mat4.perspective(projectionMatrix,
		     75 * Math.PI/180, // vertical fov
		     canvas.width/canvas.height, // aspect w/h
		     1e-4, // near cull distance
		     1e4, // far cull distance		     
		    );

    const mvpMatrix = mat4.create();
    const mvMatrix = mat4.create();
    
    mat4.translate(modelMatrix,modelMatrix,[-1.5,0,-1]);
    mat4.translate(viewMatrix,viewMatrix,[-3,0,10]);
    mat4.invert(viewMatrix,viewMatrix);

    function animate(){
	requestAnimationFrame(animate);
	mat4.rotateX(modelMatrix,modelMatrix,Math.PI/2 / 90);
	 mat4.rotateZ(modelMatrix,modelMatrix,Math.PI/2 / 90);
	mat4.multiply(mvMatrix,viewMatrix,modelMatrix);
	mat4.multiply(mvpMatrix,projectionMatrix,mvMatrix);
	gl.uniformMatrix4fv(uniformLocations.matrix, false, mvpMatrix) //Assign matrix transformation to location
	gl.drawArrays(gl.TRIANGLES, 0, vertexData.length/3); // Draw the arrays
    }

    animate();
            
}
