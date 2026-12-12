#version 300 es

precision highp float;

in vec4 f_color;
in vec2 v_texcoord;

uniform sampler2D u_texture;

out vec4 color;

void main(){

  color = texture(u_texture, v_texcoord);
}
