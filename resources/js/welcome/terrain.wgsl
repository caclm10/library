struct Params {
    resolution: vec2f,
    time: f32,
    intro: f32,
    pixelRatio: f32,
    aspect: f32,
    columns: f32,
    rows: f32,
    darkMode: f32,
}

@group(0) @binding(0)
var<uniform> params: Params;

const WIND_SPEED = 0.8;
const WIND_STRENGTH = 0.045;
const TREE_COUNT = 24u;

struct VertexOut {
    @builtin(position) position: vec4f,
    @location(0) local: vec2f,
    @location(1) color: vec3f,
    @location(2) alpha: f32,
    @location(3) kind: f32,
}

fn hash(n: f32) -> f32 {
    return fract(sin(n * 127.1) * 43758.5453);
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex: u32,
    @builtin(instance_index) instance: u32
) -> VertexOut {
    let corners = array<vec2f, 6>(
        vec2f(-1.0, -1.0),
        vec2f( 1.0, -1.0),
        vec2f(-1.0,  1.0),
        vec2f(-1.0,  1.0),
        vec2f( 1.0, -1.0),
        vec2f( 1.0,  1.0)
    );

    let local = corners[vertex];

    // Each layer contains one ground and 24 trees.
    let layer = instance / (TREE_COUNT + 1u);
    let item = instance % (TREE_COUNT + 1u);

    let depth = f32(layer) / 2.0;
    let aspect = max(params.aspect, 0.1);

    let farColor = mix(
        vec3f(0.70, 0.79, 0.73),
        vec3f(0.22, 0.32, 0.26),
        params.darkMode
    );

    let nearColor = mix(
        vec3f(0.31, 0.46, 0.37),
        vec3f(0.07, 0.13, 0.09),
        params.darkMode
    );

    let color = mix(
        farColor,
        nearColor,
        depth
    );

    let ground = -0.42 - depth * 0.48;

    var out: VertexOut;

    // Draw the ground before the trees.
    if item == 0u {
        out.position = vec4f(
            local.x,
            local.y * 0.5 - 0.5,
            0.0,
            1.0
        );

        out.local = local;
        out.color = color;
        out.alpha = params.intro;
        out.kind = f32(layer) + 1.0;

        return out;
    }

    // Tree properties.
    let tree = item - 1u;
    let id = f32(instance);

    let randomX = hash(id + 1.0);
    let variation = hash(id + 17.0);

    let x = (
        (f32(tree) + randomX * 0.8)
        / f32(TREE_COUNT)
    ) * 2.2 - 1.1;

    let hill = sin(
        x * 3.0 + f32(layer) * 2.0
    ) * 0.04;

    let height = mix(0.24, 0.72, depth)
        * mix(0.65, 1.15, variation);

    let width = height * 0.23 / aspect;

    // Wind animation.
    let time = params.time * WIND_SPEED;

    let wind =
        sin(time + x * 3.0)
        + sin(time * 1.7 + id * 0.2) * 0.25;

    let normalizedHeight = local.y * 0.5 + 0.5;

    let sway = wind
        * WIND_STRENGTH
        * height
        * normalizedHeight
        * normalizedHeight
        / aspect;

    let center = vec2f(
        x,
        ground + hill + height * 0.5
    );

    let offset = vec2f(
        local.x * width * 1.4,
        local.y * height * 0.5
    );

    out.position = vec4f(
        center + offset + vec2f(sway, 0.0),
        0.0,
        1.0
    );

    out.local = local;
    out.color = color;
    out.alpha = params.intro;
    out.kind = 0.0;

    return out;
}

// Procedural pine foliage.
fn foliage(
    p: vec2f,
    top: f32,
    bottom: f32,
    width: f32
) -> f32 {
    let h = clamp(
        (top - p.y) / (top - bottom),
        0.0,
        1.0
    );

    let side = abs(p.x) - h * width;

    let dist = max(
        side,
        max(
            p.y - top,
            bottom - p.y
        )
    );

    return 1.0 - smoothstep(
        -0.015,
        0.015,
        dist
    );
}

@fragment
fn fs_main(
    in: VertexOut
) -> @location(0) vec4f {
    let p = in.local;

    // Ground silhouette.
    if in.kind > 0.5 {
        let layer = in.kind - 1.0;

        let hill = 0.16
            - layer * 0.48
            + sin(
                p.x * 3.0 + layer * 2.0
            ) * 0.08;

        let dist = p.y - hill;

        let alpha = (
            1.0 - smoothstep(
                -0.005,
                0.005,
                dist
            )
        ) * in.alpha;

        return vec4f(
            in.color * alpha,
            alpha
        );
    }

    // Tree trunk.
    let trunkDistance = max(
        abs(p.x) - 0.055,
        p.y - 0.65
    );

    let trunk = 1.0 - smoothstep(
        -0.015,
        0.015,
        trunkDistance
    );

    // Four layers of pine foliage.
    let crown1 = foliage(
        p, 0.98, 0.30, 0.40
    );

    let crown2 = foliage(
        p, 0.70, 0.02, 0.55
    );

    let crown3 = foliage(
        p, 0.42, -0.32, 0.72
    );

    let crown4 = foliage(
        p, 0.12, -0.65, 0.88
    );

    let leaves = max(
        max(crown1, crown2),
        max(crown3, crown4)
    );

    let color = mix(
        in.color * 0.65,
        in.color,
        leaves
    );

    let alpha = max(
        trunk,
        leaves
    ) * in.alpha;

    return vec4f(
        color * alpha,
        alpha
    );
}
