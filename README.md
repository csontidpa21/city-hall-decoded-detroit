# City Hall Decoded · Detroit
Detroit Build Day project · City Hall Decoded lane

A small Detroit civic tool that turns official Building, Safety Engineering, and Environmental Department guidance into a source-linked permit checklist. Choose a home renovation, trade job or new storefront. Check off items as you go. This unofficial tool does not determine legal requirements, guarantee approval, or submit permits.

## Run on your Mac
Use Node.js 22 or newer. There are no npm dependencies.

1. Unzip the project. Open Terminal in the extracted city-hall-decoded folder.
2. For the sourced demo, run `node server.mjs`.
3. For real Claude and Tavily requests, run `bash start-live.sh`. Enter the two keys in that terminal when prompted; entry is hidden and the keys stay in the running process. Use the keys from your event accounts. Do not paste keys into ChatGPT, source code, GitHub, or a public demo. Entering keys and choosing Build my checklist can consume provider credits.
4. Open <http://127.0.0.1:8787>. Choose a project and select **Build my checklist**. **Live · sourced** means the server received usable responses from both providers. **Guided demo** means only the built-in checklist is being shown. Stop the server with Control+C.

Alternatively, supply both variables with your local environment tooling; see .env.example for their names. For example, if you create a private .env file, use `node --env-file=.env server.mjs`. Never commit .env. The app is deliberately bound to loopback and has no public write route. Do not expose this development server over the Internet. To turn it into a hosted live site, implement authentication and per-user rate limiting and place the two values in the hosting platform’s encrypted secret store.

## What the live request does
1. Node submits the predefined project query to Tavily and restricts results to detroitmi.gov. It rejects results from other hosts.
2. Claude receives only official excerpts and the selected scenario, not a person's address or documents. It drafts steps with numeric source references.
3. The server validates the shape and references, then returns official URLs beside each step. These references ground a draft but do not guarantee each inference; verify requirements with BSEED.
4. If keys or provider responses aren't usable, the page clearly shows the curated demo instead.

Run `node --test server.test.mjs` for no-credit checks of the integration contract, official-domain filtering and error behavior. The public/ directory can also be served as an interactive static demo, with no live keys or backend.

## 25-second demo
Select Opening a storefront. Show the eLAPS/City of Detroit sources and check off one step. Explain that Tavily retrieves official pages and Claude drafts the checklist in local live mode; show the mode badge so the audience can distinguish it from the curated demo.

## Build Day starter reference
The event QR links to https://github.com/lakshyaag-tavily/tavily-hackathon-starter. This project is an independent Node.js implementation using the same Claude and Tavily API key names. No upstream source or credentials are bundled.


## Demo video

[Watch the 27-second guided walkthrough](https://drive.google.com/file/d/1YrMa4f80KMaWVCZiV0ywscLsn002q_uh/view?usp=drive_link). It shows the curated permit checklist, not a live API run.
