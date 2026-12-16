CREATE TABLE IF NOT EXISTS form_submissions
(
    id         varchar(255) DEFAULT uid() PRIMARY KEY,
    form_name  text         NOT NULL,
    payload    jsonb        NOT NULL,
    created_at timestamptz  DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS form_submission_logs
(
    id         varchar(255) DEFAULT uid() PRIMARY KEY,
    form_name  text,
    message    text         NOT NULL,
    payload    jsonb,
    created_at timestamptz  DEFAULT CURRENT_TIMESTAMP
);
