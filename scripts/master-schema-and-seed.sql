-- ─────────────────────────────────────────
-- COMPLETE WIPE & RESET
-- ─────────────────────────────────────────
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS get_my_claim_role() CASCADE;

DROP TABLE IF EXISTS public.leads CASCADE;
DROP TABLE IF EXISTS public.invoices CASCADE;
DROP TABLE IF EXISTS public.hearings CASCADE;
DROP TABLE IF EXISTS public.messages CASCADE;
DROP TABLE IF EXISTS public.documents CASCADE;
DROP TABLE IF EXISTS public.case_notes CASCADE;
DROP TABLE IF EXISTS public.cases CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

DROP TYPE IF EXISTS user_role CASCADE;
DROP TYPE IF EXISTS case_status CASCADE;
DROP TYPE IF EXISTS case_priority CASCADE;

-- ─────────────────────────────────────────
-- CORE ENUMS
-- ─────────────────────────────────────────
CREATE TYPE user_role AS ENUM ('admin', 'lawyer', 'junior_lawyer', 'client');
CREATE TYPE case_status AS ENUM ('intake', 'discovery', 'litigation', 'settlement', 'closed', 'archived');
CREATE TYPE case_priority AS ENUM ('low', 'medium', 'high', 'urgent');

-- ─────────────────────────────────────────
-- PROFILES 
-- Note: auth.users FK removed temporarily to allow seamless injection of demo data.
-- ─────────────────────────────────────────
CREATE TABLE profiles (
  id          UUID PRIMARY KEY, 
  role        user_role NOT NULL DEFAULT 'client',
  first_name  TEXT,
  last_name   TEXT,
  phone       TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, first_name, last_name, phone, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'first_name',
    NEW.raw_user_meta_data ->> 'last_name',
    NEW.raw_user_meta_data ->> 'phone',
    'client'
  )
  ON CONFLICT (id) DO UPDATE SET 
    first_name = EXCLUDED.first_name, 
    last_name = EXCLUDED.last_name;
  
  RETURN NEW;
EXCEPTION 
  WHEN others THEN
    RAISE LOG 'Profile trigger failed for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─────────────────────────────────────────
-- CASES
-- ─────────────────────────────────────────
CREATE TABLE cases (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_number     TEXT UNIQUE NOT NULL,
  title           TEXT NOT NULL,
  description     TEXT,
  status          case_status NOT NULL DEFAULT 'intake',
  priority        case_priority DEFAULT 'medium',
  practice_area   TEXT,
  client_id       UUID REFERENCES profiles(id),
  assigned_to     UUID REFERENCES profiles(id),
  opened_at       DATE DEFAULT CURRENT_DATE,
  expected_close  DATE,
  closed_at       TIMESTAMPTZ,
  lead_score      INTEGER CHECK (lead_score BETWEEN 0 AND 100),
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- CASE NOTES
-- ─────────────────────────────────────────
CREATE TABLE case_notes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id     UUID REFERENCES cases(id) ON DELETE CASCADE,
  author_id   UUID REFERENCES profiles(id),
  content     TEXT NOT NULL,
  is_private  BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- DOCUMENTS
-- ─────────────────────────────────────────
CREATE TABLE documents (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id         UUID REFERENCES cases(id) ON DELETE SET NULL,
  uploaded_by     UUID REFERENCES profiles(id),
  name            TEXT NOT NULL,
  storage_path    TEXT NOT NULL,
  file_size       BIGINT,
  mime_type       TEXT,
  version         INTEGER DEFAULT 1,
  parent_doc_id   UUID REFERENCES documents(id),
  is_private      BOOLEAN DEFAULT false,
  upload_ip       TEXT,
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- MESSAGES (LexChat)
-- ─────────────────────────────────────────
CREATE TABLE messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id     UUID REFERENCES cases(id) ON DELETE CASCADE,
  sender_id   UUID REFERENCES profiles(id),
  content     TEXT NOT NULL,
  is_ai       BOOLEAN DEFAULT false,
  read_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- HEARINGS / DEADLINES
-- ─────────────────────────────────────────
CREATE TABLE hearings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id         UUID REFERENCES cases(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  type            TEXT CHECK (type IN ('hearing','deadline','deposition','filing','mediation','trial','other')),
  scheduled_at    TIMESTAMPTZ NOT NULL,
  location        TEXT,
  notes           TEXT,
  ai_checklist    JSONB,
  reminder_sent   BOOLEAN DEFAULT false,
  created_by      UUID REFERENCES profiles(id),
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- INVOICES (Billing)
-- ─────────────────────────────────────────
CREATE TABLE invoices (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number   TEXT UNIQUE NOT NULL,
  case_id          UUID REFERENCES cases(id) ON DELETE SET NULL,
  client_id        UUID REFERENCES profiles(id),
  client_name      TEXT NOT NULL,
  client_email     TEXT NOT NULL,
  matter_reference TEXT,
  status           TEXT CHECK (status IN ('draft','sent','paid','overdue','cancelled')) DEFAULT 'draft',
  subtotal         NUMERIC(12,2) DEFAULT 0,
  tax_amount       NUMERIC(12,2) DEFAULT 0,
  total_amount     NUMERIC(12,2) DEFAULT 0,
  trust_applied    NUMERIC(12,2) DEFAULT 0,
  due_date         DATE,
  notes            TEXT,
  pdf_url          TEXT,
  created_by       UUID REFERENCES profiles(id),
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- LEADS (CRM)
-- ─────────────────────────────────────────
CREATE TABLE leads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  email           TEXT,
  phone           TEXT,
  source          TEXT,
  practice_area   TEXT,
  status          TEXT CHECK (status IN ('new','contacted','qualified','proposal','engaged','lost')) DEFAULT 'new',
  lead_score      INTEGER CHECK (lead_score BETWEEN 0 AND 100),
  ai_summary      TEXT,
  assigned_to     UUID REFERENCES profiles(id),
  converted_to    UUID REFERENCES cases(id),
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- ─────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE hearings ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION get_my_claim_role()
RETURNS TEXT AS $$
  SELECT role::TEXT
  FROM profiles
  WHERE id = auth.uid()
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE POLICY "profiles_read" ON profiles FOR SELECT USING (auth.uid() = id OR get_my_claim_role() IN ('admin', 'lawyer', 'junior_lawyer'));
CREATE POLICY "profiles_update" ON profiles FOR UPDATE USING (get_my_claim_role() = 'admin');

CREATE POLICY "cases_access" ON cases FOR ALL USING (auth.uid() = client_id OR get_my_claim_role() IN ('admin', 'lawyer') OR (get_my_claim_role() = 'junior_lawyer' AND auth.uid() = assigned_to));
CREATE POLICY "documents_access" ON documents FOR ALL USING (uploaded_by = auth.uid() OR (NOT is_private AND auth.uid() IN (SELECT client_id FROM cases WHERE id = case_id)) OR get_my_claim_role() IN ('admin', 'lawyer', 'junior_lawyer'));
CREATE POLICY "messages_access" ON messages FOR ALL USING (sender_id = auth.uid() OR auth.uid() IN (SELECT client_id FROM cases WHERE id = case_id) OR get_my_claim_role() IN ('admin', 'lawyer'));
CREATE POLICY "case_notes_access" ON case_notes FOR ALL USING (get_my_claim_role() IN ('admin', 'lawyer', 'junior_lawyer') OR (NOT is_private AND auth.uid() IN (SELECT client_id FROM cases WHERE id = case_id)));
CREATE POLICY "invoices_access" ON invoices FOR ALL USING (client_id = auth.uid() OR get_my_claim_role() IN ('admin', 'lawyer', 'junior_lawyer'));
CREATE POLICY "hearings_access" ON hearings FOR ALL USING (auth.uid() IN (SELECT client_id FROM cases WHERE id = case_id) OR get_my_claim_role() IN ('admin', 'lawyer', 'junior_lawyer'));
CREATE POLICY "leads_access" ON leads FOR ALL USING (get_my_claim_role() IN ('admin', 'lawyer'));


-- ─────────────────────────────────────────
-- 🚀  DEMO SEED DATA
-- ─────────────────────────────────────────

-- DUMMY PROFILES (Admin, Lawyer, Clients)
INSERT INTO profiles (id, role, first_name, last_name, phone) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'admin', 'System', 'Admin', '555-0000'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'lawyer', 'Sarah', 'Partner', '555-1111'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'client', 'John', 'ClientDoe', '555-2222'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'client', 'Alicia', 'ClientSmith', '555-3333');

-- DUMMY CASES
INSERT INTO cases (id, case_number, title, status, priority, practice_area, client_id, assigned_to, opened_at) VALUES
('11111111-1000-1000-1000-100000000001', 'LEX-2026-001', 'Doe v. Megacorp (Wrongful Termination)', 'litigation', 'high', 'Employment', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '2026-01-15'),
('11111111-1000-1000-1000-100000000002', 'LEX-2026-002', 'Smith Auto Accident Claim', 'discovery', 'medium', 'Personal Injury', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '2026-02-20'),
('11111111-1000-1000-1000-100000000003', 'LEX-2026-003', 'TechStartup LLC Incorporation', 'closed', 'low', 'Corporate', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '2025-11-20'),
('11111111-1000-1000-1000-100000000004', 'LEX-2026-004', 'Johnson Estate Planning', 'intake', 'medium', 'Family', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '2026-03-30');

-- DUMMY HEARINGS
INSERT INTO hearings (case_id, title, type, scheduled_at, location, notes, ai_checklist) VALUES
('11111111-1000-1000-1000-100000000001', 'Motion for Summary Judgment', 'hearing', '2026-05-15 09:00:00+00', 'Courtroom 4B', 'Opposing counsel intends to dismiss.', '{"Review motion briefs": false, "Prepare visual exhibits": false}'),
('11111111-1000-1000-1000-100000000002', 'Deposition of Dr. Richards', 'deposition', '2026-04-20 14:00:00+00', 'Virtual / Zoom', 'Medical expert testimony required.', '{"Review medical charts": true, "Test zoom equipment": false}');

-- DUMMY INVOICES
INSERT INTO invoices (invoice_number, case_id, client_id, client_name, client_email, status, subtotal, total_amount, due_date) VALUES
('INV-202604-001', '11111111-1000-1000-1000-100000000001', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'John ClientDoe', 'john@example.com', 'sent', 4500.00, 4500.00, '2026-05-01'),
('INV-202603-002', '11111111-1000-1000-1000-100000000003', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'John ClientDoe', 'john@example.com', 'paid', 1200.00, 1200.00, '2026-03-15'),
('INV-202602-005', '11111111-1000-1000-1000-100000000002', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Alicia ClientSmith', 'alicia@example.com', 'overdue', 8500.00, 8500.00, '2026-02-28');

-- DUMMY LEADS
INSERT INTO leads (name, email, source, practice_area, status, lead_score, ai_summary) VALUES
('Marcus Transport', 'marcus@transport.com', 'website', 'Corporate', 'new', 88, 'High value B2B commercial dispute. Requires urgent attention.'),
('Evelyn White', 'evelyn@white.com', 'chatbot', 'Family', 'qualified', 65, 'Standard estate planning request.'),
('Robert G.', 'robert@g.com', 'website', 'Personal Injury', 'lost', 42, 'Outside of state jurisdiction.');

-- DUMMY MESSAGES
INSERT INTO messages (case_id, sender_id, content, is_ai) VALUES
('11111111-1000-1000-1000-100000000001', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'Hi, I need an update on the summary judgment motion.', false),
('11111111-1000-1000-1000-100000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Hello John. We are still awaiting the judges reply. Should be next week.', false);

-- DUMMY DOCUMENTS
INSERT INTO documents (case_id, uploaded_by, name, storage_path, file_size, is_private) VALUES
('11111111-1000-1000-1000-100000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Defendant_Discovery_Pack_v2.pdf', 'vault/1111/disc.pdf', 1548200, false),
('11111111-1000-1000-1000-100000000002', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Medical_Records_Final.pdf', 'vault/2222/med.pdf', 8402110, false);
