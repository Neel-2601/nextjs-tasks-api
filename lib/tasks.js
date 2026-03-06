import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'tasks.json');

export async function readTasks() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function writeTasks(tasks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}