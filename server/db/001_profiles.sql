-- Account profiles: the only backend piece designed so far.
-- Plain Postgres version of the table first drafted during the sign-in work.
-- `id` should match the id of the account row once the accounts table exists.
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY,
  username text NOT NULL UNIQUE,
  referred_by_code text,
  created_at timestamptz NOT NULL DEFAULT now()
);
