#version 330 core
out vec4 FragColor;
in vec2 TexCoords;
uniform sampler2D screenTexture;

void main()
{
    float offset = 1.0 / 300.0;
    vec3 color = texture(screenTexture, TexCoords).rgb;

    vec3 blur = color*0.25;
    blur += texture(screenTexture, TexCoords + vec2(offset,0.0)).rgb *0.25;
    blur += texture(screenTexture, TexCoords - vec2(offset,0.0)).rgb *0.25;
    blur += texture(screenTexture, TexCoords + vec2(0.0,offset)).rgb *0.25;

    if(TexCoords.x < 0.5)
        FragColor = vec4(color,1.0); // left half normal
    else
        FragColor = vec4(blur,1.0);  // right half blurred
}