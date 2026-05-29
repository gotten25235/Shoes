(function () {
    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
        });
    }

    function palette(art) {
        return {
            body: esc(art.body || '#4f6f7a'),
            panel: esc(art.panel || '#d9e1e4'),
            accent: esc(art.accent || '#c64f36'),
            dark: esc(art.dark || '#20262d'),
            light: esc(art.light || '#f5f2e8'),
            glass: esc(art.glass || '#a8c8d8'),
            tire: esc(art.tire || '#181d22'),
            metal: esc(art.metal || '#b7c0c7')
        };
    }

    function svg(label, body) {
        return '<svg class="object-svg" viewBox="0 0 640 360" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' +
            '<ellipse cx="320" cy="306" rx="238" ry="28" fill="#111820" opacity="0.12"/>' +
            body +
            '</svg>';
    }

    function wheel(cx, cy, r, p) {
        return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + p.tire + '"/>' +
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.round(r * 0.58) + '" fill="' + p.metal + '"/>' +
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.round(r * 0.25) + '" fill="' + p.dark + '"/>';
    }

    function renderMotorcycle(item) {
        const art = item.art || {};
        const p = palette(art);
        const shape = art.shape || 'scooter';
        let body = wheel(198, 260, shape === 'scooter' ? 44 : 48, p) + wheel(464, 260, 48, p);
        body += '<path d="M198 260 L285 197 L378 213 L464 260" fill="none" stroke="' + p.dark + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>';
        body += '<path d="M280 199 L336 259 L229 259" fill="none" stroke="' + p.dark + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"/>';
        if (shape === 'scooter') {
            body += '<path d="M176 222 C206 171 258 144 334 151 C392 156 431 189 491 222 C463 240 231 245 169 232 C165 228 168 224 176 222 Z" fill="' + p.body + '"/>';
            body += '<path d="M305 158 C283 189 275 211 283 239 L228 239 C224 203 241 173 281 153 Z" fill="' + p.panel + '"/>';
            body += '<path d="M320 144 L385 144 C399 144 407 151 409 165 L318 167 Z" fill="' + p.dark + '"/>';
            body += '<path d="M454 190 L523 174" stroke="' + p.dark + '" stroke-width="8" stroke-linecap="round"/>';
        } else if (shape === 'sport') {
            body += '<path d="M171 223 C224 161 317 145 427 170 C470 180 511 205 536 232 C455 245 255 245 168 233 Z" fill="' + p.body + '"/>';
            body += '<path d="M303 160 L442 172 L376 223 L248 220 Z" fill="' + p.panel + '" opacity="0.9"/>';
            body += '<path d="M412 164 L476 151 L513 181 L438 178 Z" fill="' + p.glass + '" opacity="0.9"/>';
            body += '<path d="M517 182 L557 164" stroke="' + p.dark + '" stroke-width="8" stroke-linecap="round"/>';
        } else if (shape === 'adventure') {
            body += '<path d="M170 219 C224 167 328 148 439 181 C482 194 520 215 548 235 C456 247 253 245 166 233 Z" fill="' + p.body + '"/>';
            body += '<path d="M294 158 L393 166 L355 213 L245 216 Z" fill="' + p.panel + '"/>';
            body += '<path d="M438 145 L483 153 L471 190 L425 184 Z" fill="' + p.glass + '"/>';
            body += '<path d="M250 141 C289 129 344 129 392 142" stroke="' + p.dark + '" stroke-width="14" stroke-linecap="round"/>';
        } else {
            body += '<path d="M179 221 C229 172 312 154 408 178 C459 191 501 212 531 233 C449 244 248 244 171 233 Z" fill="' + p.body + '"/>';
            body += '<path d="M278 158 C331 146 382 154 423 179 L389 211 L258 213 Z" fill="' + p.panel + '"/>';
            body += '<path d="M257 145 C303 134 359 135 404 150" stroke="' + p.dark + '" stroke-width="13" stroke-linecap="round"/>';
            body += '<path d="M507 187 L551 171" stroke="' + p.dark + '" stroke-width="8" stroke-linecap="round"/>';
        }
        body += '<path d="M173 238 C258 251 431 251 540 239" stroke="' + p.accent + '" stroke-width="8" stroke-linecap="round" opacity="0.9"/>';
        return svg(item.group + ' ' + item.name, body);
    }

    function renderCar(item) {
        const art = item.art || {};
        const p = palette(art);
        const shape = art.shape || 'sedan';
        const tall = shape === 'suv' || shape === 'offroad';
        let body = wheel(190, 262, 42, p) + wheel(460, 262, 42, p);
        if (shape === 'coupe') {
            body += '<path d="M104 230 C166 170 254 142 363 155 C438 164 504 198 548 234 C524 250 139 251 92 237 C89 233 94 230 104 230 Z" fill="' + p.body + '"/>';
            body += '<path d="M238 166 C291 143 366 155 420 194 L216 195 C217 184 224 174 238 166 Z" fill="' + p.glass + '"/>';
        } else if (shape === 'hatch') {
            body += '<path d="M101 229 C159 178 231 153 331 158 C420 163 501 196 552 232 C523 250 142 251 91 237 C88 233 93 230 101 229 Z" fill="' + p.body + '"/>';
            body += '<path d="M232 168 L388 170 L446 200 L205 199 C207 187 216 176 232 168 Z" fill="' + p.glass + '"/>';
        } else if (shape === 'offroad') {
            body += '<path d="M93 221 C131 174 194 151 293 151 L452 161 C503 166 540 195 559 229 C528 250 133 253 84 237 C82 231 85 226 93 221 Z" fill="' + p.body + '"/>';
            body += '<path d="M210 163 L388 163 L435 199 L184 199 C188 181 197 169 210 163 Z" fill="' + p.glass + '"/>';
            body += '<path d="M126 207 L544 207" stroke="' + p.dark + '" stroke-width="12" opacity="0.45"/>';
        } else if (tall) {
            body += '<path d="M94 223 C143 173 203 151 309 151 L431 159 C495 166 540 196 562 232 C532 251 135 252 84 237 C82 231 87 226 94 223 Z" fill="' + p.body + '"/>';
            body += '<path d="M217 163 L403 163 L456 199 L190 199 C194 181 202 169 217 163 Z" fill="' + p.glass + '"/>';
        } else {
            body += '<path d="M99 231 C155 184 224 160 334 163 C430 166 501 197 554 233 C525 250 141 251 90 237 C87 233 92 230 99 231 Z" fill="' + p.body + '"/>';
            body += '<path d="M225 172 L392 174 L444 201 L200 200 C204 188 212 178 225 172 Z" fill="' + p.glass + '"/>';
        }
        body += '<path d="M126 235 C223 247 432 247 542 236" stroke="' + p.panel + '" stroke-width="14" stroke-linecap="round"/>';
        body += '<path d="M146 214 L187 214" stroke="' + p.light + '" stroke-width="8" stroke-linecap="round"/>';
        body += '<path d="M496 218 L536 218" stroke="' + p.accent + '" stroke-width="8" stroke-linecap="round"/>';
        body += '<path d="M312 173 L312 201" stroke="#fff" stroke-width="4" opacity="0.55"/>';
        return svg(item.group + ' ' + item.name, body);
    }

    function renderBag(item) {
        const art = item.art || {};
        const p = palette(art);
        const shape = art.shape || 'tote';
        let body = '';
        if (shape === 'saddle') {
            body += '<path d="M178 133 C272 96 419 117 476 197 C495 224 486 264 451 278 C385 306 221 295 166 255 C127 226 132 158 178 133 Z" fill="' + p.body + '"/>';
            body += '<path d="M183 169 C258 143 383 153 451 204" fill="none" stroke="' + p.panel + '" stroke-width="16" opacity="0.85"/>';
        } else if (shape === 'flap') {
            body += '<rect x="150" y="133" width="340" height="172" rx="28" fill="' + p.body + '"/>';
            body += '<path d="M155 158 C232 215 402 216 486 158 L486 227 C394 260 244 259 155 227 Z" fill="' + p.panel + '"/>';
        } else if (shape === 'hobo') {
            body += '<path d="M177 164 C202 105 438 105 464 164 C493 230 460 299 388 306 L248 306 C176 299 147 230 177 164 Z" fill="' + p.body + '"/>';
            body += '<path d="M232 151 C249 111 389 111 407 151" fill="none" stroke="' + p.dark + '" stroke-width="16" stroke-linecap="round"/>';
        } else if (shape === 'trunk') {
            body += '<rect x="158" y="118" width="324" height="190" rx="18" fill="' + p.body + '"/>';
            body += '<path d="M196 118 L196 308 M444 118 L444 308" stroke="' + p.panel + '" stroke-width="16"/>';
        } else {
            body += '<rect x="160" y="142" width="320" height="166" rx="22" fill="' + p.body + '"/>';
            body += '<path d="M226 148 C231 91 409 91 414 148" fill="none" stroke="' + p.dark + '" stroke-width="16" stroke-linecap="round"/>';
            if (shape === 'bucket') body += '<path d="M179 143 L461 143 L430 308 L210 308 Z" fill="' + p.body + '"/>';
        }
        if (art.quilted) {
            for (let i = -2; i < 8; i++) body += '<path d="M' + (150 + i * 54) + ' 126 L' + (282 + i * 54) + ' 309" stroke="#fff" stroke-width="4" opacity="0.32"/>';
            for (let i = -1; i < 8; i++) body += '<path d="M' + (480 - i * 54) + ' 126 L' + (348 - i * 54) + ' 309" stroke="#fff" stroke-width="4" opacity="0.32"/>';
        }
        if (art.pattern === 'dots') {
            for (let y = 160; y < 292; y += 30) {
                for (let x = 190; x < 462; x += 38) {
                    body += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + p.light + '" opacity="0.5"/>';
                }
            }
        }
        body += '<rect x="297" y="211" width="46" height="34" rx="8" fill="' + p.accent + '" opacity="0.95"/>';
        body += '<path d="M174 184 C252 218 390 218 468 184" stroke="' + p.light + '" stroke-width="5" fill="none" opacity="0.5"/>';
        return svg(item.group + ' ' + item.name, body);
    }

    function renderCamera(item) {
        const art = item.art || {};
        const p = palette(art);
        const scene = art.scene || 'day';
        let body = '<rect x="196" y="55" width="248" height="286" rx="36" fill="' + p.dark + '"/>';
        body += '<rect x="211" y="84" width="218" height="224" rx="20" fill="' + p.body + '"/>';
        body += '<circle cx="320" cy="323" r="8" fill="' + p.metal + '"/>';
        body += '<rect x="250" y="102" width="140" height="186" rx="14" fill="' + p.light + '"/>';
        body += '<path d="M250 242 C286 209 316 218 344 241 C366 214 391 202 390 288 L250 288 Z" fill="' + p.panel + '"/>';
        if (scene === 'night') {
            body += '<rect x="250" y="102" width="140" height="186" rx="14" fill="#17212b"/>';
            body += '<path d="M332 130 C303 143 305 187 338 199 C304 204 280 180 283 151 C285 127 306 111 332 130 Z" fill="#f1d27a"/>';
            body += '<circle cx="278" cy="132" r="4" fill="#fff"/><circle cx="367" cy="171" r="3" fill="#fff"/><circle cx="309" cy="218" r="3" fill="#fff"/>';
        } else if (scene === 'portrait') {
            body += '<circle cx="320" cy="154" r="31" fill="' + p.accent + '"/>';
            body += '<path d="M270 255 C283 209 357 209 370 255 Z" fill="' + p.accent + '"/>';
        } else if (scene === 'motion') {
            body += '<path d="M279 180 H356" stroke="' + p.accent + '" stroke-width="12" stroke-linecap="round"/>';
            body += '<path d="M265 213 H384" stroke="' + p.accent + '" stroke-width="10" stroke-linecap="round" opacity="0.7"/>';
            body += '<circle cx="331" cy="162" r="22" fill="' + p.panel + '"/>';
        } else if (scene === 'product') {
            body += '<rect x="286" y="151" width="68" height="76" rx="10" fill="' + p.accent + '"/>';
            body += '<path d="M269 239 H371" stroke="' + p.panel + '" stroke-width="12" stroke-linecap="round"/>';
        } else if (scene === 'document') {
            body += '<rect x="282" y="130" width="76" height="118" rx="4" fill="#fff" stroke="' + p.panel + '" stroke-width="6"/>';
            body += '<path d="M296 158 H344 M296 182 H344 M296 206 H331" stroke="' + p.dark + '" stroke-width="5" stroke-linecap="round" opacity="0.55"/>';
        } else {
            body += '<circle cx="346" cy="134" r="22" fill="#f5c15f"/>';
            body += '<path d="M250 242 C285 207 318 216 344 241 C366 215 390 205 390 288 L250 288 Z" fill="' + p.panel + '"/>';
        }
        body += '<rect x="464" y="125" width="72" height="126" rx="16" fill="#fff" stroke="' + p.metal + '" stroke-width="6"/>';
        body += '<text x="500" y="160" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="' + p.dark + '">' + esc(art.badge || 'AUTO') + '</text>';
        body += '<path d="M482 190 H518 M482 214 H518" stroke="' + p.accent + '" stroke-width="8" stroke-linecap="round"/>';
        return svg(item.group + ' ' + item.name, body);
    }

    function renderBeauty(item) {
        const art = item.art || {};
        const p = palette(art);
        const shape = art.shape || 'bottle';
        const label = esc(art.badge || item.name);
        let body = '';

        if (shape === 'lipstick') {
            body += '<rect x="246" y="162" width="148" height="126" rx="18" fill="' + p.body + '"/>';
            body += '<rect x="266" y="126" width="108" height="48" rx="12" fill="' + p.metal + '"/>';
            body += '<path d="M288 126 L352 126 L340 74 C334 52 306 52 300 74 Z" fill="' + p.accent + '"/>';
            body += '<rect x="276" y="190" width="88" height="62" rx="12" fill="' + p.dark + '" opacity="0.82"/>';
        } else if (shape === 'compact') {
            body += '<ellipse cx="320" cy="215" rx="156" ry="84" fill="' + p.body + '"/>';
            body += '<ellipse cx="320" cy="203" rx="138" ry="68" fill="' + p.panel + '"/>';
            body += '<ellipse cx="320" cy="194" rx="92" ry="43" fill="' + p.light + '" opacity="0.78"/>';
            body += '<path d="M195 215 C246 245 394 245 445 215" stroke="' + p.dark + '" stroke-width="9" fill="none" opacity="0.3"/>';
        } else if (shape === 'palette') {
            body += '<rect x="170" y="126" width="300" height="168" rx="22" fill="' + p.body + '"/>';
            body += '<rect x="190" y="146" width="260" height="128" rx="16" fill="' + p.panel + '"/>';
            for (let row = 0; row < 2; row++) {
                for (let col = 0; col < 4; col++) {
                    const colors = [p.accent, p.light, p.glass, p.metal];
                    body += '<circle cx="' + (234 + col * 58) + '" cy="' + (180 + row * 55) + '" r="20" fill="' + colors[(row + col) % colors.length] + '"/>';
                }
            }
        } else if (shape === 'jar') {
            body += '<rect x="226" y="104" width="188" height="46" rx="14" fill="' + p.metal + '"/>';
            body += '<path d="M214 153 H426 L402 288 H238 Z" fill="' + p.body + '"/>';
            body += '<path d="M238 177 H402 L388 260 H252 Z" fill="' + p.panel + '" opacity="0.82"/>';
            body += '<path d="M237 153 C273 170 367 170 403 153" stroke="' + p.light + '" stroke-width="8" fill="none" opacity="0.52"/>';
        } else if (shape === 'dropper') {
            body += '<rect x="288" y="63" width="64" height="54" rx="20" fill="' + p.dark + '"/>';
            body += '<rect x="300" y="111" width="40" height="58" rx="10" fill="' + p.metal + '"/>';
            body += '<path d="M252 154 H388 L370 292 H270 Z" fill="' + p.body + '"/>';
            body += '<path d="M275 174 H365 L352 254 H288 Z" fill="' + p.panel + '" opacity="0.82"/>';
        } else if (shape === 'tube') {
            body += '<path d="M232 95 H408 L382 286 H258 Z" fill="' + p.body + '"/>';
            body += '<rect x="253" y="271" width="134" height="32" rx="8" fill="' + p.dark + '"/>';
            body += '<path d="M258 129 H382 L370 230 H270 Z" fill="' + p.panel + '" opacity="0.82"/>';
        } else if (shape === 'cushion') {
            body += '<rect x="186" y="123" width="268" height="170" rx="42" fill="' + p.body + '"/>';
            body += '<rect x="213" y="147" width="214" height="122" rx="34" fill="' + p.panel + '"/>';
            body += '<circle cx="320" cy="208" r="47" fill="' + p.light + '" opacity="0.8"/>';
        } else {
            body += '<rect x="276" y="70" width="88" height="46" rx="12" fill="' + p.metal + '"/>';
            body += '<rect x="294" y="38" width="52" height="44" rx="12" fill="' + p.dark + '"/>';
            body += '<path d="M218 125 C250 100 390 100 422 125 L398 292 H242 Z" fill="' + p.body + '"/>';
            body += '<path d="M253 151 C284 133 356 133 387 151 L372 256 H268 Z" fill="' + p.panel + '" opacity="0.85"/>';
            body += '<path d="M248 127 C284 147 356 147 392 127" stroke="' + p.light + '" stroke-width="7" fill="none" opacity="0.45"/>';
        }

        body += '<rect x="250" y="226" width="140" height="38" rx="19" fill="' + p.dark + '" opacity="0.82"/>';
        body += '<text x="320" y="251" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="' + p.light + '">' + label + '</text>';
        body += '<circle cx="446" cy="121" r="18" fill="' + p.accent + '" opacity="0.28"/>';
        body += '<circle cx="190" cy="238" r="13" fill="' + p.accent + '" opacity="0.22"/>';
        return svg(item.group + ' ' + item.name, body);
    }

    function renderCharacter(item) {
        const art = item.art || {};
        const p = palette(art);
        const shape = art.shape || 'round';
        const mood = art.mood || 'neutral';
        const badge = esc(art.badge || '');
        let body = '';

        if (shape === 'story') {
            body += '<rect x="142" y="92" width="356" height="210" rx="26" fill="' + p.body + '"/>';
            body += '<path d="M178 132 H462 M178 174 H426 M178 216 H390" stroke="' + p.light + '" stroke-width="14" stroke-linecap="round" opacity="0.72"/>';
            body += '<circle cx="450" cy="240" r="36" fill="' + p.accent + '"/>';
            body += '<path d="M430 240 H470 M450 220 V260" stroke="' + p.light + '" stroke-width="8" stroke-linecap="round"/>';
            body += '<path d="M157 286 C230 304 403 304 487 286" stroke="' + p.dark + '" stroke-width="8" stroke-linecap="round" opacity="0.16"/>';
        } else if (shape === 'armor') {
            body += '<path d="M232 128 C232 82 408 82 408 128 L438 277 C394 302 246 302 202 277 Z" fill="' + p.metal + '"/>';
            body += '<rect x="232" y="115" width="176" height="80" rx="28" fill="' + p.body + '"/>';
            body += '<path d="M236 167 H404" stroke="' + p.dark + '" stroke-width="12" stroke-linecap="round"/>';
            body += '<path d="M252 220 H388" stroke="' + p.accent + '" stroke-width="16" stroke-linecap="round"/>';
        } else if (shape === 'small') {
            body += '<circle cx="266" cy="116" r="40" fill="' + p.body + '"/><circle cx="374" cy="116" r="40" fill="' + p.body + '"/>';
            body += '<ellipse cx="320" cy="198" rx="128" ry="112" fill="' + p.body + '"/>';
            body += '<ellipse cx="320" cy="286" rx="118" ry="28" fill="' + p.panel + '" opacity="0.58"/>';
        } else if (shape === 'rabbit') {
            body += '<path d="M270 134 C236 66 248 38 282 91 C295 114 300 134 300 151 Z" fill="' + p.body + '"/>';
            body += '<path d="M370 134 C404 66 392 38 358 91 C345 114 340 134 340 151 Z" fill="' + p.body + '"/>';
            body += '<ellipse cx="320" cy="203" rx="122" ry="106" fill="' + p.body + '"/>';
        } else if (shape === 'cat') {
            body += '<path d="M238 138 L273 71 L309 134 Z" fill="' + p.body + '"/>';
            body += '<path d="M402 138 L367 71 L331 134 Z" fill="' + p.body + '"/>';
            body += '<ellipse cx="320" cy="203" rx="126" ry="104" fill="' + p.body + '"/>';
        } else if (shape === 'flying') {
            body += '<path d="M178 193 C229 132 285 118 320 154 C355 118 411 132 462 193 C430 260 368 292 320 267 C272 292 210 260 178 193 Z" fill="' + p.body + '"/>';
            body += '<path d="M205 188 C241 178 270 184 291 205 M435 188 C399 178 370 184 349 205" stroke="' + p.panel + '" stroke-width="16" stroke-linecap="round"/>';
        } else {
            body += '<circle cx="255" cy="126" r="40" fill="' + p.body + '"/><circle cx="385" cy="126" r="40" fill="' + p.body + '"/>';
            body += '<ellipse cx="320" cy="206" rx="130" ry="108" fill="' + p.body + '"/>';
        }

        if (shape !== 'story' && shape !== 'armor') {
            const eyeY = shape === 'flying' ? 205 : 196;
            body += '<circle cx="282" cy="' + eyeY + '" r="10" fill="' + p.dark + '"/>';
            body += '<circle cx="358" cy="' + eyeY + '" r="10" fill="' + p.dark + '"/>';
            if (mood === 'happy') {
                body += '<path d="M296 ' + (eyeY + 32) + ' C314 ' + (eyeY + 48) + ' 338 ' + (eyeY + 48) + ' 356 ' + (eyeY + 32) + '" stroke="' + p.dark + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
            } else if (mood === 'worried') {
                body += '<path d="M300 ' + (eyeY + 38) + ' C319 ' + (eyeY + 24) + ' 339 ' + (eyeY + 24) + ' 358 ' + (eyeY + 38) + '" stroke="' + p.dark + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
            } else {
                body += '<path d="M306 ' + (eyeY + 34) + ' H344" stroke="' + p.dark + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
            }
            body += '<circle cx="244" cy="' + (eyeY + 23) + '" r="15" fill="' + p.accent + '" opacity="0.26"/>';
            body += '<circle cx="396" cy="' + (eyeY + 23) + '" r="15" fill="' + p.accent + '" opacity="0.26"/>';
        }

        if (badge) {
            body += '<rect x="236" y="286" width="168" height="34" rx="17" fill="' + p.dark + '" opacity="0.82"/>';
            body += '<text x="320" y="310" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="' + p.light + '">' + badge + '</text>';
        }
        return svg(item.group + ' ' + item.name, body);
    }

    function render(item, project) {
        const type = (item.art && item.art.type) || project.visualType || 'car';
        if (type === 'motorcycle') return renderMotorcycle(item);
        if (type === 'bag') return renderBag(item);
        if (type === 'camera') return renderCamera(item);
        if (type === 'beauty') return renderBeauty(item);
        if (type === 'character') return renderCharacter(item);
        return renderCar(item);
    }

    window.TemplateArt = { render: render };
})();
