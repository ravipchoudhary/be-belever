DROP POLICY IF EXISTS "Anonymous visitors can submit an enquiry" ON public.contact_submissions;
CREATE POLICY "Anonymous visitors can submit a valid enquiry" ON public.contact_submissions
FOR INSERT TO anon
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND phone ~ '^[+0-9][0-9 -]{6,18}$'
  AND char_length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(service) BETWEEN 1 AND 100
  AND char_length(btrim(message)) BETWEEN 10 AND 1000
);