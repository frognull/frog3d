function solarScene() {
    var sun = {
        name: '太阳',
        radius: 80
    };

    var planets = [
        { name: '水星', orbit: 120, radius: 6, color: '#8c7e6d', speed: 4.15, initAngle: 0.8, inclination: 7.0, ascendingNode: 0.84 },
        { name: '金星', orbit: 180, radius: 10, color: '#e8c56d', speed: 1.63, initAngle: 2.4, inclination: 3.4, ascendingNode: 1.34 },
        { name: '地球', orbit: 260, radius: 12, color: '#2979ff', speed: 1.0, initAngle: 4.2, inclination: 0, ascendingNode: 0 },
        { name: '火星', orbit: 340, radius: 8, color: '#d84315', speed: 0.53, initAngle: 1.1, inclination: 1.85, ascendingNode: 0.87 },
        { name: '木星', orbit: 460, radius: 36, color: '#d4a76a', speed: 0.084, initAngle: 3.7, inclination: 1.3, ascendingNode: 1.75,
            hasRing: true,
            rings: [
                { offset: 0.25, width: 3, color: 'rgba(153,153,153,0.3)' }
            ]
        },
        { name: '土星', orbit: 590, radius: 28, color: '#f0d890', speed: 0.034, initAngle: 5.5, hasRing: true, inclination: 2.49, ascendingNode: 1.98, 
            rings: [
                { offset: 0.25, width: 3, color: 'rgba(220,200,150,0.55)' },
                { offset: 0.45, width: 3, color: 'rgba(200,180,130,0.55)' },
                { offset: 0.70, width: 4, color: 'rgba(240,220,170,0.55)' },
                { offset: 1.00, width: 2, color: 'rgba(60,50,40,0.7)' },
                { offset: 1.20, width: 5, color: 'rgba(210,190,140,0.55)' },
                { offset: 1.50, width: 3, color: 'rgba(180,160,110,0.55)' }
            ]
         },
        { name: '天王星', orbit: 710, radius: 20, color: '#80deea', speed: 0.012, initAngle: 0.3, inclination: 0.77, ascendingNode: 1.29,
            hasRing: true,
            rings: [
                { offset: 0.25, width: 3, color: 'rgba(18, 54, 175, 0.3)' }
            ]
         },
        { name: '海王星', orbit: 830, radius: 18, color: '#1565c0', speed: 0.006, initAngle: 2.9, inclination: 1.77, ascendingNode: 2.30,
            hasRing: true,
            rings: [
                { offset: 0.25, width: 3, color: 'rgba(18, 54, 175, 0.3)' }
            ]
         }
    ];

    var moon = {
        name: '月球',
        orbitRadius: 30,
        radius: 3,
        color: '#bdbdbd',
        speed: 13.37,
        inclination: 5.14,
        ascendingNode: 1.05
    };

    var dwarfPlanets = [
        { name: '冥王星', orbit: 960, radius: 6, color: '#b0a090', speed: 0.004, initAngle: 4.1, inclination: 17.16, ascendingNode: 2.01, eccentricity: 0.248 },
        { name: '谷神星', orbit: 410, radius: 4, color: '#a8a8a8', speed: 0.22, initAngle: 1.8, inclination: 10.6, ascendingNode: 1.21, eccentricity: 0.076 },
        { name: '阋神星', orbit: 1180, radius: 6, color: '#cccccc', speed: 0.0028, initAngle: 2.7, inclination: 44.0, ascendingNode: 0.60, eccentricity: 0.440 },
        { name: '鸟神星', orbit: 1080, radius: 5, color: '#d4b896', speed: 0.0032, initAngle: 0.9, inclination: 29.0, ascendingNode: 1.80, eccentricity: 0.160 },
        { name: '妊神星', orbit: 1020, radius: 5, color: '#c8b8a8', speed: 0.0037, initAngle: 3.3, inclination: 28.2, ascendingNode: 3.86, eccentricity: 0.191 },
        { name: '塞德娜', orbit: 1400, radius: 5, color: '#8a5a4a', speed: 0.0018, initAngle: 5.2, inclination: 11.9, ascendingNode: 4.78, eccentricity: 0.855 }
    ];

    // 小行星带（火星与木星之间，轨道 380-420）
    var ASTEROID_COUNT = 240;
    var asteroidBelt = [];
    (function buildBelt() {
        for (var i = 0; i < ASTEROID_COUNT; i++) {
            var r = 380 + Math.random() * 40;
            var a0 = Math.random() * Math.PI * 2;
            var inc = (Math.random() - 0.5) * 28;       // 倾角 ±14°
            var node = Math.random() * Math.PI * 2;
            var spd = Math.pow(260 / r, 1.5);            // 开普勒速度近似
            var size = 0.5 + Math.random() * 1.8;
            var hue = Math.random() > 0.5 ? '#8a8a8a' : (Math.random() > 0.5 ? '#a89a78' : '#6a6a6a');
            asteroidBelt.push({
                orbit: r,
                angle: a0,
                inclination: inc,
                ascendingNode: node,
                speed: spd,
                size: size,
                color: hue
            });
        }
    })();

    var ORBIT_PTS = 128;
    var ANIM_SPEED = 0.15;

    function lighten(hex, n) {
        var c = parseInt(hex.replace('#', ''), 16);
        var r = Math.max(0, Math.min(255, ((c >> 16) & 255) + n));
        var g = Math.max(0, Math.min(255, ((c >> 8) & 255) + n));
        var b = Math.max(0, Math.min(255, (c & 255) + n));
        return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
    }

    function drawSaturnRings(ctx, cx, cy, s, planetR, tilt, rings, drawFront) {
        for (var i = 0; i < rings.length; i++) {
            var ring = rings[i];
            var rx = planetR * (1 + ring.offset);
            var ry = rx * tilt;
            
            ctx.save();
            
            // Clip to top half (back) or bottom half (front)
            ctx.beginPath();
            if (drawFront) {
                ctx.rect(0, cy, s, s);
            } else {
                ctx.rect(0, 0, s, cy);
            }
            ctx.clip();
            
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            
            ctx.strokeStyle = ring.color;
            ctx.lineWidth = ring.width;
            ctx.stroke();
            
            ctx.restore();
        }
    }

    function makeCircleImg(r, color, opts) {
        opts = opts || {};
        var pad = opts.pad || 0;
        var half = r + pad;
        var s = half * 2;
        var c = document.createElement('canvas');
        c.width = s; c.height = s;
        var ctx = c.getContext('2d');
        var cx = half, cy = half;

        if (opts.glow) {
            var glowR = opts.glowR || (r + r * 0.6);
            var grd = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, glowR);
            grd.addColorStop(0, opts.glowInner || '#ffffff');
            grd.addColorStop(0.15, opts.glowMid || color);
            grd.addColorStop(0.5, opts.glowFade || 'rgba(255,140,0,0.15)');
            grd.addColorStop(1, 'rgba(255,60,0,0)');
            ctx.beginPath(); ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
            ctx.fillStyle = grd; ctx.fill();
        }

        if (opts.atmo) {
            ctx.beginPath(); ctx.arc(cx, cy, r + opts.atmo, 0, Math.PI * 2);
            ctx.strokeStyle = opts.atmoColor || 'rgba(100,180,255,0.45)';
            ctx.lineWidth = opts.atmoWidth || 2;
            ctx.stroke();
        }

        if (opts.ring) {
            var tilt = opts.ringTilt || 0.35;
            var rings = opts.rings;
            // Draw back half of rings (behind planet)
            drawSaturnRings(ctx, cx, cy, s, r, tilt, rings, false);
        }

        // Draw planet body
        var g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.04, cx, cy, r);
        g.addColorStop(0, opts.highlight || lighten(color, 70));
        g.addColorStop(0.65, color);
        g.addColorStop(1, lighten(color, -40));
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        if (opts.ring) {
            // Draw front half of rings (in front of planet)
            drawSaturnRings(ctx, cx, cy, s, r, tilt, rings, true);
        }

        return c.toDataURL();
    }

    function makeLabelImg(text) {
        var c = document.createElement('canvas');
        c.width = 160; c.height = 40;
        var ctx = c.getContext('2d');
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.fillText(text, 80, 20);
        return c.toDataURL();
    }

    function makeStarfield(count) {
        var stars = [];
        count = count || 800;
        for (var i = 0; i < count; i++) {
            stars.push({
                x: Math.random(),
                y: Math.random(),
                r: Math.random() * 1.6 + 0.3,
                a: Math.random() * 0.6 + 0.3,
                hue: Math.random() > 0.85
                    ? (Math.random() > 0.5 ? '180,210,255' : '255,220,170')
                    : '255,255,255',
                phase: Math.random() * Math.PI * 2
            });
        }
        return stars;
    }

    function drawStars(stars, ctx, w, h, t) {
        for (var i = 0; i < stars.length; i++) {
            var s = stars[i];
            var flicker = s.phase ? (0.75 + 0.25 * Math.sin(t * 0.003 + s.phase)) : 1;
            ctx.globalAlpha = s.a * flicker;
            ctx.fillStyle = 'rgb(' + s.hue + ')';
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function DEG2RAD(d) { return d * Math.PI / 180; }

    function orbitPosition3D(theta, radius, inclination, ascendingNode) {
        var inc = DEG2RAD(inclination);
        var omega = ascendingNode;
        var cosT = Math.cos(theta);
        var sinT = Math.sin(theta);
        var cosO = Math.cos(omega);
        var sinO = Math.sin(omega);
        var cosI = Math.cos(inc);
        var sinI = Math.sin(inc);
        return {
            x: radius * (cosT * cosO - sinT * cosI * sinO),
            y: radius * (cosT * sinO + sinT * cosI * cosO),
            z: radius * sinT * sinI
        };
    }

    function createSolarTick(handle3d, state) {
        const stars = makeStarfield(900);
        handle3d.onBeforeRender(function(ctx, w, h) {
            drawStars(stars, ctx, w, h, performance.now());
        });

        var sunImg = makeCircleImg(sun.radius, '#ffcc00', {
            pad: 85,
            glow: true,
            glowR: 105,
            glowInner: '#fffde7',
            glowMid: 'rgba(255,180,0,0.45)',
            glowFade: 'rgba(255,120,0,0.08)',
            highlight: '#ffffff'
        });
        var sunLabelImg = makeLabelImg(sun.name);
        var moonImg = makeCircleImg(moon.radius, moon.color);
        var moonLabelImg = makeLabelImg(moon.name);

        var planetImgs = planets.map(function(p) {
            var opts = { pad: 4, highlight: lighten(p.color, 70) };
            if (p.hasRing) {
                opts.ring = true;
                opts.ringTilt = 0.35;
                opts.rings = p.rings;
                opts.pad = 50;
            }
            return {
                img: makeCircleImg(p.radius, p.color, opts),
                labelImg: makeLabelImg(p.name),
                angle: p.initAngle
            };
        });

        var dwarfImgs = dwarfPlanets.map(function(p) {
            return {
                img: makeCircleImg(p.radius, p.color, { pad: 3, highlight: lighten(p.color, 50) }),
                labelImg: makeLabelImg(p.name),
                angle: p.initAngle
            };
        });

        // 小行星带点纹理（小点图，带柔和边缘）
        var asteroidImg = (function() {
            var c = document.createElement('canvas');
            c.width = 8; c.height = 8;
            var ctx = c.getContext('2d');
            var g = ctx.createRadialGradient(4, 4, 0, 4, 4, 4);
            g.addColorStop(0, 'rgba(255,255,255,1)');
            g.addColorStop(0.5, 'rgba(220,210,180,0.8)');
            g.addColorStop(1, 'rgba(220,210,180,0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 8, 8);
            return c.toDataURL();
        })();

        // 注册 afterRender 回调，直接在 canvas 上绘制小行星（避免 batchDrawImage 图像加载问题）
        handle3d.onAfterRender(function(ctx/*, w, h*/) {
            var s = handle3d.worldToScreen;
            var scale = handle3d.getScale();
            ctx.globalAlpha = 0.7;
            for (var k = 0; k < asteroidBelt.length; k++) {
                var ast = asteroidBelt[k];
                var pos = orbitPosition3D(ast.angle, ast.orbit, ast.inclination, ast.ascendingNode);
                var sp = s(pos.x, pos.y, pos.z);
                var r = Math.max(0.6, ast.size * scale * 0.4);
                ctx.fillStyle = ast.color;
                ctx.beginPath();
                ctx.arc(sp[0], sp[1], r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        });

        var orbitPaths = planets.map(function(p) {
            var path = [];
            for (var i = 0; i <= ORBIT_PTS; i++) {
                var a = (i / ORBIT_PTS) * Math.PI * 2;
                var pos = orbitPosition3D(a, p.orbit, p.inclination || 0, p.ascendingNode || 0);
                path.push([pos.x, pos.y, pos.z]);
            }
            return path;
        });

        var dwarfOrbitPaths = dwarfPlanets.map(function(p) {
            var path = [];
            var e = p.eccentricity || 0;
            for (var i = 0; i <= ORBIT_PTS; i++) {
                var a = (i / ORBIT_PTS) * Math.PI * 2;
                var r = p.orbit * (1 - e * e) / (1 + e * Math.cos(a));
                var cosT = Math.cos(a);
                var sinT = Math.sin(a);
                var cosO = Math.cos(p.ascendingNode);
                var sinO = Math.sin(p.ascendingNode);
                var cosI = Math.cos(DEG2RAD(p.inclination));
                var sinI = Math.sin(DEG2RAD(p.inclination));
                var x = r * (cosT * cosO - sinT * cosI * sinO);
                var y = r * (cosT * sinO + sinT * cosI * cosO);
                var z = r * sinT * sinI;
                path.push([x, y, z]);
            }
            return path;
        });

        var moonOrbitPath = [];
        for (var mi = 0; mi <= 64; mi++) {
            var ma = (mi / 64) * Math.PI * 2;
            moonOrbitPath.push(orbitPosition3D(ma, moon.orbitRadius, moon.inclination, moon.ascendingNode));
        }

        var moonAngle = 0;
        var lastTime = performance.now();
        var firstFrame = true;

        return function() {
            var now = performance.now();
            var dt = (now - lastTime) / 1000;
            lastTime = now;
            if (dt > 0.1) dt = 0.1;

            var i, a, p, pos;

            handle3d.clearContent();

            for (i = 0; i < orbitPaths.length; i++) {
                handle3d.drawPath(orbitPaths[i], {
                    width: 1,
                    strokeStyle: 'rgba(255,255,255,0.18)'
                });
            }

            // 矮行星轨道（虚线）
            for (i = 0; i < dwarfOrbitPaths.length; i++) {
                handle3d.drawPath(dwarfOrbitPaths[i], {
                    width: 1,
                    strokeStyle: 'rgba(180,150,100,0.14)'
                });
            }

            handle3d.drawImage([0, 0, 0], sunImg, 'center', 'center', 1.0);
            if (state.labelsVisible) {
                handle3d.drawImage([0, 0, 0], sunLabelImg, 'center', 'top', 0.25);
            }

            if (!state.paused) {
                for (i = 0; i < asteroidBelt.length; i++) {
                    asteroidBelt[i].angle += asteroidBelt[i].speed * ANIM_SPEED * dt;
                }
            }

            for (i = 0; i < planets.length; i++) {
                p = planets[i];
                if (!state.paused) {
                    planetImgs[i].angle += p.speed * ANIM_SPEED * dt;
                }
                a = planetImgs[i].angle;
                pos = orbitPosition3D(a, p.orbit, p.inclination || 0, p.ascendingNode || 0);

                var imgScale = p.hasRing ? 0.5 : 0.6;
                handle3d.drawImage([pos.x, pos.y, pos.z], planetImgs[i].img, 'center', 'center', imgScale);
                if (state.labelsVisible) {
                    handle3d.drawImage([pos.x, pos.y + 5, pos.z], planetImgs[i].labelImg, 'center', 'top', 0.25);
                }

                if (i === 2) {
                    if (!state.paused) {
                        moonAngle += moon.speed * ANIM_SPEED * dt;
                    }
                    var moonRel = orbitPosition3D(moonAngle, moon.orbitRadius, moon.inclination, moon.ascendingNode);
                    var mx = pos.x + moonRel.x;
                    var my = pos.y + moonRel.y;
                    var mz = pos.z + moonRel.z;
                    handle3d.drawImage([mx, my, mz], moonImg, 'center', 'center', 0.6);
                    if (state.labelsVisible) {
                        handle3d.drawImage([mx, my + 5, mz], moonLabelImg, 'center', 'top', 0.18);
                    }

                    var moonOrbitShifted = [];
                    for (var j = 0; j <= 64; j++) {
                        var mo = moonOrbitPath[j];
                        moonOrbitShifted.push([pos.x + mo.x, pos.y + mo.y, pos.z + mo.z]);
                    }
                    handle3d.drawPath(moonOrbitShifted, {
                        width: 1,
                        strokeStyle: 'rgba(255,255,255,0.08)'
                    });
                }
            }

            // 矮行星渲染
            for (i = 0; i < dwarfPlanets.length; i++) {
                var dp = dwarfPlanets[i];
                if (!state.paused) {
                    dwarfImgs[i].angle += dp.speed * ANIM_SPEED * dt;
                }
                var dAngle = dwarfImgs[i].angle;
                var dE = dp.eccentricity || 0;
                var dR = dp.orbit * (1 - dE * dE) / (1 + dE * Math.cos(dAngle));
                var dPos = orbitPosition3D(dAngle, dR, dp.inclination, dp.ascendingNode);
                handle3d.drawImage([dPos.x, dPos.y, dPos.z], dwarfImgs[i].img, 'center', 'center', 0.5);
                if (state.labelsVisible) {
                    handle3d.drawImage([dPos.x, dPos.y + 5, dPos.z], dwarfImgs[i].labelImg, 'center', 'top', 0.20);
                }
            }

            if (firstFrame) {
                firstFrame = false;
                handle3d.positionAdapt();
            }
        };
    }

    var handler = {
        _state: { labelsVisible: true, paused: false }
    };

    handler.init = function(handle3d) {
        var tickFn = createSolarTick(handle3d, handler._state);
        handle3d.onTick(tickFn);
    };

    handler.destroy = function(handle3d) {
        handle3d.offTick();
        handle3d.offBeforeRender();
        handle3d.offAfterRender();
    };

    handler.setLabelsVisible = function(v) { this._state.labelsVisible = v; };
    handler.setPaused = function(v) { this._state.paused = v; };

    return handler;
}
