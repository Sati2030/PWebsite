#version 300 es

in vec4 a_positions;
in vec3 color;
in vec2 a_texcoord;

uniform vec2 u_resolution;
uniform mat4 u_matrix;

out vec4 f_color;
out vec2 v_texcoord;

void main(){
  
  gl_Position = u_matrix * a_positions;
  f_color = vec4(color,1.0);

  v_texcoord = a_texcoord;
} 
