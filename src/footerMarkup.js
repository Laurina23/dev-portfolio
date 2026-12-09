
const footerMarkup = String.raw`
<footer>
    <svg
        class="bgl"
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
    >
        <defs>
            <pattern
                id="gf"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
            >
                <path d="M48 0H0V48" fill="none"/>
            </pattern>
        </defs>

        <rect
            width="1200"
            height="200"
            fill="url(#gf)"
            stroke="none"
            class="gr"
        />

        <g>
            <circle cx="1260" cy="220" r="80"/>
            <circle cx="1260" cy="220" r="120"/>
            <circle cx="1260" cy="220" r="160"/>
            <circle cx="1260" cy="220" r="200"/>
            <circle cx="1260" cy="220" r="240"/>
            <circle cx="1260" cy="220" r="280"/>
            <circle cx="1260" cy="220" r="320"/>

            <circle cx="-60" cy="-20" r="80"/>
            <circle cx="-60" cy="-20" r="120"/>
            <circle cx="-60" cy="-20" r="160"/>
            <circle cx="-60" cy="-20" r="200"/>
            <circle cx="-60" cy="-20" r="240"/>

            <path d="M-80 120C220 0 420 220 700 100S1100 0 1280 80"/>
            <path d="M-80 140C220 20 420 240 700 120S1100 20 1280 100"/>
        </g>
    </svg>

    <div class="w footer-content">

        <span class="footer-spacer" aria-hidden="true"></span>

        <span class="m footer-role">
            Software Engineer · Backend &amp; Cloud Development
        </span>

    </div>
</footer>
`;

export default footerMarkup;