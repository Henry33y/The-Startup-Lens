-- Dennis supplied his founder photo on 2026-12-26. The cropped image is
-- served by the frontend from /images/dennis-asiedu.svg. Dashboard profile
-- upload can replace this avatar later; this migration runs only once.
UPDATE builders
SET avatar_url = '/images/dennis-asiedu.svg', updated_at = now()
WHERE username = 'dennis-asiedu';
