import fs from "fs/promises";
import path from "path";

// This module is the "database layer" for the project.
// Instead of a real database, every collection is a JSON file inside /data.
// Each function below mirrors what a Model layer would normally do:
// read the file, mutate the in-memory array, and write the file back.

const DATA_DIR = path.join(process.cwd(), "data");

function filePath(collection) {
  return path.join(DATA_DIR, `${collection}.json`);
}

/** Read an entire collection (array) from its JSON file. */
export async function readCollection(collection) {
  const file = filePath(collection);
  try {
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

/** Overwrite an entire collection's JSON file with a new array. */
export async function writeCollection(collection, data) {
  const file = filePath(collection);
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf-8");
  return data;
}

/** Find one record by id inside a collection. */
export async function findById(collection, id) {
  const items = await readCollection(collection);
  return items.find((item) => item.id === id) || null;
}

/** Insert a new record into a collection, generating a prefixed id. */
export async function insertRecord(collection, record, prefix) {
  const items = await readCollection(collection);
  const nextNumber = items.length
    ? Math.max(
        ...items.map((it) => parseInt(String(it.id).split("-")[1], 10) || 0)
      ) + 1
    : 1;
  const id = `${prefix}-${String(nextNumber).padStart(3, "0")}`;
  const newRecord = { id, ...record };
  items.push(newRecord);
  await writeCollection(collection, items);
  return newRecord;
}

/** Update an existing record by id, shallow-merging new fields. */
export async function updateRecord(collection, id, updates) {
  const items = await readCollection(collection);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...updates, id };
  await writeCollection(collection, items);
  return items[index];
}

/** Delete a record by id. Returns true if something was removed. */
export async function deleteRecord(collection, id) {
  const items = await readCollection(collection);
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  await writeCollection(collection, filtered);
  return true;
}
