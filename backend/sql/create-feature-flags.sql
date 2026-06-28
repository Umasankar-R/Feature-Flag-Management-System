CREATE TABLE IF NOT EXISTS feature_flags (
    id SERIAL PRIMARY KEY,

    organization_id INTEGER NOT NULL,

    name VARCHAR(255) NOT NULL,

    enabled BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_feature_flags_organization
        FOREIGN KEY (organization_id)
        REFERENCES organizations(id)
        ON DELETE CASCADE,

    CONSTRAINT unique_flag_per_org
        UNIQUE (organization_id, name)
);