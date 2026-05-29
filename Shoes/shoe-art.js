(function () {
    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
        });
    }

    function solePath(shape) {
        if (shape === 'runner' || shape === 'retro-runner' || shape === 'tech-runner' || shape === 'runner-knit' || shape === 'trail-runner') {
            return 'M108 238 C190 252 378 251 526 238 C555 236 574 247 570 264 C566 283 533 292 470 291 L170 289 C116 287 84 276 82 258 C80 245 90 239 108 238 Z';
        }
        if (shape === 'max-cushion') {
            return 'M92 230 C204 250 430 249 558 227 C585 224 598 238 588 261 C578 285 524 301 430 300 L158 294 C96 290 66 276 70 256 C73 242 80 234 92 230 Z';
        }
        if (shape === 'boot') {
            return 'M100 234 C193 248 418 249 548 236 C570 235 585 245 582 262 C578 283 545 293 480 293 L142 289 C91 286 68 274 72 258 C76 242 84 235 100 234 Z';
        }
        if (shape === 'sandal') {
            return 'M112 230 C215 248 414 247 542 228 C564 226 578 238 572 256 C566 277 520 287 430 286 L166 281 C105 277 77 264 83 247 C87 236 96 231 112 230 Z';
        }
        if (shape === 'clog') {
            return 'M116 226 C212 247 438 247 548 226 C570 224 584 237 578 257 C571 280 528 292 444 292 L158 287 C103 283 76 270 80 251 C83 237 96 227 116 226 Z';
        }
        return 'M96 234 C196 248 412 247 540 232 C564 229 582 240 579 258 C575 280 538 289 462 289 L146 286 C95 283 70 272 75 255 C79 241 86 235 96 234 Z';
    }

    function upperPath(shape) {
        if (shape === 'high-top') {
            return 'M124 223 C155 169 192 123 247 87 C289 60 336 77 359 128 C384 171 430 192 520 209 C548 214 560 226 553 239 C532 250 159 252 105 237 C101 231 107 225 124 223 Z';
        }
        if (shape === 'canvas-high') {
            return 'M132 224 C153 177 182 120 218 83 C244 56 300 75 320 128 C342 177 391 200 513 213 C544 216 559 229 550 241 C520 249 164 250 106 238 C101 232 110 226 132 224 Z';
        }
        if (shape === 'boot') {
            return 'M118 224 C142 178 154 115 194 72 C220 44 300 53 330 104 L359 168 C389 192 441 205 528 215 C556 218 568 229 560 242 C526 251 158 250 103 238 C98 232 106 226 118 224 Z';
        }
        if (shape === 'clog') {
            return 'M95 217 C118 158 185 130 275 141 C366 151 480 169 543 209 C560 219 560 237 543 245 C489 257 169 256 99 236 C88 232 86 225 95 217 Z';
        }
        if (shape === 'sandal') {
            return 'M140 218 C218 202 360 201 513 220 C536 223 545 234 536 244 C494 254 175 253 111 237 C107 225 117 219 140 218 Z';
        }
        if (shape === 'runner' || shape === 'retro-runner' || shape === 'tech-runner' || shape === 'runner-knit' || shape === 'trail-runner' || shape === 'max-cushion') {
            return 'M101 224 C135 183 181 147 253 126 C331 104 388 142 424 173 C452 196 490 203 542 215 C566 221 575 233 565 243 C528 254 164 252 94 237 C88 232 91 226 101 224 Z';
        }
        return 'M105 224 C133 178 180 149 250 136 C333 120 390 152 428 182 C456 203 493 208 540 218 C564 223 573 234 562 244 C527 253 158 252 94 238 C88 232 93 226 105 224 Z';
    }

    function panelPath(shape) {
        if (shape === 'high-top' || shape === 'canvas-high') {
            return 'M212 92 C250 74 300 91 319 137 C292 127 250 126 212 143 C197 122 197 105 212 92 Z';
        }
        if (shape === 'boot') {
            return 'M184 76 C226 55 289 67 315 108 L330 166 C285 149 228 151 184 175 Z';
        }
        if (shape === 'clog') {
            return 'M145 174 C217 145 386 155 505 207 C408 217 249 218 128 205 C129 193 134 183 145 174 Z';
        }
        if (shape === 'sandal') {
            return 'M167 180 C230 169 314 173 372 190 L352 232 C287 220 211 218 144 231 Z';
        }
        return 'M160 171 C221 130 329 128 401 177 C357 172 292 184 240 215 C208 198 181 186 160 171 Z';
    }

    function marks(a) {
        const accent = esc(a.accent);
        const panel = esc(a.panel);
        const items = [];

        if (a.mark === 'sweep') {
            items.push('<path d="M214 204 C284 173 372 154 474 146 C411 171 346 201 279 231 C248 231 225 221 214 204 Z" fill="' + accent + '" opacity="0.95"/>');
        }
        if (a.mark === 'three-stripes') {
            items.push('<path d="M273 151 L292 153 L254 224 L232 222 Z" fill="' + accent + '"/>');
            items.push('<path d="M322 150 L341 153 L299 225 L277 223 Z" fill="' + accent + '"/>');
            items.push('<path d="M371 158 L390 163 L348 229 L326 226 Z" fill="' + accent + '"/>');
        }
        if (a.mark === 'perforated-stripes') {
            for (let col = 0; col < 3; col++) {
                for (let row = 0; row < 5; row++) {
                    items.push('<circle cx="' + (270 + col * 33 - row * 3) + '" cy="' + (154 + row * 15) + '" r="4" fill="' + accent + '" opacity="0.65"/>');
                }
            }
        }
        if (a.mark === 'cage') {
            items.push('<path d="M248 151 L294 145 L354 225 L311 232 Z" fill="' + panel + '" opacity="0.7"/>');
            items.push('<path d="M292 146 L336 149 L392 221 L352 227 Z" fill="' + accent + '" opacity="0.85"/>');
            items.push('<path d="M246 151 L390 222" stroke="#15191f" stroke-width="8" opacity="0.45"/>');
            items.push('<path d="M294 146 L312 232" stroke="#15191f" stroke-width="7" opacity="0.45"/>');
        }
        if (a.mark === 'jazz-stripe') {
            items.push('<path d="M190 187 C242 159 282 173 319 191 C354 209 386 202 442 166 L459 186 C397 230 353 234 309 211 C271 190 237 190 199 215 Z" fill="' + accent + '"/>');
        }
        if (a.mark === 'formstrip') {
            items.push('<path d="M184 204 C251 172 322 167 430 170 C380 188 337 211 304 235 C254 232 215 223 184 204 Z" fill="' + accent + '"/>');
        }
        if (a.mark === 'window') {
            items.push('<rect x="296" y="168" width="84" height="34" rx="6" fill="' + accent + '"/>');
            items.push('<rect x="307" y="177" width="62" height="16" rx="4" fill="#f6f3e9" opacity="0.85"/>');
        }
        if (a.mark === 'block-n') {
            items.push('<path d="M258 157 L294 157 L329 204 L329 157 L363 157 L363 227 L327 227 L293 181 L293 227 L258 227 Z" fill="' + accent + '" opacity="0.95"/>');
        }
        if (a.mark === 'cross-lines') {
            items.push('<path d="M224 158 C286 178 363 204 430 232" stroke="' + accent + '" stroke-width="10" fill="none"/>');
            items.push('<path d="M430 158 C360 177 286 202 216 231" stroke="' + accent + '" stroke-width="10" fill="none"/>');
            items.push('<path d="M244 155 C302 189 352 213 406 231" stroke="#f5f2e8" stroke-width="5" fill="none" opacity="0.85"/>');
        }
        if (a.mark === 'speed-lace') {
            items.push('<path d="M228 153 L391 226" stroke="' + accent + '" stroke-width="7" fill="none" opacity="0.9"/>');
            items.push('<path d="M252 144 L415 218" stroke="' + accent + '" stroke-width="7" fill="none" opacity="0.55"/>');
            items.push('<path d="M283 139 L446 210" stroke="' + accent + '" stroke-width="7" fill="none" opacity="0.4"/>');
        }
        if (a.mark === 'ankle-circle') {
            items.push('<circle cx="247" cy="125" r="26" fill="' + accent + '" opacity="0.95"/>');
            items.push('<circle cx="247" cy="125" r="15" fill="' + panel + '" opacity="0.9"/>');
        }

        return items.join('');
    }

    function details(a) {
        const accent = esc(a.accent);
        const sole = esc(a.sole);
        const outsole = esc(a.outsole);
        const items = [];

        if (a.perforatedToe) {
            [0, 1, 2, 3, 4, 5].forEach(function (i) {
                items.push('<circle cx="' + (462 + (i % 3) * 22) + '" cy="' + (205 + Math.floor(i / 3) * 16) + '" r="4" fill="#5d6268" opacity="0.55"/>');
            });
        }
        if (a.shellToe) {
            items.push('<path d="M451 193 C500 188 536 204 551 229 C521 238 479 239 438 229 C440 214 444 203 451 193 Z" fill="#f7f2e7" stroke="#cfc6b5" stroke-width="5"/>');
            items.push('<path d="M462 203 C480 215 486 225 486 238" stroke="#cfc6b5" stroke-width="4" fill="none"/>');
            items.push('<path d="M492 199 C502 215 506 226 506 239" stroke="#cfc6b5" stroke-width="4" fill="none"/>');
            items.push('<path d="M521 207 C525 219 526 229 524 238" stroke="#cfc6b5" stroke-width="4" fill="none"/>');
        }
        if (a.tToe) {
            items.push('<path d="M430 184 C479 178 521 190 543 217 C520 229 467 232 421 222 C423 204 426 192 430 184 Z" fill="#b8bab4" opacity="0.85"/>');
            items.push('<path d="M424 184 L542 218" stroke="#f3efe5" stroke-width="5" opacity="0.65"/>');
        }
        if (a.toeCap) {
            items.push('<path d="M431 190 C492 184 535 203 550 231 C514 242 471 241 426 228 C425 211 427 199 431 190 Z" fill="#f5f2e8" stroke="#ded7c8" stroke-width="5"/>');
        }
        if (a.airBubble) {
            items.push('<rect x="401" y="247" width="86" height="24" rx="12" fill="#20242b" opacity="0.85"/>');
            items.push('<rect x="415" y="253" width="56" height="12" rx="6" fill="#dfe7e8" opacity="0.9"/>');
        }
        if (a.cloudPods) {
            for (let i = 0; i < 6; i++) {
                items.push('<rect x="' + (155 + i * 58) + '" y="253" width="42" height="25" rx="14" fill="#f9faf5" stroke="' + outsole + '" stroke-width="4"/>');
            }
        }
        if (a.podSole) {
            for (let i = 0; i < 8; i++) {
                items.push('<circle cx="' + (142 + i * 49) + '" cy="269" r="10" fill="#d9d7cd" opacity="0.8"/>');
            }
        }
        if (a.segmentedSole) {
            [180, 250, 320, 390, 460].forEach(function (x) {
                items.push('<path d="M' + x + ' 244 L' + (x - 18) + ' 286" stroke="' + outsole + '" stroke-width="5" opacity="0.45"/>');
            });
        }
        if (a.lugSole) {
            for (let i = 0; i < 9; i++) {
                items.push('<rect x="' + (128 + i * 47) + '" y="282" width="28" height="12" rx="3" fill="' + outsole + '"/>');
            }
        }
        if (a.rockerSole) {
            items.push('<path d="M96 232 C222 264 430 259 560 226" stroke="' + outsole + '" stroke-width="10" fill="none" opacity="0.35"/>');
        }
        if (a.foxingStripe) {
            items.push('<path d="M113 254 C208 264 440 263 554 251" stroke="' + accent + '" stroke-width="5" fill="none" opacity="0.9"/>');
        }
        if (a.ankleBadge) {
            items.push('<circle cx="305" cy="117" r="17" fill="' + accent + '" opacity="0.9"/>');
            items.push('<path d="M294 116 L316 116" stroke="#fff" stroke-width="4" opacity="0.8"/>');
        }
        if (a.heelTab) {
            items.push('<path d="M119 192 C139 181 159 181 181 194 L170 232 C145 230 126 224 111 215 Z" fill="' + accent + '" opacity="0.85"/>');
        }
        if (a.heelCounter) {
            items.push('<path d="M104 205 C141 194 172 201 196 230 L183 250 C142 248 111 241 92 231 Z" fill="#3d444b" opacity="0.7"/>');
        }
        if (a.knit) {
            for (let i = 0; i < 11; i++) {
                items.push('<path d="M' + (155 + i * 30) + ' 138 C' + (185 + i * 24) + ' 175 ' + (185 + i * 23) + ' 201 ' + (170 + i * 31) + ' 236" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.16"/>');
            }
        }
        if (a.holes) {
            for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 6; col++) {
                    items.push('<circle cx="' + (210 + col * 48 + row * 11) + '" cy="' + (170 + row * 20) + '" r="10" fill="#e9f3f4" opacity="0.95"/>');
                }
            }
        }
        if (a.strap) {
            items.push('<path d="M178 157 C255 122 403 138 494 195" stroke="' + accent + '" stroke-width="20" fill="none" opacity="0.65"/>');
        }
        if (a.bootStitch) {
            items.push('<path d="M107 238 C206 256 420 256 557 241" stroke="' + accent + '" stroke-width="5" stroke-dasharray="10 8" fill="none"/>');
        }
        if (a.eyelets) {
            for (let i = 0; i < 8; i++) {
                items.push('<circle cx="' + (236 + i * 11) + '" cy="' + (95 + i * 14) + '" r="5" fill="' + accent + '"/>');
            }
        }
        if (a.buckles) {
            items.push('<rect x="275" y="180" width="36" height="22" rx="4" fill="none" stroke="' + accent + '" stroke-width="6"/>');
            items.push('<rect x="415" y="201" width="36" height="22" rx="4" fill="none" stroke="' + accent + '" stroke-width="6"/>');
            items.push('<path d="M368 189 C419 190 469 202 517 221 L503 248 C458 239 409 230 352 226 Z" fill="#4d3529"/>');
        }
        return items.join('');
    }

    function renderShoeSvg(item, options) {
        options = options || {};
        const a = item.art;
        const upper = esc(a.upper);
        const panel = esc(a.panel);
        const accent = esc(a.accent);
        const sole = esc(a.sole);
        const outsole = esc(a.outsole);
        const label = esc(item.brand + ' ' + item.model);
        const titleId = 'shoe-title-' + esc(item.id);

        return [
            '<svg class="shoe-svg" viewBox="0 0 640 360" role="img" aria-labelledby="' + titleId + '" xmlns="http://www.w3.org/2000/svg">',
            '<title id="' + titleId + '">' + label + '</title>',
            '<ellipse cx="324" cy="300" rx="238" ry="28" fill="#111820" opacity="0.12"/>',
            '<path d="' + solePath(a.shape) + '" fill="' + sole + '"/>',
            '<path d="M105 268 C214 281 430 279 562 264" stroke="' + outsole + '" stroke-width="' + (a.chunkySole ? 18 : 12) + '" stroke-linecap="round" fill="none" opacity="0.95"/>',
            '<path d="' + upperPath(a.shape) + '" fill="' + upper + '"/>',
            '<path d="' + panelPath(a.shape) + '" fill="' + panel + '" opacity="0.92"/>',
            a.angularOverlay ? '<path d="M154 208 L259 137 L428 188 L539 218 L525 241 L380 218 L246 174 L178 231 Z" fill="' + panel + '" opacity="0.72"/>' : '',
            a.runnerOverlay ? '<path d="M126 219 C190 190 230 153 302 144 C353 139 390 157 433 190 C369 188 296 196 229 235 C187 233 154 228 126 219 Z" fill="' + panel + '" opacity="0.55"/>' : '',
            marks(a),
            details(a),
            '<path d="M192 151 C267 128 342 134 404 176" stroke="#ffffff" stroke-width="5" fill="none" opacity="0.32"/>',
            '<path d="M124 224 C194 249 440 250 555 238" stroke="#0d1218" stroke-width="4" fill="none" opacity="0.18"/>',
            options.showLabel ? '<text x="320" y="336" text-anchor="middle" font-family="system-ui, sans-serif" font-size="21" font-weight="700" fill="#1f2933">' + label + '</text>' : '',
            '</svg>'
        ].join('');
    }

    window.ShoeArt = { render: renderShoeSvg };
})();
