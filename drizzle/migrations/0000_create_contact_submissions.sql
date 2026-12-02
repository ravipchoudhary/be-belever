CREATE TABLE public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  service TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.contact_submissions TO anon;
GRANT ALL ON public.contact_submissions TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anonymous visitors can submit an enquiry"
  ON public.contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous visitors cannot read enquiries"
  ON public.contact_submissions
  FOR SELECT
  TO anon
  USING (false);

CREATE POLICY "Anonymous visitors cannot change or delete enquiries"
  ON public.contact_submissions
  FOR UPDATE
  TO anon
  USING (false)
  WITH CHECK (false);