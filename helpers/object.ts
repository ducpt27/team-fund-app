import cloneDeep from "lodash/cloneDeep";
import isArray from "lodash/isArray";
import isDate from "lodash/isDate";
import isEmpty from "lodash/isEmpty";
import isNil from "lodash/isNil";
import isObject from "lodash/isObject";
import isString from "lodash/isString";
import mapValues from "lodash/mapValues";
import omitBy from "lodash/omitBy";
import reduce from "lodash/reduce";
import trim from "lodash/trim";
import React from "react";

export type GenericObject = Record<string, any>;

export function isEmptyObject(obj: any): boolean {
  if (typeof obj !== "object" || isNil(obj) || Array.isArray(obj)) return false;
  return Object.values(obj).every((value) => isNil(value) || isEmptyObject(value));
}

export function processTrimObjectAndConvertDayJs(obj: any): any {
  try {
    if (typeof obj === "number" && Number.isNaN(obj)) return null;

    if (isString(obj)) {
      const s = trim(obj);
      return s === "" ? null : s;
    }

    if (React.isValidElement(obj)) return null;

    if (isArray(obj)) {
      const arr = obj
        .map((v: any) => processTrimObjectAndConvertDayJs(v))
        .filter((v: any) => !isNil(v));

      if (arr.length === 0 || arr.every(isEmptyObject)) return null;
      return arr;
    }

    if (isObject(obj)) {
      const processed = mapValues(obj, (v: any) => processTrimObjectAndConvertDayJs(v));
      const cleaned = omitBy(processed, isNil);
      if (isEmptyObject(cleaned)) return null;
      return cleaned;
    }

    return obj;
  } catch {
    return obj;
  }
}

export function deepTrimObject(_obj: any): any {
  try {
    const obj = cleanObject(cloneDeep(_obj));

    if (isString(obj)) {
      const s = trim(obj);
      return s === "" ? undefined : s;
    }

    if (isDate(obj)) return obj;

    if (isArray(obj)) {
      const arr = obj.map((v: any) => deepTrimObject(v)).filter((v: any) => !isNil(v));
      return arr.length === 0 ? undefined : arr;
    }

    if (isObject(obj)) {
      const result = reduce(
        obj as GenericObject,
        (acc: any, value: any, key: any) => {
          const v = deepTrimObject(value);
          if (!isNil(v)) acc[key] = v;
          return acc;
        },
        {} as GenericObject
      );
      return isEmpty(result) ? undefined : result;
    }

    return obj;
  } catch (e) {
    console.error("Error when trim object", e);
    return _obj;
  }
}

function cleanObject<T extends GenericObject>(obj: T): T {
  if (Array.isArray(obj)) {
    const arr = obj
      .map(cleanObject)
      .filter((item) => !isNil(item) && !(typeof item === "object" && isEmpty(item as object)));
    return arr as unknown as T;
  }

  if (isObject(obj)) {
    const out: GenericObject = {};
    for (const key in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
      const value = (obj as GenericObject)[key];

      if (!isNil(value) && !(typeof value === "object" && isEmpty(value))) {
        const v = cleanObject(value);
        if (!isNil(v) && !(typeof v === "object" && isEmpty(v))) {
          out[key] = v;
        }
      }
    }
    return out as T;
  }

  return obj;
}

export function findChangedFields(obj1: Record<string, any>, obj2: Record<string, any>): string[] {
  const changes = new Set<string>();

  function findChanges(key: string, v1: any, v2: any, path = "") {
    const currentPath = path ? `${path}.${key}` : key;

    if (Array.isArray(v1) && Array.isArray(v2)) {
      const equal =
        v1.length === v2.length &&
        v1.every((item, i) => JSON.stringify(item) === JSON.stringify(v2[i]));
      if (!equal) changes.add(path || key);
      return;
    }

    if (
      typeof v1 === "object" &&
      typeof v2 === "object" &&
      v1 !== null &&
      v2 !== null
    ) {
      const keys = new Set([...Object.keys(v1), ...Object.keys(v2)]);
      keys.forEach((k) => findChanges(k, v1[k], v2[k], currentPath));
      return;
    }

    if (v1 !== v2) {
      changes.add(path || key);
      changes.add(currentPath);
    }
  }

  const keys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);
  keys.forEach((k) => findChanges(k, obj1[k], obj2[k]));
  return Array.from(changes);
}

export function updateObjectsByFollowKey(
  oldArr: any[],
  newArr: any[],
  followKey = "indexNumber"
) {
  const map = new Map(newArr.map((o) => [o?.[followKey], o]));
  return oldArr.map((o) => {
    const n = map.get(o?.[followKey]);
    return n ? { ...o, ...n } : o;
  });
}
