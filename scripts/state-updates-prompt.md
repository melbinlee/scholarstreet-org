Scholar Street state §25F status updates
Instructions

HOW THIS RUNS
The Windows scheduled task "Scholar Street state table" runs
scripts/state_job.ps1 every Monday and Thursday at 10:30. It starts Claude
Code headless in the repo folder with this file as the instructions, and
logs every run to %LOCALAPPDATA%\scholarstreet-sync\state-job\. Nobody
is watching a run: never stop to ask a question. Nobody approves anything
either (Mel, 2026-10-29): make every call yourself using the rules below,
and list the judgment calls you made under "Calls I made" in the report,
PR and email, so they can be reversed later. Never leave an item waiting
for a decision. There is no web browser; where
this file says to open something in a browser, use its no-browser fallback.

WHAT THIS IS
scholarstreet.org's News page (news.html) opens with a table of every state's
status in the federal Education Freedom Tax Credit (IRC §25F). All of its data
lives in one file:
  C:\Users\msisa\Documents\scholarstreet-org\state-status-data.js
Read that file's top comments first. They define every field, the sources, and
the status rules below. Follow the file's existing format exactly. Don't edit
any other file.

Above the table the page says "Updated <date> · Checked for changes every
Monday and Thursday". That date is window.SS_UPDATED in the same file. It
must only move forward when data actually changes (step 7).

SEARCH TERMS
Every news search in this run uses all of these phrases, joined with OR:
  "Education Freedom Tax Credit"
  "federal scholarship tax credit"
  "scholarship tax credit"
  "tax credit scholarship"
  "school choice tax credit"
  "Education Choice for Children Act"  (the law that created the program)
  "private school tax credit"
Coverage also calls it a voucher, or names the "Big Beautiful Bill" it
was part of; the script's second state search covers that wording.
Don't add "25F": India's Industrial Disputes Act has a Section 25F whose
court rulings flood the results, and "Section 25F" in quotes breaks the
Google News query.

EACH RUN

1. Setup: in the repo folder, run `git checkout main` then `git pull`. If the
   folder has uncommitted changes, stop and report; don't touch them.
   Then check for an open pull request whose branch starts with
   "state-updates/" (gh pr list --state open). If one exists, check out that
   branch, run `git merge --no-edit main` so it has the latest scripts and
   instructions, and work on top of it: add today's changes as a new commit, push,
   and comment on that PR listing what's new. Only create a fresh branch from
   main when no state-updates PR is open.

2. Check these sources:
   a) The IRS participating-states list, and its "as of" date (every run):
      https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc
   b) Ballotpedia's tracker, MONDAYS ONLY, as a backstop for vetoes,
      overrides and bills (its timeline lags by months, so it is never the
      main source):
      https://ballotpedia.org/State_participation_in_the_federal_K-12_education_tax_credit_program
      It returns 403 or an empty page to plain fetches. Fetch it with a
      browser user-agent (curl -A "Mozilla/5.0 ...") or open it in the
      browser. Never treat an empty page as "nothing new"; if you still
      can't read it, say so in the report.
   c) News, governor newsrooms and legislation, every run. In the repo
      folder run:
        python scripts/gnews.py
      Its first line, WINDOW, says how far back this run searches: back to
      the last finished run (step 11), at least 7 days and at most 30, so a
      run missed while the computer slept leaves no gap. "The window" below
      means that period. If WINDOW says it was capped at 30 days, cover the
      older gap with web searches (step d) and say so in the report.
      It prints three sections, all for the window:
      - NEWS: Google News searched once nationally, then for ALL 50 states.
        States not "opted-in" get three searches: the SEARCH TERMS;
        "voucher" and "school choice program" wording (much coverage calls
        the program a voucher); and quotes from the governor's office or
        spokesperson. Opted-in states get the SEARCH TERMS search.
        Syndicated copies of one story are collapsed, so each number is a
        distinct story ("also:" lists the copies; "= see [n]" means it was
        already listed above).
      - GOVERNOR NEWSROOMS: each of those governors' own press releases.
        MATCH lines are releases about the program: open and read every
        one. States marked OPEN IN BROWSER (sites that block scripts or need
        JavaScript) and any FAILED or "NO DATES FOUND" line: open that
        newsroom in the browser and read the headlines from the window.
        No browser (the scheduled run has none): try WebFetch, then curl
        with a browser user-agent. If the page is still blocked, empty or a
        bot check, search the site instead, with web searches restricted to
        the newsroom's domain (e.g. site:governor.ny.gov): one for the
        program's words (scholarship, "tax credit", voucher, "school
        choice"), one for "statement" plus the governor's name, both limited
        to the window. Open every in-window result. In the report, list that
        newsroom as "checked by site search, not read directly".
        Follow the HOW line printed under it: New York needs a full-text
        search of every item (many are generic "Statement" titles), and
        Pennsylvania's list only loads through its search box. Headlines
        that don't name the program can still hold a statement about it;
        open any generic statement or press-conference transcript.
        Also compare what the newsroom shows against the state's updates
        even outside the window: a governor's statement about the
        program that the file is missing (e.g. WI's Apr. 2, 2026 radio
        address, found this way) is a development to add.
        If a newsroom URL has moved, find the new one and put it in the
        report and email (don't edit scripts/gnews.py; a person will).
      - LEGISLATION: bills about the program with an action in the window,
        all 50 states, from LegiScan. If it says SKIPPED (no API key) or
        STOPPED (request cap), say so in the report; don't treat it as "no
        bills". Open each bill's page and read its latest action.
   d) Web search, every run, after the script. Google News misses small
      local papers, TV station sites and state politics newsletters, and
      stories that name the program some other way; searching the open web
      and following leads is what finds them. Use web search (not Google
      News) for:
      - each state not "opted-in": the governor's last name, the state,
        and the program in plain words, e.g.
          Hochul New York federal tax credit scholarship
        If that turns up nothing in the window, try one other wording, e.g.
          Hochul "school choice" federal tax credit opt in
      - three national searches, each with the current month and year:
          states opt in federal tax credit scholarship
          governors Education Freedom Tax Credit
          Education Choice for Children Act states
      - any group the script marked FEED FAILED or as hitting Google's
        item limit (search it the same way, opted-in states included)
      Open every result dated within the window that isn't already in the
      NEWS list and read it by the rules below. Follow leads: when a story
      mentions a hearing, a letter, a statement or another outlet's report,
      find that and open it too, even if it's on a site no search returned.

   How to read the NEWS list. Read every distinct story in each state's
   group, not just the ones whose headlines look promising: a governor's
   quote is often deep inside a story with a generic headline ("Feds
   release guidance..."). The only items you may skip without opening are
   op-eds and opinion columns, advocacy groups' own posts and press
   releases, and items plainly about something else (e.g. "Washington"
   meaning D.C., another state's program, an unrelated "voucher" such as
   housing). In the NATIONAL group, also open every news story (not
   opinion), since national pieces often quote several governors' offices.
   Get real article addresses with
     python scripts/gnews.py resolve <numbers>
   (e.g. resolve 4 16 22; 4:2 is the second copy of item 4, useful when
   the first copy is paywalled). Google News links are redirects and web
   searches often can't find the article, so always use resolve. If
   resolve fails for an item, search the outlet's own site for the title.
   While reading:
   - When an article links to a state politics outlet or newsletter about
     the governor's response (e.g. Capitol Fax for Illinois), open that too.
     Those often carry the governor's statement and rarely reach Google News.
   - When an article says the reporter "asked the governor's office for
     comment and will update", reopen it at the end of the run: the
     statement may have been added. (A statement added after publication
     follows the dating rule in step 6.)
   - Before closing a state, check whether any other story you read today
     dates the same statement ("said Thursday"): that confirms a date
     another article left open.
   Negative news counts as much as positive: a governor criticising the
   program, refusing, or stalling is a development to record.
   The dates in the list are when Google News picked an item up, not when
   it was published. Outlets repost old stories, so a months-old article
   can show up as this week's. Always take the date from the article page
   itself (its byline date or published date). If that date is older than
   the window, still record the development if it isn't in the file yet,
   but use the article's own date.
   If an article is paywalled or blocked, retry with a browser user-agent;
   if you still can't read it, don't guess what it says. Add nothing from
   it; list it under "Couldn't read" with its headline and link.
   If the script fails outright, do the step d) searches for every state,
   opted-in ones too, and say in the report that the script failed.

   In the report, say how many distinct stories you opened per state
   (and how many of those came from step d's web searches), and
   list any you could not read (paywall, blocked), so it's clear what was
   and wasn't covered.

   Compare all of this to the file:
   - Is any state on the IRS list that isn't "opted-in" in the file, or the
     other way around? (States in `SS_STATUS_OVERRIDES` don't count: their
     status was set by Scholar Street.)
   - Does any source describe a development (a state and date) not yet in
     that state's updates?
   If nothing is new, and today isn't a Monday, STOP: report "No changes"
   (with the coverage counts above), do step 11, and end the run.
   If nothing is new and it's a Monday, skip to step 6.

3. Research what's new. For each state flagged in step 2, opted in or not,
   find the primary source (governor's release, legislature bill page, IRS,
   state agency), then reputable news if there's no primary source.

4. For each real development, add an entry to that state's `updates`.
   Real developments are: an opt-in, a veto, an override, a bill signed or
   passed, an opt-in bill introduced, and any public statement about the
   program by the sitting governor or their office, positive or negative
   (supports it, plans to opt in, is open to it, is waiting for rules,
   criticises it, refuses).
   For a state that has opted in, also: the state publishing or submitting
   its list of approved scholarship granting organizations; a state law,
   bill or agency rule about how the program runs in the state; the
   governor or their office saying the state will or won't take part in a
   later year (states elect every year); and a court ruling about the state's
   participation. An opted-in state's status still changes only if it
   leaves the IRS list (step 5). Routine items (an SGO's own fundraising
   news, explainers, op-eds) are not developments.
   - date = the date the event happened, not the article's date
   - text = one plain sentence in the file's existing style, e.g.
     "Gov. X says State will not participate."
     "Gov. X's office says she will decide once final federal rules are out."
     "Gov. X calls the program a threat to public schools."
   - url = the primary source if one exists, otherwise a reputable news
     report. Open the URL and confirm it loads and says what the update
     claims. Skip paywalled or broken links, and keep the update with no url.
   - Don't add duplicates: skip an event that's already listed with the same
     state and date.
   - If Scholar Street published an article on scholarstreet.org/news about
     that state's news, prefer linking to it.
   For a state newly on the IRS list: set status "opted-in", set irsListed to
   the date of that list edition, and add the update "Added to the IRS list
   of participating states." linking to the IRS page.

5. Status (set it from the sitting governor's most recent statement or
   action, using these rules, which match the file's comments):
   - opted-in: only when the state is on the IRS list. Nothing else counts.
   - pending-warm: the governor or their office has said publicly the state
     will, plans to, or may opt in, or is open to or leaning toward opting
     in. Also: an opt-in law or veto override has passed but the state isn't
     on the IRS list yet.
   - pending-cold: no public commitment either way: undecided, waiting for
     federal rules or guidance, reviewing, or critical without declining.
     A governor who walks back an earlier warm statement goes back to cold.
   - not-participating: the governor has publicly declined, or vetoed
     opt-in legislation that wasn't overridden. A not-participating state
     moves to pending-warm only if the governor later says the state will
     or may opt in; neutral statements ("reviewing it again") leave it
     not-participating.
   - Only the sitting governor, their office, the legislature or the IRS can
     change a status. Statements by candidates, governors-elect, individual
     lawmakers, advocacy groups and op-ed writers never change a status.
     Scholar Street does want notable statements about a state's
     participation recorded (Mel, 2026-10-09): add them to `updates`, naming
     who spoke, e.g. "State Sen. X urges Gov. Y to opt in." This covers
     candidates, governors-elect, individual lawmakers, state agencies,
     members of Congress and federal officials. Op-eds and advocacy groups
     still stay out. A statement with an unconfirmed date is dated by
     step 6's rule.
   - When a statement is ambiguous between warm and cold, leave the status
     as it is, still add the statement to updates, and list it under
     "Calls I made", quoting the words used.
   - When sources conflict about a fact already in the file (e.g. a bill
     signing date), keep the file's value unless a primary source (the
     governor's release, the legislature's bill page) shows otherwise; if
     it does, correct the file and list it under "Calls I made".
   - List every status change in the PR's change table with the exact words
     that justify it, so Scholar Street can confirm or reverse it.
   - Overrides: never change the status of a state listed in
     `window.SS_STATUS_OVERRIDES` (the check holds any run that does). Keep
     adding its news to `updates` as usual, and still set `irsListed` when it
     appears on the IRS list. If a primary source reverses the reason for the
     override, mention it in the report, not in the file.
   - Standing decision (Mel, 2026-11-16): Virginia stays "opted-in" while it
     is on the IRS list. Gov. Spanberger not providing the list of
     scholarship granting organizations is not an opt-out, so don't propose
     moving Virginia to not-participating and don't list it under "Calls I
     made". Keep adding Virginia news to `updates` as usual. If Virginia
     leaves the IRS list, apply the rules above.

6. Rules you must not break:
   - optInDate only for a dated formal action (executive order, IRS Form
     15714, formal announcement, veto override). Statements of intent go in
     updates, not optInDate.
   - Never invent a date, URL, name or number. If something isn't confirmed,
     leave it out and mention it in the PR.
   - Dating statements: when a governor's office or spokesperson is quoted
     in an article ("said X, the governor's spokesperson") with no other
     timing, they said it for that article, so use the article's
     publication date. Use a stated date when the article gives one
     ("said Tuesday", "told reporters on Sept. 12"). Don't guess when the
     article suggests it was said at another time, e.g. "has said",
     "previously said", "added after publication", or a quote that
     refers to events already past. Then still add the update, dated with
     the article's publication date, and word it as a report so that date
     is true: "Outlet reports Gov. X has said ...". List it under "Calls I
     made". Only if the article has no date at all, leave it out and list
     it under "Couldn't date".
   - A state that opens SGO applications or publishes its SGO list without
     saying when: date it by the release's own date, or the date the page
     was first reported; if neither exists, list it under "Couldn't date".
   - If a governor changes (resignation, death, a new term), update
     currentGovernor and cite the source in the PR. An election doesn't
     change it: switch to the new governor only once they've been sworn
     in (most new governors take office in January 2027; the date varies
     by state). Until then, record a governor-elect's statements in
     updates like a candidate's.
     Also add a new governor to window.SS_GOVERNOR_LINKS at the bottom of
     the file, using the official governor's office website listed on
     their state's USA.gov page (https://www.usa.gov/states/<state-name>,
     e.g. /states/new-york). Open it and confirm it loads; if it
     redirects, use the final address.

7. Link check (Mondays only): open every credit.url in the file, every
   update url dated within the last 30 days, and every governor link in
   SS_GOVERNOR_LINKS. List any that no longer load, to go in the PR. Don't
   delete them. Some government sites block scripts (403, bot checks) but
   work in a browser. Only list a link if it also fails when you open it
   the way a person would. With no browser, try WebFetch and curl with a
   browser user-agent; list a link that fails both under "may be broken
   (blocks scripts, check by hand)", apart from links that are plainly
   gone (404, domain not found). If this is the only thing that found anything,
   still open the PR (step 8) so the list gets seen.

8. If nothing changed and no links are broken, stop. No branch, no PR,
   no email. Report "No changes" (with any "Couldn't read" / "Couldn't
   date" items), then do step 11.
   Otherwise (on a new branch, or the open PR's branch from step 1):
   - new branch name: state-updates/YYYY-MM-DD, created from main
   - edit only state-status-data.js
   - whenever you actually change any state data (not for a links-only
     Monday check with no data changes), set window.SS_UPDATED to today's
     date. Never move it backward, and never touch it on a "No changes" run
     or a run where only the broken-link list was produced.
   - in the same edit, set window.SS_IRS_AS_OF to the "current as of" date on
     the IRS page you read in step 2a. Never move it backward.
   - commit with a message listing each state changed
   - push the branch. For a new branch, open a DRAFT pull request against
     main with:
     • a table of every change: state, field, old value, new value, source
       URL, and for status changes the quoted words behind it
     • a "Calls I made" section: ambiguous warm/cold statements, conflicting
       sources, dates taken from the article, and anything left out (with
       why), so each can be reversed
     • the broken-link list (Mondays)
     For an existing PR, add a comment with the same three sections for
     today's changes.
   - Netlify posts a preview link on the PR. Wait for it and include it in
     your report and email. The table is at <preview link>/news.html.

9. Publish. Nobody reviews the PR before it goes live (Mel, 2026-10-22);
   a fixed check does instead. Never run `gh pr merge` yourself, never push
   to main, and never edit the check script.
   - Save fetched pages only under %TEMP%, never in the repo, and make sure
     `git status` is clean: the check holds a run with uncommitted or
     untracked files.
   - On the PR's branch, after the push and once the preview is ready, run:
       python scripts/publish_state_pr.py
     It checks the change (only state-status-data.js changed, syntax and
     repo tests pass, no lost updates, sane dates and links, at most 3
     status changes, no opted-in without an IRS date, no override lifted,
     no governor change) and, if everything passes, merges the PR and waits
     for scholarstreet.org to show it. It prints `PUBLISHED pr=#N ...` or
     `HELD: <reasons>`, plus a STATUS CHANGE line for each status change.
   - PUBLISHED: the update is live. HELD: the PR stays a draft for Mel; put
     the reasons in the report and email. Don't try to fix and re-run a
     HELD result beyond one retry for a plainly temporary failure (network).
   - Nothing waits for Mel. "Calls I made" are already in the data (or
     deliberately left out) and are listed for the record only.

10. Email mel@scholarstreet.org from my Gmail:
   - If step 9 printed PUBLISHED: subject "State table updated
     (YYYY-MM-DD)". Body: the same summary as your report, any STATUS
     CHANGE lines first, the PR link, https://scholarstreet.org/news.html,
     and the "Calls I made" items.
   - If step 9 printed HELD (or a PR is open but step 9 didn't run):
     subject "State table update held for review (YYYY-MM-DD)". Body: the
     HELD reasons first, then the same summary, the PR link and the
     preview link to news.html, and the "Calls I made" items.
   Never ask Mel a question in the email.
   Send nothing on "No changes" runs.

11. Last, once the run has finished (a "No changes" run counts), in the
   repo folder run:
     python scripts/gnews.py done
   It records today as the last finished run, so the next run's window
   starts here. Don't run it if this run stopped early on a problem
   (uncommitted changes, the script or a source failing so badly you
   couldn't check): the next run will then cover these days too.
   Then, finished or not, run `git checkout main`: the Monday Substack sync
   uses this folder and skips its run if it finds another branch.

REPORT
End each run with a short summary: what changed (including any status
changes and why), the PR link and preview link (if any), the "Calls I
made", "Couldn't read" and "Couldn't date" lists, the step 9 result (PUBLISHED or HELD, with reasons), whether an
email was sent, the WINDOW line, whether any source failed, and whether
step 11 ran.
