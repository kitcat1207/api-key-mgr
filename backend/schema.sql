-- API Key Manager Database Schema
-- SQLite Database Structure

-- Users table (for future authentication expansion)
CREATE TABLE users (
	id INTEGER NOT NULL, 
	username VARCHAR NOT NULL, 
	password_hash VARCHAR NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 
	is_active BOOLEAN, 
	PRIMARY KEY (id), 
	UNIQUE (username)
);

-- API Keys table
CREATE TABLE api_keys (
	id INTEGER NOT NULL, 
	name VARCHAR NOT NULL, 
	key_value VARCHAR NOT NULL, 
	expiration_date DATETIME, 
	notes TEXT, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 
	is_active BOOLEAN, 
	PRIMARY KEY (id)
);
