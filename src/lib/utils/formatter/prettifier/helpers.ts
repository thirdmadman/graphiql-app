import {
  CLOSE_CURLY_BRACKET,
  EMPTY_STRING,
  INDENT_STEP,
  NEW_LINE,
  OPEN_CURLY_BRACKET,
  SPACE,
  SPLITTERS,
} from '../constants';
import { IRangeItems } from '../../../../types/prettifierTypes';

export const splitQueryToItems = (query: string): Array<string> => {
  const result: Array<string> = [EMPTY_STRING];

  for (const char of query) {
    if (SPLITTERS.includes(char)) {
      result.push(char);
      result.push(EMPTY_STRING);
    } else {
      result[result.length - 1] += char;
    }
  }

  return result.filter((c) => c !== EMPTY_STRING);
};

export const getRangeByIndex = (
  source: Array<string>,
  index: number
): IRangeItems => {
  return {
    prev: source[index - 1],
    current: source[index],
    next: source[index + 1],
  };
};

export const getCurrentNestingLevel = (interimResult: string): number => {
  const indentLevel =
    interimResult.split(OPEN_CURLY_BRACKET).length -
    interimResult.split(CLOSE_CURLY_BRACKET).length;

  return indentLevel >= 0 ? indentLevel : 0;
};

export const increaseIndentSize = (currentSize: number) =>
  currentSize + INDENT_STEP;

export const decreaseIndentSize = (currentSize: number) => {
  const newIndentSize = currentSize - INDENT_STEP;
  return newIndentSize >= 0 ? newIndentSize : 0;
};

export const getNewLineWIthIndents = (indentSize: number) => {
  return NEW_LINE + SPACE.repeat(indentSize);
};

let idCounter = 0;

export const generateRandomID = (prefix?: string): string => {
  const timestamp = new Date().getTime();
  // Monotonic counter keeps IDs unique when several are generated within the
  // same millisecond (Math.random() could collide and corrupt comment
  // restoration). The 3-digit range preserves the c_\d{13} ID shape.
  idCounter = (idCounter + 1) % 900;
  const randomNum = idCounter + 100;
  const ID = prefix
    ? `${prefix}_${timestamp + randomNum}`
    : (timestamp + randomNum).toString();
  return ID;
};
