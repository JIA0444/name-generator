-- 名有灵犀 · MySQL 迁移表结构（生产环境替换 JSON 文件存储时使用）
-- 当前版本使用 backend/data/db.json 轻量持久化，逻辑层已按本结构设计。

CREATE TABLE IF NOT EXISTS users (
  id            VARCHAR(64) PRIMARY KEY,
  username      VARCHAR(20) NOT NULL UNIQUE,
  password_hash VARCHAR(128) NOT NULL,          -- salt:scryptHash
  is_admin      TINYINT(1) NOT NULL DEFAULT 0,
  created_at    BIGINT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS favorites (
  id       VARCHAR(64) PRIMARY KEY,
  user_id  VARCHAR(64) NOT NULL,
  name     VARCHAR(32) NOT NULL,
  pinyin   VARCHAR(64) DEFAULT '',
  meaning  VARCHAR(200) DEFAULT '',
  style    VARCHAR(16) DEFAULT '',
  type     VARCHAR(16) DEFAULT '',
  type_label VARCHAR(16) DEFAULT '',
  score    TINYINT DEFAULT 0,
  saved_at BIGINT NOT NULL,
  INDEX idx_fav_user (user_id),
  CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS name_stats (
  id       BIGINT AUTO_INCREMENT PRIMARY KEY,
  type     VARCHAR(16) NOT NULL,
  stat_day DATE NOT NULL,
  cnt      INT NOT NULL DEFAULT 0,
  UNIQUE KEY uk_type_day (type, stat_day)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
