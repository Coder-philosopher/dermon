// /src/utils/id.ts
export function uid(prefix = 'id') {
    return `${prefix}_${Math.random().toString(36).substring(2, 10)}_${Date.now()}`;
  }
  