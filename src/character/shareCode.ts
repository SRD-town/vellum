import { decodeLinkCode, encodeLinkCode } from 'kithtown';
import { parseCharacter, type ParseResult } from './parseCharacter';
import type { CharacterState } from './types';

/**
 * Encode a character into a URL-safe share parameter, for `?c=`.
 *
 * The kit's plain link code: compact JSON, UTF-8, base64url with no padding.
 * The same codec every Kith.town site uses, so a site can link a character
 * straight into Vellum (`vellumUrl` in `@kithtown/core`).
 */
export function encodeCharacterToShareParam(character: CharacterState): string {
  return encodeLinkCode(character);
}

/**
 * Decode a `?c=` share parameter back into a {@link ParseResult}, validated and
 * migrated by {@link parseCharacter}. Never throws: any malformed input
 * resolves to the `{ ok: false, error }` shape.
 */
export function decodeShareParam(param: string): ParseResult {
  const value = decodeLinkCode(param);
  if (value === undefined) return { ok: false, error: 'Share link is malformed.' };
  return parseCharacter(value);
}
