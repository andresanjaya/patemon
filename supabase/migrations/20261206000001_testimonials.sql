-- Populate through the SQL editor/service role after verifying the quote and consent.
-- No seed testimonials: publish only genuine customer statements.
CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  quote text NOT NULL CHECK (char_length(btrim(quote)) BETWEEN 1 AND 1200),
  tag text NOT NULL DEFAULT '' CHECK (char_length(tag) <= 120),
  location text NOT NULL DEFAULT '' CHECK (char_length(location) <= 120),
  published boolean NOT NULL DEFAULT false,
  consent_granted boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT testimonials_publication_requires_consent CHECK (NOT published OR consent_granted)
);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.testimonials FROM anon, authenticated;
GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT ALL ON public.testimonials TO service_role;

CREATE POLICY testimonials_public_read ON public.testimonials
  FOR SELECT TO anon, authenticated
  USING (published AND consent_granted);

COMMENT ON TABLE public.testimonials IS
  'Approved public quotes only. Keep contact details and consent evidence outside this public table. Set published=false when revoking consent.';
