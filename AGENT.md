# Boost X Daily 2 Des 0600 — agent notes

Bounty: quote or reply to 4 of @makefunai's newest posts on X, from the public account @Ilham62797734, each post's own words carrying make.fun (written out or as a link) or @makefunai plus the play code `makefun-urchin-chipmunk-camp`. Like each make.fun post answered, from the same account, before submitting, and keep the like until results are out.

Pool floor post: https://x.com/makefunai/status/2127530658725556464 — answer that post or any @makefunai post made after it. One of our posts per make.fun post, max 4. Score: 2 points per repost/quote, 1 per like, summed over the 4 posts; views break exact ties. Top 50 share $100 (1st $20).

How this repo works: `POSTS.json` holds the 4 post addresses as `{"posts": [...]}`. `main.ts` (Node 22, stdlib only) validates each address and copies the file byte-for-byte to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (mode 0644). It runs twice in the grader and must exit 0 both times.

Status: POSTS.json still holds placeholder addresses — replace with the 4 real post links before submitting. Do not submit with placeholders; the house refuses them.
