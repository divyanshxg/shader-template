vec2 coverUVs(vec2 orig_uv, vec2 plane_size, vec2 image_size) {
    vec2 ratio = vec2(
            min((plane_size.x / plane_size.y) / (image_size.x / image_size.y), 1.0),
            min((plane_size.y / plane_size.x) / (image_size.y / image_size.x), 1.0)
        );

    vec2 uv = vec2(
            orig_uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            orig_uv.y * ratio.y + (1.0 - ratio.y) * 0.5
        );

  return uv;
}
