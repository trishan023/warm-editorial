export const cx = (...c: unknown[]): string => c.filter(x => typeof x === 'string' && x).join(' ');
