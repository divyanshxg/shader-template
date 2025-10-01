#version 300 es
precision highp float;

in vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;

uniform float p1;
uniform float p2;
uniform float p3;
uniform float p4;
uniform float p5;


out vec4 fragColor;

#include ./utils/index.glsl

void main() {

    vec2 uv = vUv;
    uv -= 0.5;
    uv *= 2.0;
    uv.x *= uResolution.x/uResolution.y;

    float d = length(uv + p1);
    d = smoothstep(0.99,1.0 ,d );

    vec3 col = vec3(d);
    fragColor= vec4( col ,1.);
}
