# Cova: hi-fi walkthrough + live AI prototype

- `/`      Your Figma hi-fi frames as a clickable walkthrough (29 screens). Arrow keys step through in order, H shows tap areas.
- `/live/` The coded prototype with the guided assistant (optional live AI via /api/ask).

## Deploy on Vercel (free)
1. GitHub: New repository > Add file > Upload files > drag in everything in this folder (index.html, img/, live/, api/, README.md). Commit.
2. vercel.com > Add New > Project > import the repo > Deploy (leave settings as is).
3. Your link is the .vercel.app URL. Add /live to the end for the coded version.

Optional live AI: Vercel > Settings > Environment Variables > ANTHROPIC_API_KEY, then redeploy. Without it the guided assistant answers.

## Notes
- Home (before the check) came from a scroll capture; it is masked to the phone shape.
- Only wired paths navigate. Unwired buttons show a short note.
