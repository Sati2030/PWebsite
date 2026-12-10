
main();

async function main(){

    const canvas = document.querySelector("#gl-canvas");
    const gl = canvas.getContext("webgl");
    if(!gl){
	throw new Error("WebGL not supported in current device");
	return 0;
    }

    const vertexShader =  await compileShader(gl,gl.VERTEX_SHADER);
    const fragmentShader = await compileShader(gl,gl.FRAGMENT_SHADER);

    console.log(typeof(vertexShader));

    createProgram(gl,vertexShader,fragmentShader);
        
}


async function compileShader(gl,type){

    //Map type
    let kind;
    if(type == gl.VERTEX_SHADER) kind = "vertex";
    else if(type == gl.FRAGMENT_SHADER) kind = "fragment";
    else throw new Error("You passed the wrong argument");
        
    //Fetch GLSL code
    const res = await fetch(`/shaders/${kind}`);
    if(!res.ok){
	throw new Error(`Error fetching shader code ${res.status}`);
	return null;
    }
    const code = await res.text();

    // Compile the shader
    const shader = gl.createShader(type);
    gl.shaderSource(shader,code);
    gl.compileShader(shader);

    console.log(kind);
    
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
	const info = gl.getShaderInfoLog(shader);
	throw new Error(`Could not compile WebGL program. \n\n${info}`);
	return null;
    }
    
    return shader;
}


function createProgram(gl,vertex,fragment){
    const program = gl.createProgram();
    gl.attachShader(program,vertex);
    gl.attachShader(program,fragment);
    gl.linkProgram(program);
}
