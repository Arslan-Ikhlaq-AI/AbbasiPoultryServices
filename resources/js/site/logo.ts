/**
 * The logo's shapes. A bird for the poultry we supply, and a tail of three
 * streaks for the service that brings it to you. The website, the truck in the
 * 3D picture and the login page all draw the logo from here. The browser tab
 * icon is a copy, in public/favicon.svg.
 */

export const logoBox = { x: 4, y: 3, width: 114, height: 108 };

export const logoShapes: { part: 'body' | 'flame' | 'gold'; d: string }[] = [
    {
        // The last circle is the eye. It is a hole, so it takes the colour behind the logo.
        part: 'body',
        d: 'M81 25C92 25 99 32 99.5 42C100 50 103 55 104 64C107 90 87 109 60 109C29 109 8 86 6 48C18 77 48 88 61 71C68 61 63.5 49 65 39C66.5 30 73 25 81 25ZM89.6 40A3.6 3.6 0 1 0 82.4 40A3.6 3.6 0 1 0 89.6 40Z',
    },
    {
        part: 'gold',
        d: 'M11 25C13 52 27 69 48 73.5C53 72 56.5 69 58.5 64.5C37 60 19 46 11 25Z',
    },
    {
        part: 'flame',
        d: 'M27 8C27 33 39 51 60.5 59.5C62 55.5 62 51 61.5 46.5C45 40 33 27 27 8Z',
    },
    {
        part: 'flame',
        d: 'M68.5 22.5C63.5 15 69 8.5 75.5 11.5C76 3 87.5 2.5 89 11C95.5 8 101 15 96.5 23C88 17 77 17 68.5 22.5Z',
    },
    {
        part: 'gold',
        d: 'M102.5 36.5L116 43.5C113.5 47 108 48.5 103.2 47.5Z',
    },
];
