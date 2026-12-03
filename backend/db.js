const fs = require('fs');
const path = require('path');

const dataFilePath = path.resolve(__dirname, 'placement_prep_db.json');

const emptyDb = () => ({
  users: [],
  daily_goals: [],
  questions: [],
  submissions: [],
  ai_recommendations: [],
});

const readDb = () => {
  if (!fs.existsSync(dataFilePath)) {
    const initial = emptyDb();
    fs.writeFileSync(dataFilePath, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return emptyDb();
  }
};

const writeDb = (data) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
};

const initDatabase = async () => {
  readDb();
};

module.exports = {
  readDb,
  writeDb,
  initDatabase,
};
