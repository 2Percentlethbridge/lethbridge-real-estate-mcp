CREATE TABLE IF NOT EXISTS feedback (
  feedback_text TEXT NOT NULL,
  topic TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS feedback_created_at ON feedback(created_at);
