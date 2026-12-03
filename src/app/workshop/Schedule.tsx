'use client';

import { useEffect, useState } from 'react';

// Times are in IST (UTC+05:30) on the workshop day.
const day = '2026-12-04';
const at = (hhmm: string) => new Date(`${day}T${hhmm}:00+05:30`).getTime();

const schedule = [
    { start: '08:30', end: '09:30', time: '8:30 to 9:30 AM', title: 'Registration', note: '' },
    { start: '09:30', end: '10:15', time: '9:30 to 10:15 AM', title: 'Introduction', note: '' },
    { start: '10:15', end: '12:30', time: '10:15 AM to 12:30 PM', title: 'Tutorials', note: 'Tea break at 11:00 AM. Lunch break at 12:30 PM.' },
    { start: '13:30', end: '16:45', time: '1:30 to 4:45 PM', title: 'Green AI Labs and Hackathon', note: 'Tea break at 3:30 PM.' },
    { start: '16:45', end: '17:00', time: '4:45 to 5:00 PM', title: 'Conclusion', note: '' },
];

// Reads ?now=<ISO time> so the fill can be previewed before the day.
function currentTime() {
    const override = new URLSearchParams(window.location.search).get('now');
    const t = override ? Date.parse(override) : NaN;
    return Number.isNaN(t) ? Date.now() : t;
}

export default function Schedule() {
    // Null until mounted, so the static HTML shows an unfilled timeline.
    const [now, setNow] = useState<number | null>(null);

    useEffect(() => {
        const tick = () => setNow(currentTime());
        tick();
        const id = window.setInterval(tick, 30_000);
        return () => window.clearInterval(id);
    }, []);

    return (
        <ol className="mt-6 ml-2">
            {schedule.map((s, i) => {
                const start = at(s.start);
                const end = at(s.end);
                const fill = now === null ? 0 : Math.min(1, Math.max(0, (now - start) / (end - start)));
                const done = fill >= 1;
                const live = fill > 0 && !done;
                const last = i === schedule.length - 1;
                return (
                    <li key={s.time} className={`relative pl-6 ${last ? '' : 'pb-6'}`}>
                        {/* Track from this dot to the next one, filled as the session runs */}
                        {!last && (
                            <span className="absolute -left-px top-2 bottom-0 w-0.5 bg-green-100" aria-hidden="true">
                                <span
                                    className="absolute inset-x-0 top-0 bg-green-600 transition-[height] duration-700"
                                    style={{ height: `${fill * 100}%` }}
                                />
                            </span>
                        )}
                        <span
                            className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-green-600 ${
                                done ? 'bg-green-600' : 'bg-white'
                            }`}
                            aria-hidden="true"
                        >
                            {live && <span className="absolute inset-0.5 rounded-full bg-green-600 animate-pulse" />}
                        </span>
                        <p className="text-sm font-semibold text-orange-600">
                            {s.time}
                            {live && (
                                <span className="ml-2 rounded-full bg-green-600 px-2 py-0.5 text-xs font-semibold text-white">
                                    Happening now
                                </span>
                            )}
                        </p>
                        <p className={`font-semibold ${done ? 'text-gray-500' : 'text-gray-900'}`}>{s.title}</p>
                        {s.note && <p className="text-sm text-gray-600 mt-0.5">{s.note}</p>}
                    </li>
                );
            })}
        </ol>
    );
}
