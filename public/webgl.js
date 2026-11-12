main();

function main(){
    const canvas = document.querySelector("canvas");
    const gl = canvas.getContext("webgl");

    if(!gl){
	throw new Error("WebGL not supported");
    }

    const vertexData = [
	0,1,0,
	1,-1,0,
	-1,-1,0,
    ];
   

    const bfufer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertexData),gl.STATIC_DRAW);

    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, `
        attribute vec3 position;
        void main(){
            gl_Position = vec4(position,1);
        }
    `);
    gl.compileShader(vertexShader);

    const fragmentShader = gl.createShader(gl.FRAMENT_SHADER);
    gl.shaderSource(fragmentShader, `
        void main(){
            gl_FragColor = vec4(1,0,0,1);
        }
    `);    
    gl.compileShader(fragmentShader)

    const program = gl.createProgram();
    gl.attachShader(program,vertexShader);
    gl.attachShader(program,fragmentShader);
    gl.linkProgram(program);

    const positionLocation = gl.getAttribLocation(program,"position");
    gl.enableVertexAttributeArray(positionLocation);
    gl.vertexAttribPointer(positionLocation,3,gl.FLOAT,false,0,0);

    gl.useProgram(program);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    
    
    
}
