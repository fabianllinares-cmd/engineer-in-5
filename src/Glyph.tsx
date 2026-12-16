const shapes:Record<string,string>={
 '◫':'M3 4h18v16H3z M9 4v16 M9 9h12',
 '⌘':'M6 4a2 2 0 1 0 2 2v12a2 2 0 1 1-2-2h12a2 2 0 1 1-2 2V6a2 2 0 1 1 2 2H6z',
 '⚗':'M9 3h6 M10 3v7L4 20h16l-6-10V3 M7 15h10',
 '▥':'M4 20V4h16v16z M8 16v-5 M12 16V7 M16 16v-8',
 '⚙':'M9 3h6l1 4 4 1 1 6-4 2-1 4-6 1-2-4-4-1-1-6 4-2z M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
 'ϟ':'M14 2 5 14h6l-1 8 9-13h-6z',
 '△':'M12 3 22 21H2z M7 13h10 M12 3v18',
 '⇅':'M7 3v18 M3 7l4-4 4 4 M17 21V3 M13 17l4 4 4-4',
 '↻':'M19 8a8 8 0 1 0 1 7 M19 3v5h-5',
 '⊙':'M20 12a8 8 0 1 0-16 0 8 8 0 0 0 16 0 M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
 '⌁':'M2 14q6-10 20-2-10 6-20 2 M12 8V2 M9 5l3-3 3 3',
 '⌖':'M12 1v6 M12 17v6 M1 12h6 M17 12h6 M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0',
 '▣':'M5 5h14v14H5z M9 9h6v6H9z M8 1v4 M16 1v4 M8 19v4 M16 19v4 M1 8h4 M1 16h4 M19 8h4 M19 16h4',
 '◇':'M12 2 22 12 12 22 2 12z',
 '◈':'M12 2 22 12 12 22 2 12z M12 7l5 5-5 5-5-5z',
 '↥':'M4 21h16 M12 20V4 M6 10l6-6 6 6'
};
export function Glyph({symbol}:{symbol:string}){return <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d={shapes[symbol]||shapes['◇']} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"/></svg>}
