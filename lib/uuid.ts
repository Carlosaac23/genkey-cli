import { randomUUID, randomUUIDv7 } from 'node:crypto';

function generateUuid(version: number = 4): string {
  if (version === 4) {
    return randomUUID();
  }

  if (version === 7) {
    if (typeof randomUUIDv7 !== 'function') {
      return randomUUID();
    }

    return randomUUIDv7();
  }

  throw new Error(`Unsupported UUID version: ${version}`);
}

export function generateUuidV4() {
  return generateUuid(4);
}

export function generateUuidV7() {
  return generateUuid(7);
}
