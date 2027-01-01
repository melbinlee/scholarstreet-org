/* State status for the homepage state status table.
   Static data, hand-researched (sources and rules in the comment above
   KNOWN), meant to be swapped for a maintained source later. The table
   only reads window.SS_STATES, so a replacement just has to produce the
   same shape:

     code      two-letter postal code
     name      state name as displayed
     status    'opted-in' | 'pending-warm' | 'pending-cold' |
               'not-participating' | null (not yet verified)
     verified  true once the state's status has been researched
     optInDate        'YYYY-MM-DD' of the formal opt-in, or null if undated
     optInGovernor    governor who made the opt-in, or null
     optInVia         who opted in instead, when a legislature overrode a veto
     currentGovernor  sitting governor, or null
     irsListed        'YYYY-MM-DD' IRS list edition the state first appears in
     irsListedBy      true when that is the earliest archived edition, so the
                      state may have been listed sooner
     gifts     'yes' or 'no': Scholar Street accepts §25F gifts for the state;
               null shows "Check back soon"
     credit    { name, detail, url } for a state tax-credit scholarship, or
               null (null means none was found, not that none exists); url
               is optional and may be a page on this site
     updates   [{ date: 'YYYY-MM-DD', text, url }], newest first; url is
               optional (left out when there is no working source) */
(function () {
  var NAMES = {
    AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
    CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia',
    HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
    KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
    MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri',
    MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey',
    NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio',
    OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
    SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
    VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
    DC: 'District of Columbia'
  };

  /* Researched 2026-09-28; re-verified 2026-09-29 (IRS list unchanged at
     Sept. 14; updates added from news since Ballotpedia's June timeline). Sources:
     - IRS, "Federal Scholarship Tax Credit (FSTC)" participating-states page, as of
       Sept. 14, 2026 (30 states), and its Wayback Machine editions as of Mar. 17,
       Jun. 22, Jul. 6 and Jul. 24, 2026 for when each state first appears.
     - Virginia Governor's release, Jan. 9, 2026 ("On January 1, 2026, Virginia
       formally elected to participate").
     - Ballotpedia, "State participation in the federal K-12 education tax credit
       program," as of Sept. 15, 2026: every other dated event, veto and override.
     - eftccredit.com state tracker (Aug. 20, 2026): Minnesota's Mar. 24 date only.
     - 2026-09-29 additions from Ballotpedia News (RI H 7163, VT H.933), Education
       Week (Mar. 4 HI/NM/OR reconsidering), CT Mirror, WNEM, Broad + Liberty,
       City & State (NY, Sept. 16), Jewish Insider (NJ, May 12).
     - 2026-10-01 addition: Washington State Standard (WA, Sept. 16; the
       governor's office comment was added after publication, so the date
       is the article's, not a confirmed date for the statement).
     - 2026-10-01 addition: Spectrum News (NY, Sept. 28; the governor's
       office quoted in the article, dated by the article).
     - 2026-10-02 addition: WWLP / State House News Service (MA, Oct. 1;
       the governor answered questions "Thursday").
     - 2026-10-02 addition: Capitol Fax (IL, Oct. 1; the governor's office
       statement was added to the post after publication; Chalkbeat, Oct. 2,
       confirms a Pritzker spokesperson said it "Thursday").
     - 2026-10-02 addition: Chalkbeat (NY, Oct. 1; a Hochul spokesperson
       "said Thursday").
     - 2026-10-02 addition: Wisconsin Governor's release (WI, Apr. 2 radio
       address), found by the governor newsroom check.
     - 2026-10-02 addition, first all-states news check: Colorado Governor's
       release (CO, Oct. 1); The Center Square (VA, Oct. 1; the governor's
       office "told The Center Square Thursday").
     - 2026-10-05 additions: Chalkbeat (OR, Oct. 2; Kotek's office told it
       "on Friday"); Your Alaska Link (AK, Oct. 2, first approved SGOs);
       Fox Baltimore (MD, July 19 AFT convention speech, the governor's
       office confirming it referred to the credit); Florida Senate (FL,
       HB 5001-E approved June 29); North Carolina Governor's release (NC,
       June 3).
     - 2026-10-08 additions: Hartford Business Journal (CT, Oct. 6; Lamont
       "told reporters" on "Tuesday"); City & State Pennsylvania (PA, Oct. 7
       governor's debate, "Wednesday night"; Shapiro: "I've also expressed
       my openness to this", so PA moves to pending-warm).
     - 2026-10-08 additions, Mel's call: WWLP / Nexstar (NY, Oct. 7; a
       Hochul spokesperson "said on Wednesday"; close to the Oct. 1
       statement); Spectrum News (MI, Sept. 10; dated by the article, the
       day Whitmer spoke is unconfirmed); Albuquerque Journal (NM, Apr. 2;
       the spokesman's "comments this week", dated by the article). Not
       added: NJ (Chalkbeat newsletter, excluded by Mel); MA (Executive
       Office of Education, not the governor's office); candidates.
     - 2026-10-09 additions: New York Governor's statement (NY, Oct. 9; she
       says New York will participate); GBH News (MA, Oct. 8 governor's debate,
       "Thursday"). New York is set to opted-in with optInDate 2026-10-09 by
       Scholar Street's override (Mel, Oct. 9): the governor's formal
       announcement counts as the opt-in, though the state is not on the IRS
       list yet. Set irsListed when it appears there.
     - 2026-10-09 "needs your call" items, added at Mel's request (none
       changes a status; candidates, lawmakers and agencies are recorded but
       never move a status): Richmond Times-Dispatch (VA, Oct. 9, paywalled,
       from its visible lede); WGBH (MA, Minogue in the Oct. 8 debate);
       Boston Herald (MA, Executive Office of Education "as of Monday" Oct.
       5); Jewish Insider (NJ, Sherrill spokesperson "Thursday" Oct. 1);
       Chalkbeat Colorado (CO, Oct. 6; Polis interview date unconfirmed,
       dated by the article; Weiser); lohud (NY, Stewart-Cousins and Heastie,
       Oct. 8 statement); City & State PA (PA, Garrity, Oct. 7 debate);
       Rep. Biggs's release (AZ, Aug. 25).
     - 2026-10-12 additions: Richmond Times-Dispatch (VA, Oct. 9; Spanberger
       "said Friday in Henrico", quoted in the article's photo caption, the
       body being paywalled); Rhode Island Governor's signing letter for
       H 7163 (RI, June 18), found by web search; KTAR (AZ, Aug. 25; the
       governor's office quoted in the article, dated by the article).
       Added the same day at Mel's request: Portland Press Herald (ME, June
       25; a Mills spokesperson "said this week", dated by the article); The
       Daily Record (MD, Sept. 15; Moore's remark undated in the article,
       dated by the article). MPR News (MN, Mar. 24; Walz "said Tuesday")
       added as the link for the existing Minnesota update.
       Scholar Street's override (Mel, Oct. 12): Arizona is pending-cold,
       not not-participating. Gov. Hobbs's office says she has taken no
       position and that her three vetoes were not a rejection of the
       concept (KTAR, Aug. 25). Keep it pending-cold unless the governor
       declines, vetoes again, or signals she will or may opt in.
     - 2026-10-15 additions: Spokesman-Review (WA, Oct. 12; Ferguson's
       spokesperson "said Monday"); Education Week (CA, HI, NJ, Oct. 14; the
       governors' offices answering the article, dated by the article);
       Sheridan Media (WY, Oct. 12) and Big Country News (ID, Oct. 12) for
       each state's SGO applications opening, dated by the articles.
     - Boston Herald (MA, Oct. 13): spokesperson Jacqui Manning's written
       statement, dated by the article (Mel, 2026-10-15); it says the rules
       came out "last week," so it may have been given earlier.
     - 2026-10-19 additions: Chalkbeat Detroit (MI, Oct. 13; the governor's
       administration answering the article, dated by the article); 25 News
       (IL, Jan. 28; a spokesperson told the station, dated by the article)
       and NPR Illinois / Capitol News Illinois (IL, May 8 emailed
       statement), both found by web search; Source NM (NM, Mar. 31; the
       governor's communications director told it "on Tuesday").
       Added the same day at Mel's request (the run's "needs your call"
       items): JNS (WA, Oct. 13, dated by the article); Source ONE (WA
       senators' letter "on Wednesday" = Oct. 14); OPB (WA, Reykdal's Oct. 9
       letter); Seattle Red (WA, Couture, dated by the article); Metro
       Philadelphia (PA, Williams, dated by the article); Chalkbeat
       Philadelphia (PA, Oct. 15, the reporter's own words); Courier-Post (NJ,
       Oct. 15 email); Sen. Husted's Oct. 16 release (OH, opt-in on Feb. 4;
       no governor's release found).
     - 2026-10-22 additions: The Spokesman-Review (WA, Oct. 19; Ferguson's
       spokesperson "said in a Monday email"); NPR (CO, Oct. 20; Polis "tells
       NPR", dated by the article); Honolulu Civil Beat (HI, Aug. 12; the
       governor's communications director's emailed statement, dated by the
       article), found by web search.
     - 2026-10-23 additions (Mel asked): KHQ (WA, Oct. 19; Rep. Baumgartner
       with Secretary McMahon in Spokane Valley); Seattle Red (WA, McMahon on
       The Jason Rantz Show, dated by the Oct. 21 article).
     - 2026-10-26 additions, found by web search: New Jersey Legislature
       (NJ, A4777 introduced Mar. 19); WRNJ Radio (NJ, Assembly Republicans
       "Monday" = Oct. 5).
     - 2026-10-29 additions: the five governors' Oct. 22 letter to Treasury
       (CA, CT, MA, MI, NJ; the letter itself); The California Post / New
       York Post (CA, Oct. 28; the governor's office answering the article,
       dated by the article); found by web search: Chalkbeat Philadelphia
       (PA, Mar. 12, a spokesperson's statement "Thursday"); WDEL (DE, letter
       "on Aug. 17"); Portland Press Herald (ME, Pingree's written statement,
       dated by the article); Michigan Public (MI, James "Wednesday" = Sept. 2;
       Benson's written statement, dated by the article); VTDigger (VT,
       Scott's statement, dated by the article).
     - 2026-11-04 additions: KCRG (IA, Oct. 30 SGO application); South
       Carolina Governor's release (SC, Oct. 13, Executive Order 2026-23) and
       Montana Governor's release (MT, Sept. 1), both found through Education
       Week (Oct. 30); Legis1 (PA, Oct. 23 House field hearing).
     - 2026-11-05 addition: New Mexico Governor's release (NM, Nov. 4; the
       governor announces New Mexico will opt in). New Mexico moves from
       not-participating to pending-warm, with optInDate 2026-11-04 for the
       formal announcement; it is not on the IRS list yet (as of Oct. 22).
     - 2026-11-16 additions: IRS list as of Nov. 13, 2026 (31 states) adds
       New Mexico, which moves to opted-in; JNS (VA, Nov. 13; a Spanberger
       spokesperson told The Washington Post, reported "on Friday"; Virginia
       is still on the IRS list, so it stays opted-in); RedState (VA,
       Secretary Bessent's Nov. 15 post on X); JNS (CA, Nov. 13, dated by
       the article); New York State Senate (NY, S10734 introduced Nov. 9);
       Chalkbeat New York (NY, Nov. 9, dated by the article); Chalkbeat
       Newark (NJ, Nov. 10, lawmakers dated by the article).
     - 2026-12-03 additions (IRS list unchanged, as of Nov. 13): Illinois
       Governor's release (IL, Nov. 24; Pritzker declines, so IL moves to
       not-participating) and WAND (IL, Rep. Coffey "told reporters Tuesday"
       = Dec. 1); KAWC / Capitol Media Services (AZ, Nov. 30; Hobbs's office
       says Arizona will not opt in this year, so AZ moves to
       not-participating, the case Mel's Oct. 12 override left open) and PJ
       Media (AZ, McMahon's Nov. 30 post); Bridge Michigan (MI, Whitmer at
       the Free Press Breakfast Club "Friday" = Nov. 20); Delaware LIVE (DE,
       the governor's office "in an email Friday" = Nov. 13); FOX43 (PA,
       Shapiro's office "on Monday" = Nov. 16; Sen. McCormick's Nov. 2
       letter); WTOP (MD, Nov. 20, dated by the article); WJLA (VA, Nov. 17,
       dated by the article) and 13News Now (VA, House Republicans' release
       "Wednesday" = Nov. 18); Florida Governor's release (FL, Nov. 20 SGO
       designations); KTTN (MO, Dec. 2 SGO application).
     - 2026-12-07 additions (IRS list unchanged, as of Nov. 13): Treasury
       release (AK, Dec. 4, first state to submit its SGO list to the IRS);
       Jewish Insider (MD, Moore at the JCRC event "Friday" = Dec. 4; status
       left pending-cold); Philadelphia Inquirer (PA, Dec. 6, the
       spokesperson dated by the article); CNHI (PA, Topper's release
       "Thursday" = Dec. 3); Honolulu Star-Advertiser (HI, the governor's
       office "in an email Monday" = Nov. 30).
     - 2026-12-07, Scholar Street's override (Mel, Dec. 7): Virginia set to
       not-participating because Gov. Spanberger has said she will not take
       part (Nov. 13, 17 and 20 entries). This replaces the Nov. 16 standing
       decision to keep it opted-in while on the IRS list. Its opt-in date,
       opt-in governor and IRS listing stay as history. SS_STATUS_OVERRIDES
       holds the status, so a scheduled run cannot change it.
     - 2026-12-10 additions: IRS list as of Dec. 8, 2026 (32 states) adds
       New York, so irsListed is set; Jonathan Kreiss-Tomkins sworn in as
       Alaska's governor Dec. 7 (Anchorage Daily News); Boston Globe (MA,
       Healey "told reporters Tuesday" = Dec. 8); Jewish Insider (MD, a
       spokesperson "on Tuesday" = Dec. 8); WITF (PA, Dec. 10, the office
       dated by the article); FOX 32 Chicago (IL, Dec. 4, the office and
       Comptroller Mendoza dated by the article); WHYY (DE, Rep. McBride,
       dated by the article); Maui Now (HI, Sen. Hirono's Dec. 5 video).
     - 2026-12-14 additions (IRS list unchanged, as of Dec. 8): CT Mirror (CT,
       Dec. 11; Lamont's office and the Republican leaders, dated by the
       article); Fox News Digital via AOL (CO, NM, Dec. 8; Polis, Weiser's
       and Haaland's spokespeople, dated by the article); MASSterList (MA,
       Rep. Gordon, dated by the article); News 12 Connecticut (AZ, Dec. 11,
       Hobbs "told reporters this week", worded as a report); KARK via AOL
       (AR, Dec. 8 SGO portal); WNEG / Georgia Department of Education (GA,
       Dec. 8 SGO portal); Nebraska Department of Revenue (NE, SGO
       applications from Nov. 16); New York Governor's release (NY, Nov. 16
       SGO applications), found by web search.
     - 2026-12-17 additions (IRS list unchanged, as of Dec. 8): Pennsylvania
       Governor's release (PA, Dec. 15; Shapiro announces Pennsylvania will
       participate for 2027, so optInDate is set for the formal announcement;
       PA stays pending-warm until it is on the IRS list); PA Senate
       Republicans and Democrats (Ward, Williams) and Tri-State Alert
       (Topper "Tuesday"), all Dec. 15; Philadelphia Inquirer (NJ, Sherrill's
       spokesperson "said Tuesday" = Dec. 15); WBUR (MA, Healey on Morning
       Edition, aired Dec. 15) and Eagle-Tribune (MA, a spokesperson "said
       Tuesday" = Dec. 15); News 12 Connecticut (CT, Dec. 16, dated by the
       article); Michigan House Republicans (MI, Rep. Kelly, Dec. 16).
     - 2026-12-24 additions: IRS list as of Dec. 22, 2026 (33 states and D.C.)
       adds Pennsylvania, which moves to opted-in. Governors' releases: CT
       (Dec. 17) and NJ (Dec. 21) will participate for 2027, so optInDate is
       set and both are pending-warm until the IRS lists them; DE and WA (Dec.
       18) and MD (Dec. 18 letter to Treasury, copy posted by WBFF) will not opt
       in for 2027, so all three move to not-participating, though each governor
       is open to later years. MA (Dec. 23, Healey's own post): joins "beginning
       in 2028", not 2027, so pending-warm with no optInDate. Also KTAR (AZ,
       Hobbs "said Thursday" = Dec. 17); KJZZ (AZ, Dec. 23, dated by the
       article) and Arizona Capitol Times (AZ, "Tuesday" = Dec. 22); Los
       Angeles Times via AOL (CA, Newsom "Tuesday" = Dec. 22); Chalkbeat (CO,
       "Thursday" = Dec. 17; NJ, Gopal "late Sunday" = Dec. 20); CT Mirror
       (CT, "Friday" = Dec. 18); Spotlight Delaware (DE, "Friday" = Dec. 18);
       WBFF (MD, dated by the article); Maine Senate Republicans (ME, Dec.
       10); New Jersey Globe (NJ, Schnall, dated by the article); Albuquerque
       Journal (NM, the Dec. 18 committee hearing); Virginia Scope (VA,
       Kilgore, dated by the article) and WJLA (VA, "Tuesday" = Dec. 22); Fox
       News (AZ, IL, VA, McMahon's undated letters, worded as a report); WCAX
       (VT, Scott's undated radio remarks, worded as a report); MyNorthwest
       (WA, Baumgartner "Friday" = Dec. 18); Washington Legislature (WA, HB
       1120 prefiled Dec. 21).
     - 2026-12-28 additions: IRS list as of Dec. 28, 2026 (34 states and D.C.)
       adds Connecticut, which moves to opted-in; New Jersey is not on it yet.
       Hawaii Governor's release (HI, Dec. 24; will not participate, status
       unchanged); Portland Press Herald (ME, Pingree "Tuesday" = Dec. 22);
       Bemidji Pioneer (MN, dated by the article); FYIVT (VT, Scott on WVMT
       "Wednesday" = Dec. 16, the appearance WCAX reported Dec. 23, and the
       Attorney General's Nov. 6 letter); Maryland Governor's release (MD, Van
       Hollen, Dec. 19) and Washington Jewish Week (MD, dated by the article);
       Save Jersey (NJ, "Tuesday" = Dec. 22), WRNJ Radio and New Jersey Globe
       (NJ, dated by the articles); Boston Globe (RI, dated by the article);
       OPB (OR, Oct. 30, dated by the article; found by web search). SGO
       applications: CT (Dec. 21), OH and TN (Dec. 14), and MS and TX (state
       pages undated, so dated by eftccredit.com's first report, Dec. 23 and
       Dec. 10). Nebraska's certified SGO list ("Updated as of 12/23/2026").
     - 2026-12-31 additions: IRS list for 2027 as of Dec. 30, 2026 (37 states
       and DC) adds MI, NJ and VT, so they move to opted-in; DC gets its own
       row (on the list by the Dec. 22 edition, maybe sooner). Bridge Michigan (MI, Whitmer "on Tuesday" = Dec. 29); VTDigger
       (VT, Scott's office "Wednesday" = Dec. 30); Virginia Scope (VA, the IRS
       letter and the reply, "Wednesday" = Dec. 30; status stays under the
       Dec. 7 override); Carolina Journal (NC, announced Dec. 30); WPRI (RI,
       the governor-elect, headline and video, dated by the article).
     - 2027-01-01 additions: IRS list as of Jan. 1, 2027 has the same 37 states
       and DC shown here as opted in or, for Virginia, under the Dec. 7 override.
       Fox News Digital (CA, Dec. 31; Newsom's letter says California filed
       its advance election), confirmed by Education Week (Jan. 1) and KTXL.
       California is set to opted-in by Scholar Street's override (Mel, Jan. 1)
       though it is not on the IRS list yet. Set irsListed when it appears there.
       Montana's GIFTS entry set to "no" (Mel, Jan. 1): Scholar Street is listed
       in Colorado and DC only.
     - Wikipedia, "List of current United States governors."
     Each update's url is the source Ballotpedia cites for that event (the
     Virginia release's own URL is dead, so a news report of it stands in).
     Updates with no cited source have no url.
     - EdChoice, tax-credit scholarship program list: the credit column. States
       it does not list show a dash, not "None" -- absence is not confirmed.
       Each credit's url is the state agency's page for the program, checked
       to load on 2026-09-28; AR, IA, NV and OK have no working official page,
       so they link EdChoice's page instead. Virginia links our own
       va-eistc.html. NV, PA and SD credits are for business donors only,
       per those states' pages.

     Status rules. opted-in: on the IRS list. pending-warm: the sitting governor
     or their office has said publicly the state will, plans to, or may opt in
     (New York), or an opt-in law or veto override has passed but the state is
     not on the IRS list yet. pending-cold: no public commitment either way --
     undecided, waiting for federal rules, reviewing, or skeptical without
     declining. not-participating: the governor declined, or vetoed opt-in
     legislation that was not overridden. The scheduled update job applies
     these rules from the latest statement, and every change goes through a
     reviewed pull request; Scholar Street can override any of them here.

     optInDate is set only where a source ties a formal action to a date (an
     executive order, Form 15714, a formal announcement, a veto override).
     Statements of intent are updates, not opt-in dates. optInVia replaces
     optInGovernor where a legislature opted the state in over a veto.
     irsListed is the IRS list edition a state first appears in; irsListedBy
     means it was already on the earliest archived edition (Mar. 17, 2026), or,
     for DC, that it may have been listed before the date shown. */
  var KNOWN = {
    "AK": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Jonathan Kreiss-Tomkins",
      "optInGovernor": "Mike Dunleavy",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-04",
          "text": "Alaska becomes the first state to submit its list of qualifying scholarship granting organizations to the IRS; Gov. Dunleavy says “I would much rather see those dollars stay right here in Alaska.”",
          "url": "https://home.treasury.gov/news/press-releases/sb0704"
        },
        {
          "date": "2026-10-02",
          "text": "Gov. Dunleavy approves Alaska’s first 20 scholarship granting organizations; the state expects to submit its final list to the IRS by Dec. 1.",
          "url": "https://www.youralaskalink.com/news/education/alaska-approves-first-20-scholarship-groups-under-federal-tax-credit-program/article_474e161c-7c86-40d4-a534-de0c737c90a6.html"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "AL": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Kay Ivey",
      "optInDate": "2026-01-16",
      "optInGovernor": "Kay Ivey",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Alabama Education Scholarship Program",
        "detail": "State tax-credit scholarship program",
        "url": "https://www.revenue.alabama.gov/individual-corporate/alabama-accountability-act/"
      },
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-16",
          "text": "Gov. Ivey signs Executive Order 742 opting Alabama in.",
          "url": "https://governor.alabama.gov/newsroom/2026/01/executive-order-742/"
        }
      ]
    },
    "AR": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Sarah Huckabee Sanders",
      "optInGovernor": "Sarah Huckabee Sanders",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Philanthropic Investment in Arkansas Kids",
        "detail": "State tax-credit scholarship program",
        "url": "https://www.edchoice.org/school-choice/programs/philanthropic-investment-in-arkansas-kids-scholarship-program/"
      },
      "updates": [
        {
          "date": "2026-12-08",
          "text": "The Arkansas Department of Education opens an online portal for scholarship granting organizations to apply; Gov. Sanders says the program is “opening even more doors for Arkansas students.” The state will submit its approved list to the IRS by Feb. 15, 2027.",
          "url": "https://www.aol.com/articles/arkansas-launches-portal-nonprofits-join-174358000.html"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-16",
          "text": "Gov. Sanders says Arkansas will participate.",
          "url": "https://governor.arkansas.gov/news_post/arkansas-to-participate-in-president-trumps-federal-tax-credit-scholarship-program-for-school-choice/"
        }
      ]
    },
    "AZ": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Katie Hobbs",
      "credit": {
        "name": "Four programs",
        "detail": "Including the Original Individual Income Tax Credit Scholarship",
        "url": "https://azdor.gov/tax-credits/credits-contributions-certified-school-tuition-organizations"
      },
      "updates": [
        {
          "date": "2026-12-23",
          "text": "Gov. Hobbs’s spokesman says she “hasn’t changed her mind” about not opting in: “Her answer remains the same.”",
          "url": "https://www.kjzz.org/politics/2026-12-23/republican-lawmakers-call-on-hobbs-to-opt-arizona-into-federal-school-tax-credit-program"
        },
        {
          "date": "2026-12-23",
          "text": "Fox News reports U.S. Education Secretary Linda McMahon has written to Gov. Hobbs urging her to reconsider and join by Jan. 1.",
          "url": "https://www.foxnews.com/media/linda-mcmahon-presses-democratic-governors-arizona-virginia-illinois-join-school-choice-program"
        },
        {
          "date": "2026-12-22",
          "text": "State Rep. Neal Carter (R) and other House Republicans urge Gov. Hobbs to opt in before 2027: “Money for public education is being left on the table.”",
          "url": "https://azcapitoltimes.com/news/2026/12/22/house-republicans-urge-gov-hobbs-to-enter-federal-scholarship-program-before-2027/"
        },
        {
          "date": "2026-12-17",
          "text": "Gov. Hobbs calls the program “basically an untested experiment” but says “Opting out now doesn’t mean opting out forever.”",
          "url": "https://ktar.com/arizona-education/esa-school-voucher-katie-hobbs-democrats-plans"
        },
        {
          "date": "2026-12-11",
          "text": "News 12 Connecticut reports Gov. Hobbs told reporters this week: “I don’t want to be a test case for something that’s experimental and has not a lot of guardrails.”",
          "url": "https://connecticut.news12.com/a-new-tax-credit-could-mean-millions-for-scholarships-why-teachers-and-school-boards-want-ct-to-opt-out"
        },
        {
          "date": "2026-12-02",
          "text": "The White House names Gov. Hobbs among six “Democrat governors” who have “outright rejected” the program.",
          "url": "https://www.whitehouse.gov/releases/2026/12/tds-in-action-democrat-governors-block-student-scholarships-and-foster-kids-savings/"
        },
        {
          "date": "2026-11-30",
          "text": "U.S. Education Secretary Linda McMahon says Gov. Hobbs is “the latest Democrat Governor to opt OUT of the Education Freedom Tax Credit.”",
          "url": "https://pjmedia.com/catherinesalgado/2026/11/30/arizona-governor-kills-school-choice-mcmahon-deplores-the-consequences-n4959886"
        },
        {
          "date": "2026-11-30",
          "text": "Gov. Hobbs’s office says Arizona will not opt in this year; her press aide says she “just disagrees that we should be putting taxpayer dollars towards programs that don’t have any oversight.”",
          "url": "https://www.kawc.org/news/2026-11-30/hobbs-cites-oversight-concerns-in-opting-out-of-federal-scholarship-program"
        },
        {
          "date": "2026-08-25",
          "text": "Gov. Hobbs’s office says she has taken no position for or against the program and is waiting for federal rules; her press secretary says the vetoes were not a rejection of the concept.",
          "url": "https://ktar.com/arizona-education/secretary-linda-mcmahon-katie-hobbs-federal-tax-credit"
        },
        {
          "date": "2026-08-25",
          "text": "Rep. Andy Biggs, running for governor, calls on Gov. Hobbs to opt Arizona in.",
          "url": "https://biggs.house.gov/media/press-releases/congressman-biggs-calls-governor-hobbs-give-arizonans-access-education-freedom"
        },
        {
          "date": "2026-05-05",
          "text": "Gov. Hobbs vetoes a third opt-in bill.",
          "url": "https://apps.azleg.gov/BillStatus/BillOverview/85722"
        },
        {
          "date": "2026-04-13",
          "text": "Gov. Hobbs vetoes SB 1142, a second opt-in bill."
        },
        {
          "date": "2026-01-16",
          "text": "Gov. Hobbs vetoes SB 1106, a budget bill that included opting in.",
          "url": "https://azmirror.com/2026/01/16/hobbs-vetoes-republican-tax-bill-deepening-a-political-battle-over-conformity-with-trumps-tax-cuts/"
        }
      ]
    },
    "CA": {
      "status": "opted-in",
      "verified": true,
      "optInDate": "2026-12-31",
      "optInGovernor": "Gavin Newsom",
      "currentGovernor": "Gavin Newsom",
      "updates": [
        {
          "date": "2026-12-31",
          "text": "Gov. Newsom opts California in for 2027, telling Treasury Secretary Bessent in a letter that the state has filed its advance election.",
          "url": "https://www.foxnews.com/politics/california-gov-gavin-newsom-opts-state-trump-federal-scholarship-tax-credit-program"
        },
        {
          "date": "2026-12-22",
          "text": "Gov. Newsom says he is still weighing whether to opt in: “Some arguments carry weight with me, some arguments don’t.”",
          "url": "https://www.aol.com/articles/newsoms-school-choice-quandary-trumps-110000000.html"
        },
        {
          "date": "2026-11-13",
          "text": "Gov. Newsom’s office tells JNS “we are reviewing the program.”",
          "url": "https://www.jns.org/news/u-s-news/newsomes-office-tells-jns-california-governor-is-reviewing-federal-tax-credit-program"
        },
        {
          "date": "2026-10-28",
          "text": "Gov. Newsom’s office tells The California Post it is “reviewing the materials release and don’t have anything to share at this time.”",
          "url": "https://nypost.com/2026/10/28/us-news/faith-leaders-press-gavin-newsom-to-join-federal-school-choice-plan/"
        },
        {
          "date": "2026-10-22",
          "text": "Gov. Newsom and four other Democratic governors write to Treasury Secretary Bessent asking for more guidance before they decide whether to opt in for 2027.",
          "url": "https://epe.brightspotcdn.com/b6/8f/28d4b31b40859dbedd995b9a3f04/ftsc-letter.pdf"
        },
        {
          "date": "2026-10-14",
          "text": "Gov. Newsom’s office tells Education Week it is reviewing the new federal rules.",
          "url": "https://www.edweek.org/policy-politics/democratic-holdouts-still-arent-committing-to-trumps-school-choice-program/2026/10"
        }
      ]
    },
    "CO": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Jared Polis",
      "optInGovernor": "Jared Polis",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-17",
          "text": "Gov. Polis releases Colorado’s initial list of 35 approved scholarship granting organizations and plans to approve more before the end of the year.",
          "url": "https://www.chalkbeat.org/colorado/2026/12/18/colorado-governor-jared-polis-releases-tax-credit-scholarship-granting-list/"
        },
        {
          "date": "2026-12-08",
          "text": "Gov. Polis tells Fox News Digital the credit “provides an additional tax incentive for donors to give to nonprofits supporting kids.”",
          "url": "https://www.aol.com/articles/trump-education-tax-credit-bipartisan-130040000.html"
        },
        {
          "date": "2026-12-08",
          "text": "Gov.-elect Phil Weiser’s spokesperson says “the governor-elect’s position on opting out from the program remains unchanged.”",
          "url": "https://www.aol.com/articles/trump-education-tax-credit-bipartisan-130040000.html"
        },
        {
          "date": "2026-10-20",
          "text": "Gov. Polis tells NPR that opting in was “an obvious decision”: “Of course I want Colorado kids to be the beneficiaries of that.”",
          "url": "https://www.npr.org/2026/10/20/nx-s1-5979065/public-school-private-school-federal-voucher-scholarship-democrats"
        },
        {
          "date": "2026-10-06",
          "text": "Gov. Polis says he hopes other governors opt in: “as an American, I hope that you do.”",
          "url": "https://www.chalkbeat.org/colorado/2026/10/06/colorado-public-school-groups-jump-on-tax-credit-scholarship-program/"
        },
        {
          "date": "2026-10-06",
          "text": "Democratic candidate for governor Phil Weiser says he is a “firm no” on the program.",
          "url": "https://www.chalkbeat.org/colorado/2026/10/06/colorado-public-school-groups-jump-on-tax-credit-scholarship-program/"
        },
        {
          "date": "2026-10-01",
          "text": "Gov. Polis welcomes the new federal rules and says Colorado will submit its list of eligible scholarship organizations to Treasury before January 1, 2027.",
          "url": "https://www.colorado.gov/governor/news/us-treasury-announces-rules-federal-scholarship-tax-credit-governor-polis-celebrates-public"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2025-12-05",
          "text": "Gov. Polis says Colorado will opt in.",
          "url": "https://coloradosun.com/2025/12/05/colorado-federal-tax-credit-scholarship-program-voucher/"
        }
      ]
    },
    "CT": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Ned Lamont",
      "optInDate": "2026-12-17",
      "optInGovernor": "Ned Lamont",
      "irsListed": "2026-12-28",
      "updates": [
        {
          "date": "2026-12-28",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        },
        {
          "date": "2026-12-21",
          "text": "The Connecticut Department of Revenue Services opens applications for scholarship granting organizations, due Jan. 19, 2027.",
          "url": "https://portal.ct.gov/drs/fstc/fstc"
        },
        {
          "date": "2026-12-18",
          "text": "State Sen. Ryan Fazio (R), the 2026 Republican nominee for governor, says Gov. Lamont made “the right call.”",
          "url": "https://ctmirror.org/2026/12/18/lamont-teacher-unions-at-odds-over-trump-scholarship-tax-credit/"
        },
        {
          "date": "2026-12-17",
          "text": "Gov. Lamont announces Connecticut will participate in the program for 2027: “I cannot justify turning down money that could help Connecticut public school students.”",
          "url": "https://portal.ct.gov/governor/news/press-releases/2026/12-2026/governor-lamont-announces-connecticut-to-participate-in-fstc"
        },
        {
          "date": "2026-12-16",
          "text": "News 12 Connecticut reports Gov. Lamont has said he could make his decision by Friday.",
          "url": "https://connecticut.news12.com/2026/12/16/gov-lamonts-decision-on-federal-tax-credit-for-student-scholarships-to-come-friday/1MblgQpcd2WO2SuU2BoK1E"
        },
        {
          "date": "2026-12-11",
          "text": "Gov. Lamont’s communications director says he “appreciates the input of the many stakeholders who have reached out on this topic, and he will announce a decision soon.”",
          "url": "https://ctmirror.org/2026/12/11/ct-gop-leaders-want-lamont-to-opt-into-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-12-11",
          "text": "CT Mirror reports House Minority Leader Vincent Candelora (R) and State Sen. Eric Berthel (R) urged Gov. Lamont this week to opt in before the Jan. 1 deadline.",
          "url": "https://ctmirror.org/2026/12/11/ct-gop-leaders-want-lamont-to-opt-into-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-10-22",
          "text": "Gov. Lamont and four other Democratic governors write to Treasury Secretary Bessent asking for more guidance before they decide whether to opt in for 2027.",
          "url": "https://epe.brightspotcdn.com/b6/8f/28d4b31b40859dbedd995b9a3f04/ftsc-letter.pdf"
        },
        {
          "date": "2026-10-06",
          "text": "Gov. Lamont says he will ask federal officials for more clarification, wants to be sure the program does not discriminate against public education, and expects to know “within a month or so.”",
          "url": "https://hartfordbusiness.com/article/lamont-weighs-federal-scholarship-tax-credit-as-ct-education-leaders-push-back/"
        },
        {
          "date": "2026-05-20",
          "text": "Gov. Lamont calls opting in premature until more federal guidance is out.",
          "url": "https://ctmirror.org/2026/05/20/lamont-ct-federal-scholarship-tax-credit-ny-hochul/"
        }
      ]
    },
    "DC": {
      "status": "opted-in",
      "verified": true,
      "irsListed": "2026-12-22",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-30",
          "text": "On the IRS list of participating states for 2027, as of Dec. 30, 2026.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        }
      ]
    },
    "DE": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Matt Meyer",
      "updates": [
        {
          "date": "2026-12-18",
          "text": "Gov. Meyer announces Delaware will not opt in for 2027: “I cannot responsibly commit our state to a program before we know the rules under which it will operate.” His letter to Treasury says the state may consider future years.",
          "url": "https://news.delaware.gov/2026/12/18/governor-meyer-announces-delaware-will-not-opt-in-to-the-first-year-of-the-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-12-18",
          "text": "State Sen. Brian Pettyjohn (R), the Senate minority whip, expresses disappointment in Gov. Meyer’s decision after urging him to opt in.",
          "url": "https://www.newarkpostonline.com/spotlight_delaware/meyer-opts-delaware-out-of-federal-education-tax-credit-program/article_b565f71a-37bc-412e-89fe-49b799a3bb50.html"
        },
        {
          "date": "2026-12-18",
          "text": "State Sen. Laura Sturgeon (D) praises Gov. Meyer for “making the right choice and standing with our public schools.”",
          "url": "https://delawarelive.com/teachers-union-scores-victory-as-meyer-shuts-delaware-out-of-federal-scholarship-program/"
        },
        {
          "date": "2026-12-09",
          "text": "U.S. Rep. Sarah McBride says she opposes the program but “The governor has to make what he believes to be the best decision.”",
          "url": "https://whyy.org/articles/trump-scholarship-program-delaware-public-schools/"
        },
        {
          "date": "2026-11-13",
          "text": "Gov. Meyer’s office says it is reviewing the Treasury guidelines and “will have a decision when our internal deliberation is completed.”",
          "url": "https://delawarelive.com/gov-meyers-office-says-its-still-reviewing-the-1700-scholarship-tax-credit-with-46-days-left/"
        },
        {
          "date": "2026-08-17",
          "text": "State Rep. Mike Smith writes to Gov. Meyer asking that Delaware join the program for the 2027 tax year.",
          "url": "https://www.wdel.com/news/state-rep-mike-smith-pushes-for-delaware-to-join-federal-scholarship-program/article_f4559268-52cb-539e-881e-800b41c29122.html"
        }
      ]
    },
    "FL": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Ron DeSantis",
      "optInGovernor": "Ron DeSantis",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-11-20",
          "text": "Gov. DeSantis designates Step Up, Step Further and AAA as Florida’s first scholarship granting organizations for 2027.",
          "url": "https://www.flgov.com/eog/news/press/2026/governor-ron-desantis-announces-floridas-launch-new-federal-education-freedom-tax"
        },
        {
          "date": "2026-06-29",
          "text": "Gov. DeSantis signs the state budget (HB 5001-E), which funds a $2 million system for the Department of Education to administer the federal credit.",
          "url": "https://flsenate.gov/Session/Bill/2026E/5001E"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-28",
          "text": "Gov. DeSantis announces Florida will participate.",
          "url": "https://www.flgov.com/eog/news/press/2026/governor-ron-desantis-announces-florida-opts-federal-education-freedom-tax-credit"
        }
      ]
    },
    "GA": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Brian Kemp",
      "optInDate": "2026-01-20",
      "optInGovernor": "Brian Kemp",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Qualified Education Expense Tax Credit",
        "detail": "State tax-credit scholarship program",
        "url": "https://dor.georgia.gov/qualified-education-expense-tax-credit-0"
      },
      "updates": [
        {
          "date": "2026-12-08",
          "text": "The Georgia Department of Education opens its registration portal for scholarship granting organizations.",
          "url": "https://wnegradio.com/sgo-registration-portal-open-for-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-20",
          "text": "Gov. Kemp formally opts Georgia in.",
          "url": "https://www.cbsnews.com/atlanta/news/gov-kemp-signs-georgia-into-federal-scholarship-tax-credit-program-for-k-12-families/"
        }
      ]
    },
    "HI": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Josh Green",
      "updates": [
        {
          "date": "2026-12-24",
          "text": "Gov. Green’s office says Hawaii will not participate because the state constitution bars public funds for nonpublic schools: “The current program does not allow Hawaiʻi to participate, but further engagement with the states is important, to create a program that works.”",
          "url": "https://governor.hawaii.gov/newsroom/office-of-the-governor-news-release-state-constitution-prohibits-participation-in-education-freedom-tax-credit/"
        },
        {
          "date": "2026-12-05",
          "text": "U.S. Sen. Mazie Hirono opposes the program ahead of the Jan. 1 deadline: “Taxpayer dollars should go towards public education, not private schools who can pick and choose the students they serve.”",
          "url": "https://mauinow.com/2026/12/05/hirono-opposes-private-school-voucher-program-saying-it-will-divert-dollars-away-from-public-education/"
        },
        {
          "date": "2026-11-30",
          "text": "Gov. Green’s office says he “is meeting with groups on all sides of this issue” and “will make a decision before the end of the year.”",
          "url": "https://www.staradvertiser.com/2026/12/01/hawaii-news/kokua-line/kokua-line-why-isnt-hawaii-enrolled-in-education-tax-credit/"
        },
        {
          "date": "2026-10-14",
          "text": "Gov. Green’s office says the proposed federal rules limit states’ ability to set their own requirements and priorities or ensure nondiscrimination, and cites the state constitution’s limits on public support for private schools.",
          "url": "https://www.edweek.org/policy-politics/democratic-holdouts-still-arent-committing-to-trumps-school-choice-program/2026/10"
        },
        {
          "date": "2026-08-12",
          "text": "Gov. Green’s communications director says he is waiting for the federal regulations due in September before consulting other state agencies.",
          "url": "https://www.civilbeat.org/2026/08/trump-backed-program-offers-money-for-scholarships-will-hawai%CA%BBi-take-it/"
        },
        {
          "date": "2026-03-04",
          "text": "Gov. Green’s office says it is reviewing the program again.",
          "url": "https://www.edweek.org/policy-politics/they-said-no-to-the-federal-school-choice-program-now-3-dems-are-reconsidering/2026/03"
        }
      ]
    },
    "IA": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Kim Reynolds",
      "optInGovernor": "Kim Reynolds",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "School Tuition Organization Tax Credit",
        "detail": "State tax-credit scholarship program",
        "url": "https://www.edchoice.org/school-choice/programs/iowa-school-tuition-organization-tax-credit/"
      },
      "updates": [
        {
          "date": "2026-10-30",
          "text": "Gov. Reynolds opens Iowa’s application for scholarship granting organizations on the Department of Revenue’s website; applications are due Dec. 11.",
          "url": "https://www.kcrg.com/2026/10/30/gov-reynolds-announces-next-step-iowas-participation-new-federal-education-freedom-tax-credit-program/"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-05",
          "text": "Gov. Reynolds announces she intends to opt Iowa in.",
          "url": "https://governor.iowa.gov/press-release/2026-01-05/gov-reynolds-opts-federal-education-tax-credit-program-expands-school-choice-iowa-families"
        }
      ]
    },
    "ID": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Brad Little",
      "optInDate": "2026-01-16",
      "optInGovernor": "Brad Little",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-10-12",
          "text": "The Idaho Department of Education opens applications from scholarship granting organizations and will post its list of approved organizations as it approves them.",
          "url": "https://www.bigcountrynewsconnection.com/support-for-families-of-k-12-students-in-idaho-now-available-through-federal-education-freedom-tax-credit/"
        },
        {
          "date": "2026-03-19",
          "text": "HB 731 enacted, requiring Idaho to opt in every year."
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-16",
          "text": "Gov. Little submits IRS Form 15714 electing to participate.",
          "url": "https://www.idahoednews.org/legislature/idaho-will-participate-in-federal-education-tax-credit-governor-says/"
        }
      ]
    },
    "IL": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "JB Pritzker",
      "updates": [
        {
          "date": "2026-12-23",
          "text": "Fox News reports U.S. Education Secretary Linda McMahon has written to Gov. Pritzker urging him to reconsider and join by Jan. 1.",
          "url": "https://www.foxnews.com/media/linda-mcmahon-presses-democratic-governors-arizona-virginia-illinois-join-school-choice-program"
        },
        {
          "date": "2026-12-04",
          "text": "Answering Cardinal Cupich’s criticism, Gov. Pritzker’s office says he “was grateful to speak with the Cardinal and hear his perspective while giving thoughtful consideration to this decision.”",
          "url": "https://www.fox32chicago.com/news/illinois-decision-opt-out-federal-scholarship-tax-credit-program-sparks-debate"
        },
        {
          "date": "2026-12-04",
          "text": "State Comptroller Susana Mendoza disagrees with the governor, saying “turning down readily available, annual new funding places our kids’ education in real jeopardy.”",
          "url": "https://www.fox32chicago.com/news/illinois-decision-opt-out-federal-scholarship-tax-credit-program-sparks-debate"
        },
        {
          "date": "2026-12-02",
          "text": "The White House names Gov. Pritzker among six “Democrat governors” who have “outright rejected” the program.",
          "url": "https://www.whitehouse.gov/releases/2026/12/tds-in-action-democrat-governors-block-student-scholarships-and-foster-kids-savings/"
        },
        {
          "date": "2026-12-01",
          "text": "State Rep. Mike Coffey (R) and other House Republicans urge Gov. Pritzker to reconsider: “I strongly urge Gov. Pritzker to reconsider his stance on this opportunity.”",
          "url": "https://www.wandtv.com/2026/12/01/il-house-gop-bash-pritzker-opting-illinois-out-federal-scholarship-tax-credit-program/"
        },
        {
          "date": "2026-11-24",
          "text": "Gov. Pritzker announces Illinois will not participate: “we should not siphon money from public schools for private education.”",
          "url": "https://gov-pritzker-newsroom.prezly.com/gov-pritzker-prioritizes-public-education-and-declines-trump-administrations-voucher-program"
        },
        {
          "date": "2026-10-01",
          "text": "Gov. Pritzker’s office says it is reviewing the new federal guidance and will decide based on what best supports working families, students and public schools.",
          "url": "https://capitolfax.com/2026/10/01/feds-release-school-voucher-tax-credit-rules-pritzker-said-he-was-waiting-for/"
        },
        {
          "date": "2026-05-08",
          "text": "Gov. Pritzker’s office says it will evaluate the program through a lens focused on affordability for working families.",
          "url": "https://www.nprillinois.org/education-desk/2026-05-15/school-choice-option-at-standstill-as-legislators-weigh-benefits-political-fallout"
        },
        {
          "date": "2026-01-28",
          "text": "Gov. Pritzker’s office says it is reviewing the federal tax credit and has made no decision.",
          "url": "https://www.25newsnow.com/2026/01/29/pritzker-undecided-federal-school-vouchers/"
        }
      ]
    },
    "IN": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Mike Braun",
      "optInGovernor": "Mike Braun",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "School Scholarship Tax Credit",
        "detail": "State tax-credit scholarship program",
        "url": "https://www.in.gov/doe/students/indiana-choice-scholarship-program/school-scholarships/"
      },
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-03-12",
          "text": "HB 1266 enacted, requiring Indiana to opt in."
        },
        {
          "date": "2026-01-22",
          "text": "Gov. Braun announces Indiana will participate.",
          "url": "https://events.in.gov/event/gov-braun-opts-in-to-new-federal-tax-credit-for-school-choice-scholarships"
        }
      ]
    },
    "KS": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Laura Kelly",
      "optInDate": "2026-04-09",
      "optInVia": "Legislature, over Gov. Kelly’s veto",
      "irsListed": "2026-07-06",
      "credit": {
        "name": "Tax Credit for Low-Income Students",
        "detail": "State tax-credit scholarship program",
        "url": "https://www.ksde.gov/student-success/access-and-opportunity-in-education/tax-credit-for-low-income-students-scholarship-program"
      },
      "updates": [
        {
          "date": "2026-07-06",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-04-09",
          "text": "Legislature overrides Gov. Kelly’s veto of SB 361, opting Kansas in every year.",
          "url": "https://www.kslegislature.gov/li/b2025_26/measures/sb361/"
        },
        {
          "date": "2026-04-06",
          "text": "Gov. Kelly vetoes HB 2468, an opt-in bill.",
          "url": "https://kslegislature.gov/li/b2025_26/measures/hb2468/"
        }
      ]
    },
    "KY": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Andy Beshear",
      "optInDate": "2026-03-17",
      "optInVia": "Legislature, over Gov. Beshear’s veto",
      "irsListed": "2026-07-24",
      "updates": [
        {
          "date": "2026-07-24",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-03-17",
          "text": "Legislature overrides Gov. Beshear’s veto of HB 1, opting Kentucky in every year.",
          "url": "https://apps.legislature.ky.gov/record/26rs/hb1.html"
        }
      ]
    },
    "LA": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Jeff Landry",
      "optInGovernor": "Jeff Landry",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Tuition Donation Credit Program",
        "detail": "State tax-credit scholarship program",
        "url": "https://revenue.louisiana.gov/tax-education-and-faqs/faqs/tuition-donation-credit-program"
      },
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2025-12-17",
          "text": "Gov. Landry says Louisiana will participate.",
          "url": "https://www.facebook.com/GovJeffLandry/photos/earlier-this-year-president-donald-j-trumps-one-big-beautiful-bill-created-a-new/122254504466179824/"
        }
      ]
    },
    "MA": {
      "status": "pending-warm",
      "verified": true,
      "currentGovernor": "Maura Healey",
      "updates": [
        {
          "date": "2026-12-23",
          "text": "Gov. Healey announces Massachusetts will join a year late: “I’ve decided that Massachusetts will participate in the Federal Scholarship Tax Credit program beginning in 2028.” The state will take applications from scholarship organizations by spring 2027.",
          "url": "https://massgovernor.substack.com/p/why-massachusetts-is-joining-the"
        },
        {
          "date": "2026-12-15",
          "text": "Gov. Healey tells WBUR she is getting closer to a decision after receiving new “clarification” on the program’s rules from the federal government.",
          "url": "https://www.wbur.org/news/2026/12/15/healey-education-freedom-mariano-legislature"
        },
        {
          "date": "2026-12-15",
          "text": "Gov. Healey’s office says she has not yet decided: “This decision has significant implications for Massachusetts students and schools, and we are carefully evaluating the available information ahead of the January deadline.”",
          "url": "https://www.eagletribune.com/news/boston/healey-pressured-to-opt-into-tax-credit-program/article_2d6ffaa9-3aa1-4d20-b5cf-0d56f59084dd.html"
        },
        {
          "date": "2026-12-11",
          "text": "State Rep. Ken Gordon (D), House chair of the Education Committee, says he is “just against the type of school choice that it would create.”",
          "url": "https://massterlist.com/p/pressure-mounts-as-deadline-nears-for-gov-healey-s-education-tax-credit-decision"
        },
        {
          "date": "2026-12-08",
          "text": "Gov. Healey says “I’m still evaluating” and that she will make a decision by the January deadline.",
          "url": "https://www.bostonglobe.com/2026/12/09/newsletters/healey-scholarship-tax-credit-decision-the-scrum/"
        },
        {
          "date": "2026-10-22",
          "text": "Gov. Healey and four other Democratic governors write to Treasury Secretary Bessent asking for more guidance before they decide whether to opt in for 2027.",
          "url": "https://epe.brightspotcdn.com/b6/8f/28d4b31b40859dbedd995b9a3f04/ftsc-letter.pdf"
        },
        {
          "date": "2026-10-13",
          "text": "Gov. Healey’s office says in a written statement that it is reviewing the new federal rules, still has questions about the impact on public schools, state oversight and cost, and is “making sure we have all the information we need before the January deadline.”",
          "url": "https://www.bostonherald.com/2026/10/13/the-1-7b-education-scholarship-fight-pits-healey-against-minogue/"
        },
        {
          "date": "2026-10-08",
          "text": "In the governor’s debate, Gov. Healey says “I’ve got to look at it, and I’m not just going to take Trump’s word for it.”",
          "url": "https://www.wgbh.org/news/politics/2026-10-08/guvs-record-trumps-impact-on-stage-in-healey-minogue-debate"
        },
        {
          "date": "2026-10-08",
          "text": "In the same debate, Republican candidate Mike Minogue presses Gov. Healey to opt in: “Why would you not take the free money?”",
          "url": "https://www.wgbh.org/news/politics/2026-10-08/guvs-record-trumps-impact-on-stage-in-healey-minogue-debate"
        },
        {
          "date": "2026-10-05",
          "text": "The state Executive Office of Education says it is reviewing the new federal rules, with no word on whether Massachusetts will opt in.",
          "url": "https://www.bostonherald.com/2026/10/05/advocates-urge-healey-to-opt-out-of-trumps-education-tax-credit-warn-of-substantial-negative-impact-on-public-schools/"
        },
        {
          "date": "2026-10-01",
          "text": "Gov. Healey says she wants more clarity on the new federal rules and will make sure nothing harms public education.",
          "url": "https://www.wwlp.com/news/massachusetts/divisions-remain-after-feds-roll-out-scholarship-tax-credit-regs/"
        }
      ]
    },
    "MD": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Wes Moore",
      "updates": [
        {
          "date": "2026-12-23",
          "text": "Washington Jewish Week reports State Sen. Shelly Hettleman, Senate chair of the Legislative Jewish Caucus, hopes the administration will “closely monitor participating states and reconsider its decision next year.”",
          "url": "https://washingtonjewishweek.com/gov-wes-moores-scholarship-tax-credit-decision-draws-praise-criticism/"
        },
        {
          "date": "2026-12-19",
          "text": "U.S. Sen. Chris Van Hollen (D) backs Gov. Moore’s decision not to opt in: “Public dollars belong in public schools.”",
          "url": "https://governor.maryland.gov/news/press-releases/what-theyre-saying-state-local-and-education-leaders-applaud-governor-moores-decision-opt"
        },
        {
          "date": "2026-12-18",
          "text": "Gov. Moore writes to Treasury Secretary Bessent: “I have decided Maryland will not opt in to the Federal Scholarship Tax Credit for 2027, while keeping the door open to future participation.”",
          "url": "https://foxbaltimore.com/resources/pdf/21b44872-bc30-4465-bcad-f959fd016dc9-12182026FINALGOVLettertoSec.Bessent.pdf"
        },
        {
          "date": "2026-12-18",
          "text": "Senate President Bill Ferguson (D) says “I strongly disagree with the decision not to participate”; House Speaker Joseline Peña-Melnyk (D) says she supports Gov. Moore’s decision.",
          "url": "https://foxbaltimore.com/news/local/maryland-wont-opt-in-to-the-federal-scholarship-tax-credit-for-2027-gov-moore-says"
        },
        {
          "date": "2026-12-18",
          "text": "Senate Minority Leader Steve Hershey (R) criticizes the decision not to opt in: “It costs Maryland nothing. It takes nothing from our public schools.”",
          "url": "https://foxbaltimore.com/news/local/maryland-wont-opt-in-to-the-federal-scholarship-tax-credit-for-2027-gov-moore-says"
        },
        {
          "date": "2026-12-08",
          "text": "Gov. Moore’s spokesperson tells Jewish Insider there is no update on whether Maryland will take part.",
          "url": "https://jewishinsider.com/2026/12/maryland-jewish-leaders-wes-moore-federal-education-tax-credit/"
        },
        {
          "date": "2026-12-04",
          "text": "Gov. Moore says “I’m very clear I never want to leave money on the table when it comes to kids,” adding, “I also like to know what I’m signing up for.”",
          "url": "https://jewishinsider.com/2026/12/wes-moore-education-tax-credit-jcrc-lox-and-legislators/"
        },
        {
          "date": "2026-12-01",
          "text": "Chalkbeat reports Gov. Moore wrote to Treasury Secretary Bessent in October that he wants to find a “responsible way to make this program work,” raising concerns about student protections, oversight and public schools.",
          "url": "https://www.chalkbeat.org/2026/12/01/wes-moore-concerns-over-federal-school-choice-tax-credit/"
        },
        {
          "date": "2026-11-20",
          "text": "Asked whether Maryland will take part, Gov. Moore’s spokesperson tells WTOP there is “nothing to report right now.”",
          "url": "https://wtop.com/local/2026/11/will-any-part-of-the-dc-region-opt-in-to-new-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-09-15",
          "text": "Gov. Moore says he wants to know more about the federal tax credit before deciding whether to opt in.",
          "url": "https://thedailyrecord.com/2026/09/15/private-schools-education-freedom-tax-credit-trump-moore/"
        },
        {
          "date": "2026-07-19",
          "text": "Gov. Moore calls the program “a tax scheme that takes public funding and steers it towards private schools.”",
          "url": "https://foxbaltimore.com/news/local/maryland-governor-wes-moore-federal-education-federal-scholarship-tax-credit"
        }
      ]
    },
    "ME": {
      "status": "pending-cold",
      "verified": true,
      "currentGovernor": "Janet Mills",
      "updates": [
        {
          "date": "2026-12-22",
          "text": "Gov.-elect Hannah Pingree urges Gov. Mills not to opt in: “If this decision comes to me as governor, my answer will be no.”",
          "url": "https://www.pressherald.com/2026/12/22/with-deadline-imminent-mills-silent-on-federal-school-voucher-program-decision/"
        },
        {
          "date": "2026-12-10",
          "text": "Senate Republican Leader Trey Stewart announces a bill that would opt Maine in every year beginning in 2028: “The only question is whether their donations help kids in Aroostook County or kids in New Hampshire.”",
          "url": "https://mesenategop.com/2026/12/10/stewart-bill-would-keep-federal-scholarship-donations-working-for-maine-students/"
        },
        {
          "date": "2026-06-25",
          "text": "A spokesperson for Gov. Mills says she is still waiting to make a decision, with the program’s final rules pending.",
          "url": "https://www.pressherald.com/2026/06/25/will-maine-opt-in-to-the-federal-school-voucher-program"
        },
        {
          "date": "2026-06-25",
          "text": "Democratic nominee for governor Hannah Pingree says she would opt in only if states can shape the program: “If not, we won’t opt in.”",
          "url": "https://www.pressherald.com/2026/06/25/will-maine-opt-in-to-the-federal-school-voucher-program"
        }
      ]
    },
    "MI": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Gretchen Whitmer",
      "optInDate": "2026-12-29",
      "optInGovernor": "Gretchen Whitmer",
      "irsListed": "2026-12-30",
      "updates": [
        {
          "date": "2026-12-30",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        },
        {
          "date": "2026-12-29",
          "text": "Gov. Whitmer says Michigan will opt in, days before leaving office: “While the new federal scholarship tax credit program is not perfect, opting in to this program means we can keep millions of dollars in Michigan to help kids get the resources they deserve.”",
          "url": "https://bridgemi.com/michigan-education-watch/gov-gretchen-whitmer-opts-michigan-into-federal-tax-credit-scholarship-program/"
        },
        {
          "date": "2026-12-16",
          "text": "State Rep. Tim Kelly (R) holds a press conference urging Gov. Whitmer to opt Michigan in before she leaves office.",
          "url": "https://gophouse.org/posts/rep-kelly-urges-whitmer-and-the-michigan-office-of-the-child-advocate-to-act-on-federal-education-investment-opportunities"
        },
        {
          "date": "2026-11-20",
          "text": "Gov. Whitmer says “opting in, at this juncture, I don’t know makes a whole lot of sense for us,” and that she doesn’t know “that it’s appropriate for me to obligate the next administration.”",
          "url": "https://bridgemi.com/michigan-politics/gretchen-whitmer-may-punt-on-education-tax-credit-wont-run-for-president/"
        },
        {
          "date": "2026-11-20",
          "text": "Bridge Michigan reports 49 Democratic state legislators signed a letter that week urging Gov. Whitmer not to opt in.",
          "url": "https://bridgemi.com/michigan-politics/gretchen-whitmer-may-punt-on-education-tax-credit-wont-run-for-president/"
        },
        {
          "date": "2026-10-22",
          "text": "Gov. Whitmer and four other Democratic governors write to Treasury Secretary Bessent asking for more guidance before they decide whether to opt in for 2027.",
          "url": "https://epe.brightspotcdn.com/b6/8f/28d4b31b40859dbedd995b9a3f04/ftsc-letter.pdf"
        },
        {
          "date": "2026-10-13",
          "text": "Gov. Whitmer’s administration says it is reviewing the new federal rules.",
          "url": "https://www.chalkbeat.org/detroit/2026/10/13/michigan-weighs-federal-scholarship-tax-credit-program-schools/"
        },
        {
          "date": "2026-09-10",
          "text": "Gov. Whitmer says she has not made a final decision and will decide once the Trump administration says exactly what the program looks like.",
          "url": "https://spectrumlocalnews.com/mi/michigan/news/2026/09/10/michigan-education-tax-credit-"
        },
        {
          "date": "2026-09-02",
          "text": "Republican candidate for governor John James says opting in “is priority one for me.”",
          "url": "https://www.michiganpublic.org/education/2026-09-02/candidates-for-michigan-governor-disagree-on-a-federal-education-tax-credit"
        },
        {
          "date": "2026-09-02",
          "text": "Democratic candidate for governor Jocelyn Benson says “I can’t commit taxpayer dollars to a program under Trump’s control.”",
          "url": "https://www.michiganpublic.org/education/2026-09-02/candidates-for-michigan-governor-disagree-on-a-federal-education-tax-credit"
        },
        {
          "date": "2026-03-30",
          "text": "House Speaker Matt Hall urges Gov. Whitmer to opt in; her office says it is waiting for Treasury guidance.",
          "url": "https://www.wnem.com/2026/03/30/speaker-hall-urges-whitmer-join-federal-education-tax-credit-program/"
        }
      ]
    },
    "MN": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Tim Walz",
      "updates": [
        {
          "date": "2026-12-28",
          "text": "The Bemidji Pioneer reports State Rep. Bidal Duran (R) is calling on the next governor to join the program: “We need Gov.-elect Klobuchar to opt into this.”",
          "url": "https://www.bemidjipioneer.com/news/local/minnesota-house-2a-rep-bidal-duran-advocates-for-education-freedom-tax-credit"
        },
        {
          "date": "2026-12-02",
          "text": "The White House names Gov. Walz among six “Democrat governors” who have “outright rejected” the program.",
          "url": "https://www.whitehouse.gov/releases/2026/12/tds-in-action-democrat-governors-block-student-scholarships-and-foster-kids-savings/"
        },
        {
          "date": "2026-03-24",
          "text": "Gov. Walz says Minnesota will not participate.",
          "url": "https://www.mprnews.org/story/2026/03/24/walz-wont-opt-minnesota-into-federal-education-tax-change"
        }
      ]
    },
    "MO": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Mike Kehoe",
      "optInGovernor": "Mike Kehoe",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-02",
          "text": "Gov. Kehoe opens Missouri’s application for scholarship granting organizations, due Dec. 31; the state will send its approved list to the Treasury.",
          "url": "https://www.kttn.com/missouri-opens-applications-for-federal-scholarship-tax-credit-plan/"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "MS": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Tate Reeves",
      "optInDate": "2026-01-19",
      "optInGovernor": "Tate Reeves",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-23",
          "text": "The Mississippi Department of Revenue is taking applications from scholarship granting organizations, due Jan. 31, 2027.",
          "url": "https://www.dor.ms.gov/forms-resources/incentives-credits/scholarship-granting-organizations"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-19",
          "text": "Gov. Reeves formally opts Mississippi in.",
          "url": "https://governorreeves.ms.gov/governor-reeves-opts-into-federal-tax-credit-scholarship-program-to-promote-school-choice/"
        }
      ]
    },
    "MT": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Greg Gianforte",
      "optInDate": "2026-01-21",
      "optInGovernor": "Greg Gianforte",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Student Scholarship Organization credits",
        "detail": "State tax-credit scholarship program",
        "url": "https://revenue.mt.gov/taxes/tax-credits/student-scholarship-org-credit"
      },
      "updates": [
        {
          "date": "2026-09-01",
          "text": "Gov. Gianforte encourages Montana’s scholarship granting organizations to take part; the Department of Revenue will certify the state’s list and submit it to Treasury by Dec. 31.",
          "url": "https://news.mt.gov/Governors-Office/Gov-Gianforte-Encourages-Scholarship-Granting-Organizations-to-Utilize-Federal-Tax-Credit"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-21",
          "text": "Gov. Gianforte formally opts Montana in.",
          "url": "https://news.mt.gov/Governors-Office/Montana-Opts-in-to-Federal-Tax-Credit-Scholarship-Program-Expanding-Education-Freedom"
        }
      ]
    },
    "NC": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Josh Stein",
      "optInDate": "2026-06-03",
      "optInVia": "Legislature, over Gov. Stein’s veto",
      "irsListed": "2026-06-22",
      "updates": [
        {
          "date": "2026-12-30",
          "text": "The North Carolina State Education Assistance Authority opens applications for scholarship granting organizations; groups have until Feb. 1, 2027 to register.",
          "url": "https://www.carolinajournal.com/nc-opens-applications-for-scholarship-groups-as-federal-school-choice-tax-credit-takes-effect/"
        },
        {
          "date": "2026-06-22",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-06-03",
          "text": "Gov. Stein says he is working on a way for North Carolinians to direct their donations to scholarship organizations that benefit public school students.",
          "url": "https://governor.nc.gov/news/press-releases/2026/06/03/governor-stein-reacts-override-house-bill-87-veto"
        },
        {
          "date": "2026-06-03",
          "text": "Legislature overrides Gov. Stein’s veto of HB 87, opting North Carolina in every year.",
          "url": "https://www.theassemblync.com/education/k-12-education/stein-vetoes-bill-opting-into-federal-school-vouchers/"
        },
        {
          "date": "2025-08-06",
          "text": "Gov. Stein vetoes HB 87, saying he would opt in after Treasury guidance.",
          "url": "https://governor.nc.gov/news/press-releases/2025/08/06/governor-stein-takes-action-three-bills"
        }
      ]
    },
    "ND": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Kelly Armstrong",
      "optInGovernor": "Kelly Armstrong",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-26",
          "text": "Gov. Armstrong announces North Dakota will participate.",
          "url": "https://www.governor.nd.gov/news/armstrong-nd-participate-federal-tax-credit-donations-scholarship-granting-organizations"
        }
      ]
    },
    "NE": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Jim Pillen",
      "optInGovernor": "Jim Pillen",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-23",
          "text": "The Nebraska Department of Revenue’s list of certified scholarship granting organizations for 2027 names eight organizations.",
          "url": "https://revenue.nebraska.gov/nebraska-federal-scholarship-tax-credit-certified-sgo-list"
        },
        {
          "date": "2026-11-16",
          "text": "The Nebraska Department of Revenue opens applications for the state’s 2027 list of scholarship granting organizations, due by Jan. 15, 2027.",
          "url": "https://revenue.nebraska.gov/node/1559"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2025-09-29",
          "text": "Gov. Pillen orders state agencies to prepare to participate.",
          "url": "https://governor.nebraska.gov/surrounded-students-gov-pillen-signs-order-opting-federal-scholarship-tax-credit"
        }
      ]
    },
    "NH": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Kelly Ayotte",
      "optInDate": "2026-01-29",
      "optInGovernor": "Kelly Ayotte",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-07-02",
          "text": "HB 1774 enacted, requiring New Hampshire to opt in."
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-29",
          "text": "Gov. Ayotte opts New Hampshire in."
        }
      ]
    },
    "NJ": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Mikie Sherrill",
      "optInDate": "2026-12-21",
      "optInGovernor": "Mikie Sherrill",
      "irsListed": "2026-12-30",
      "updates": [
        {
          "date": "2026-12-30",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        },
        {
          "date": "2026-12-22",
          "text": "Assemblyman Michael Inganamort (R) says “Governor Sherrill is doing the correct and popular thing.”",
          "url": "https://savejersey.com/2026/12/njea-blasts-sherrill-as-gop-legislators-applaud-reversal-on-trump-school-choice-program/"
        },
        {
          "date": "2026-12-21",
          "text": "U.S. Rep. Josh Gottheimer (D) calls the decision to opt in “a win for students and families across our state.”",
          "url": "https://wrnjradio.com/gov-sherrill-announces-nj-will-join-federal-scholarship-tax-credit-program-in-2027-gottheimer-backs-decision/"
        },
        {
          "date": "2026-12-21",
          "text": "Assemblyman Anthony Angelozzi (D) objects to the program: “I am a firm believer in public schools, and public dollars should be used for public schools.”",
          "url": "https://newjerseyglobe.com/governor/a-diverse-coalition-backs-sherrills-decision-to-join-federal-scholarship-tax-credit-program/"
        },
        {
          "date": "2026-12-21",
          "text": "Gov. Sherrill announces New Jersey will participate in the program for 2027 as a pilot, and can decide not to opt in for 2028: “By opting into this program, we can keep more of our tax dollars here at home.”",
          "url": "https://www.nj.gov/governor/news/2026/approved/20261221a.shtml"
        },
        {
          "date": "2026-12-21",
          "text": "Assemblyman Avi Schnall (D) says Gov. Sherrill “deserves enormous credit for having the courage to do what is right for New Jersey’s children.”",
          "url": "https://newjerseyglobe.com/education/schnall-praises-sherrills-decision-to-opt-into-federal-scholarship-program/"
        },
        {
          "date": "2026-12-20",
          "text": "State Sen. Vin Gopal (D), chair of the Senate Education Committee, says he “strongly supports” Gov. Sherrill’s decision to opt in.",
          "url": "https://www.chalkbeat.org/newark/2026/12/21/sherrill-opts-new-jersey-into-trump-backed-federal-tax-credit-scholarship/"
        },
        {
          "date": "2026-12-15",
          "text": "Gov. Sherrill’s spokesperson says she has not yet made a decision but “remains committed to ensuring every child in New Jersey has access to a high-quality education and the opportunities they need to succeed.”",
          "url": "https://www.inquirer.com/education/josh-shapiro-school-choice-tax-credit-donald-trump-opt-in-20261215.html"
        },
        {
          "date": "2026-11-10",
          "text": "State Sens. Vin Gopal (D) and Declan O’Scanlon (R) say New Jersey should opt in; State Sen. Shirley Turner (D) says Gov. Sherrill should not.",
          "url": "https://www.chalkbeat.org/newark/2026/11/10/mikie-sherrill-weighs-trump-school-choice-tax-credit/"
        },
        {
          "date": "2026-10-22",
          "text": "Gov. Sherrill and four other Democratic governors write to Treasury Secretary Bessent asking for more guidance before they decide whether to opt in for 2027.",
          "url": "https://epe.brightspotcdn.com/b6/8f/28d4b31b40859dbedd995b9a3f04/ftsc-letter.pdf"
        },
        {
          "date": "2026-10-15",
          "text": "Gov. Sherrill’s office repeats that the administration is reviewing the federal guidance and examining who the program would serve.",
          "url": "https://www.courierpostonline.com/story/news/education/2026/10/15/nj-debates-federal-scholarship-tax-credit-as-deadline-looms/92234866007/"
        },
        {
          "date": "2026-10-14",
          "text": "Gov. Sherrill’s office says the administration is examining who the program would serve, which opportunities are available and how it could benefit public school students.",
          "url": "https://www.edweek.org/policy-politics/democratic-holdouts-still-arent-committing-to-trumps-school-choice-program/2026/10"
        },
        {
          "date": "2026-10-05",
          "text": "Republican Assembly members Michael Inganamort, Gerry Scharfenberger and Dawn Fantasia urge Gov. Sherrill to opt in.",
          "url": "https://wrnjradio.com/nj-republican-lawmakers-urge-gov-sherrill-to-opt-into-federal-education-tax-credit-program/"
        },
        {
          "date": "2026-10-01",
          "text": "Gov. Sherrill’s office says it is carefully reviewing the federal guidance and that the priority is to “put kids first and strengthen New Jersey’s public schools.”",
          "url": "https://jewishinsider.com/2026/10/democratic-governors-deadline-federal-education-tax-credit/"
        },
        {
          "date": "2026-05-12",
          "text": "Gov. Sherrill’s office says she will evaluate the program once federal rules are final.",
          "url": "https://jewishinsider.com/2026/05/mikie-sherrill-education-tax-initiative-not-committed-kathy-hochul/"
        },
        {
          "date": "2026-03-19",
          "text": "Assembly Republicans introduce A4777, a bill requiring New Jersey to opt in.",
          "url": "https://pub.njleg.gov/Bills/2026/A5000/4777_I1.HTM"
        }
      ]
    },
    "NM": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Michelle Lujan Grisham",
      "optInDate": "2026-11-04",
      "optInGovernor": "Michelle Lujan Grisham",
      "irsListed": "2026-11-13",
      "updates": [
        {
          "date": "2026-12-18",
          "text": "The Public Education Department tells lawmakers it is evaluating 46 prospective scholarship granting organizations, 37 of them dedicated to public school students; its approved list is due to the IRS by Feb. 15.",
          "url": "https://www.abqjournal.com/news/as-start-date-nears-ped-lays-out-details-on-federal-scholarship-tax-credit-program/3185733"
        },
        {
          "date": "2026-12-08",
          "text": "Gov.-elect Deb Haaland’s spokesperson says “the Governor-elect is reviewing the policy.”",
          "url": "https://www.aol.com/articles/trump-education-tax-credit-bipartisan-130040000.html"
        },
        {
          "date": "2026-11-13",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-11-04",
          "text": "Gov. Lujan Grisham announces New Mexico will opt in to the program for 2027: “At a time of diminishing federal investment in education, New Mexico must take advantage of every dollar we can.”",
          "url": "https://www.governor.state.nm.us/newsroom/new-mexico-opts-into-federal-scholarship-tax-credit-2194/"
        },
        {
          "date": "2026-04-02",
          "text": "Gov. Lujan Grisham’s spokesman says she is actively considering whether to opt in and is awaiting more information from Treasury about the funding’s flexibility.",
          "url": "https://www.abqjournal.com/news/governor-still-weighing-new-mexicos-participation-in-federal-education-tax-credit-program/3014488"
        },
        {
          "date": "2026-03-31",
          "text": "Gov. Lujan Grisham’s office says she and the Public Education Department are awaiting more guidance from Treasury and hope to reach a decision soon.",
          "url": "https://sourcenm.com/2026/03/31/nm-republican-lawmaker-urges-gov-lujan-grisham-to-opt-in-to-federal-education-tax-credit-program/"
        },
        {
          "date": "2026-03-04",
          "text": "Gov. Lujan Grisham’s office says she is seeking more federal guidance before a final decision.",
          "url": "https://www.edweek.org/policy-politics/they-said-no-to-the-federal-school-choice-program-now-3-dems-are-reconsidering/2026/03"
        },
        {
          "date": "2025-08-13",
          "text": "Gov. Lujan Grisham says New Mexico will not opt in.",
          "url": "https://www.chalkbeat.org/2025/08/13/federal-tax-credit-scholarship-divides-democratic-governors/"
        }
      ]
    },
    "NV": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Joe Lombardo",
      "optInGovernor": "Joe Lombardo",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Nevada Educational Choice Scholarship",
        "detail": "Business donors only, against the Modified Business Tax",
        "url": "https://www.edchoice.org/school-choice/programs/nevada-educational-choice-scholarship-program/"
      },
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "NY": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Kathy Hochul",
      "optInDate": "2026-10-09",
      "optInGovernor": "Kathy Hochul",
      "irsListed": "2026-12-08",
      "updates": [
        {
          "date": "2026-12-08",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        },
        {
          "date": "2026-11-16",
          "text": "Gov. Hochul opens New York’s application for scholarship granting organizations; organizations are encouraged to apply by Dec. 31.",
          "url": "https://governor.ny.gov/news/governor-hochul-announces-applications-now-open-federal-tax-credit-program-drive-resources-new"
        },
        {
          "date": "2026-11-09",
          "text": "State Sen. John Liu introduces S10734, which would make the Board of Regents the only body that can opt New York in, starting with the 2028 tax year.",
          "url": "https://www.nysenate.gov/legislation/bills/2025/S10734"
        },
        {
          "date": "2026-11-09",
          "text": "Gov. Hochul’s office says “Governor Hochul has been clear: she’s not going to leave money on the table when it could help our kids.”",
          "url": "https://www.chalkbeat.org/newyork/2026/11/09/john-liu-hochul-trump-school-choice-tax-credit-bill/"
        },
        {
          "date": "2026-10-09",
          "text": "Gov. Hochul announces New York will participate in the program, saying “I’m not going to leave money on the table when it could help our kids.”",
          "url": "https://www.governor.ny.gov/news/statement-governor-kathy-hochul-180"
        },
        {
          "date": "2026-10-08",
          "text": "Senate Majority Leader Stewart-Cousins and Assembly Speaker Heastie say New York should not opt in.",
          "url": "https://www.lohud.com/story/news/politics/2026/10/08/why-top-ny-lawmakers-are-opposing-federal-school-tax-credit-program/92136910007/"
        },
        {
          "date": "2026-10-07",
          "text": "Gov. Hochul’s office says it is carefully reviewing the proposed regulations and that, structured so all students can benefit, the credit can expand opportunity without diverting funding from public schools.",
          "url": "https://www.wwlp.com/news/new-york-mulls-federal-scholarship-tax-credit-program/"
        },
        {
          "date": "2026-10-01",
          "text": "Gov. Hochul’s office says she wants to make sure the program benefits all students and doesn’t affect state and local budgets.",
          "url": "https://www.chalkbeat.org/2026/10/02/federal-education-tax-credits-rules-pose-test-for-democratic-governors/"
        },
        {
          "date": "2026-09-28",
          "text": "Gov. Hochul’s office says she wants the federal scholarship tax credit to benefit all New York students.",
          "url": "https://spectrumlocalnews.com/nys/capital-region/news/2026/09/28/religious-school-advocacy-group-hopes-new-york-opts-into-federal-education-tax-credit"
        },
        {
          "date": "2026-09-16",
          "text": "As teachers’ unions urge her to opt out, Gov. Hochul’s office reiterates her support, pending final federal rules.",
          "url": "https://www.cityandstateny.com/policy/2026/09/hochul-weighs-opting-tax-credit-teachers-unions-and-school-choice-advocates-vie-her-ear/416038/"
        },
        {
          "date": "2026-07-10",
          "text": "Gov. Hochul’s office says she supports the federal tax credit scholarship and its potential to help New York students and schools.",
          "url": "https://radiocatskill.org/unions-say-trump-program-will-lead-to-public-school-defunding-hochul-eyes-opting-in/"
        },
        {
          "date": "2026-05-07",
          "text": "Gov. Hochul says New York plans to opt in once IRS regulations are out.",
          "url": "https://www.chalkbeat.org/newyork/2026/05/08/kathy-hochul-opts-into-federal-tax-scholarship-school-choice/"
        }
      ]
    },
    "OH": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Mike DeWine",
      "optInGovernor": "Mike DeWine",
      "optInDate": "2026-02-04",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Ohio Tax-Credit Scholarship Program",
        "detail": "State tax-credit scholarship program",
        "url": "https://tax.ohio.gov/individual/scholarship-donation-credit"
      },
      "updates": [
        {
          "date": "2026-12-14",
          "text": "The Ohio Attorney General opens a portal for scholarship granting organizations to apply for certification, due Jan. 15, 2027.",
          "url": "https://www.ohioattorneygeneral.gov/Media/News-Releases/December-2026/Ohio-Opens-Application-Portal-for-Certification-of"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-02-04",
          "text": "Gov. DeWine opts Ohio in, according to Sen. Jon Husted’s office.",
          "url": "https://www.husted.senate.gov/media/press-releases/husted-bessent-host-education-and-adoption-tax-credit-roundtable-in-columbus/"
        }
      ]
    },
    "OK": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Kevin Stitt",
      "optInGovernor": "Kevin Stitt",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Equal Opportunity Education Scholarships",
        "detail": "State tax-credit scholarship program",
        "url": "https://www.edchoice.org/school-choice/programs/oklahoma-equal-opportunity-education-scholarships/"
      },
      "updates": [
        {
          "date": "2026-04-17",
          "text": "HB 3704 enacted, requiring Oklahoma to opt in every year."
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "OR": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Tina Kotek",
      "updates": [
        {
          "date": "2026-12-02",
          "text": "The White House names Gov. Kotek among six “Democrat governors” who have “outright rejected” the program.",
          "url": "https://www.whitehouse.gov/releases/2026/12/tds-in-action-democrat-governors-block-student-scholarships-and-foster-kids-savings/"
        },
        {
          "date": "2026-10-30",
          "text": "OPB reports Gov. Kotek is “open to maybe considering it” after holding off on the first year, but says “I don’t trust the Trump Administration.”",
          "url": "https://www.opb.org/article/2026/10/30/oregon-governor-kotek-drazan-education-improvements/"
        },
        {
          "date": "2026-10-02",
          "text": "Gov. Kotek’s office says she is reviewing the new federal rules but has no plans to change her position.",
          "url": "https://www.chalkbeat.org/2026/10/02/federal-education-tax-credits-rules-pose-test-for-democratic-governors/"
        },
        {
          "date": "2026-06-12",
          "text": "Gov. Kotek says Oregon will not participate after reviewing the draft rules."
        },
        {
          "date": "2026-03-04",
          "text": "Gov. Kotek’s office says she has not determined whether to participate.",
          "url": "https://www.edweek.org/policy-politics/they-said-no-to-the-federal-school-choice-program-now-3-dems-are-reconsidering/2026/03"
        },
        {
          "date": "2025-08-13",
          "text": "Gov. Kotek says Oregon will not opt in.",
          "url": "https://www.chalkbeat.org/2025/08/13/federal-tax-credit-scholarship-divides-democratic-governors/"
        }
      ]
    },
    "PA": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Josh Shapiro",
      "optInDate": "2026-12-15",
      "optInGovernor": "Josh Shapiro",
      "irsListed": "2026-12-22",
      "credit": {
        "name": "EITC and OSTC",
        "detail": "Educational Improvement and Opportunity Scholarship credits · business donors",
        "url": "https://www.pa.gov/agencies/revenue/business-tax-credits-and-economic-development-programs/business-tax-credits-and-incentives/educational-tax-credits"
      },
      "updates": [
        {
          "date": "2026-12-22",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        },
        {
          "date": "2026-12-15",
          "text": "Gov. Shapiro announces Pennsylvania will participate in the program for 2027: “As Governor, I am required to decide whether to opt into the federal FSTC program before the end of the year.”",
          "url": "https://www.pa.gov/governor/newsroom/2026-press-releases/shapiro-admin--announces-pa-participation-in-fed--scholarship-ta"
        },
        {
          "date": "2026-12-15",
          "text": "Senate President Pro Tempore Kim Ward (R) calls Gov. Shapiro’s decision “a win for Pennsylvania students.”",
          "url": "https://www.pasenategop.com/news/senate-president-pro-tempore-kim-ward-statement-pennsylvania-opts-into-the-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-12-15",
          "text": "State House Minority Leader Jesse Topper (R) applauds the decision: “Gov. Shapiro is helping to guarantee the future educational success of more Pennsylvania students.”",
          "url": "https://www.tristatealert.com/topper-applauds-decision-to-opt-in-to-federal-school-choice-program"
        },
        {
          "date": "2026-12-15",
          "text": "State Sen. Lindsey Williams (D), Democratic chair of the Senate Education Committee, says “I am deeply disappointed in Governor Shapiro’s decision.”",
          "url": "https://pasenate.com/senator-lindsey-m-williams-releases-statement-on-shaprio-decision-to-opt-into-trump-voucher-scheme/"
        },
        {
          "date": "2026-12-10",
          "text": "WITF reports Gov. Shapiro’s office would not say when he will decide, saying he has prioritized “more money for public education and universal free school breakfast.”",
          "url": "https://www.witf.org/2026/12/10/shapiro-faces-deadline-to-decide-on-trumps-school-choice-tax-credit/"
        },
        {
          "date": "2026-12-06",
          "text": "The Philadelphia Inquirer reports Gov. Shapiro has not decided; his spokesperson says the decision will be guided “solely by what is best for Pennsylvania’s students and schools.”",
          "url": "https://www.inquirer.com/politics/pennsylvania/josh-shapiro-school-choice-tax-credit-program-20261206.html"
        },
        {
          "date": "2026-12-03",
          "text": "State House Minority Leader Jesse Topper (R) urges Gov. Shapiro to opt in: “It has been nearly two months since Gov. Shapiro said he would make a decision in a matter of weeks.”",
          "url": "https://www.cnhinews.com/cnhi/article_f5215883-74ec-4862-95e8-5741c9ce34ef.html"
        },
        {
          "date": "2026-12-03",
          "text": "Senate President Pro Tempore Kim Ward (R) urges Gov. Shapiro to opt Pennsylvania in before the Jan. 1 deadline: “The deadline is quickly approaching.”",
          "url": "https://www.pasenategop.com/news/senate-president-pro-tempore-kim-ward-statement-deadline-approaching-for-pennsylvania-to-opt-into-the-federal-scholarship-tax-credit/"
        },
        {
          "date": "2026-11-16",
          "text": "Gov. Shapiro’s office says it has no update to share, pointing to his Oct. 7 debate comments.",
          "url": "https://www.fox43.com/article/news/politics/national-politics/mccormick-shapiro-pennsylvania-federal-school-scholarship-tax-credit-2027/521-fb88ad48-dd5b-47a2-8ad3-f489f4120f2f"
        },
        {
          "date": "2026-11-02",
          "text": "U.S. Sen. Dave McCormick writes to Gov. Shapiro: “The window of opportunity for Pennsylvania is rapidly closing.”",
          "url": "https://www.fox43.com/article/news/politics/national-politics/mccormick-shapiro-pennsylvania-federal-school-scholarship-tax-credit-2027/521-fb88ad48-dd5b-47a2-8ad3-f489f4120f2f"
        },
        {
          "date": "2026-10-23",
          "text": "At a U.S. House Education and Workforce Committee field hearing in Bethlehem, Chair Tim Walberg (R-Mich.) urges Pennsylvania to opt in.",
          "url": "https://legis1.com/news/school-choice-pennsylvania-house-hearing-urges-pa"
        },
        {
          "date": "2026-10-18",
          "text": "State Sen. Anthony H. Williams (D) urges Gov. Shapiro to opt in “without delay.”",
          "url": "https://www.metrophiladelphia.com/stories/shapiro-pennsylvania-federal-school-scholarship-program,159724"
        },
        {
          "date": "2026-10-15",
          "text": "Chalkbeat reports Gov. Shapiro may wait until after the November election to decide; his office points to his Oct. 7 debate answer.",
          "url": "https://www.chalkbeat.org/philadelphia/2026/10/15/shapiro-facing-pressure-to-opt-in-to-trump-education-tax-credit-program/"
        },
        {
          "date": "2026-10-07",
          "text": "In the governor’s debate, Gov. Shapiro says he is open to the program and will announce a decision in the next few weeks.",
          "url": "https://www.cityandstatepa.com/politics/2026/10/7-takeaways-debate-between-gov-josh-shapiro-and-treasurer-stacy-garrity/416488/"
        },
        {
          "date": "2026-10-07",
          "text": "In the same debate, Republican candidate Stacy Garrity says she would opt in on “Day 1.”",
          "url": "https://www.cityandstatepa.com/politics/2026/10/7-takeaways-debate-between-gov-josh-shapiro-and-treasurer-stacy-garrity/416488/"
        },
        {
          "date": "2026-08-18",
          "text": "Gov. Shapiro’s office says he is awaiting federal guidance before deciding.",
          "url": "https://broadandliberty.com/2026/08/18/pennsylvania-still-on-the-fence-about-federal-school-choice-tax-credits/"
        },
        {
          "date": "2026-03-12",
          "text": "Gov. Shapiro’s office says it is “awaiting federal guidance to address key questions” about the program.",
          "url": "https://www.chalkbeat.org/philadelphia/2026/03/12/pennsylvania-governor-shapiro-delays-decision-on-school-choice-tax-credits/"
        }
      ]
    },
    "RI": {
      "status": "pending-cold",
      "verified": true,
      "currentGovernor": "Dan McKee",
      "credit": {
        "name": "Scholarship Organization tax credits",
        "detail": "State tax-credit scholarship program",
        "url": "https://tax.ri.gov/tax-sections/credits/scholarship-credit"
      },
      "updates": [
        {
          "date": "2026-12-30",
          "text": "WPRI reports Gov.-elect Foulkes says Rhode Island should opt into the program.",
          "url": "https://www.newsbreak.com/wpri-12-news-1589977/5099924156036-gov-elect-foulkes-says-ri-should-opt-into-school-choice-tax-credit-program"
        },
        {
          "date": "2026-12-18",
          "text": "The Boston Globe reports Senate President Valarie Lawson (D) is not inclined to let Rhode Island enroll: “It’s just very sketchy to me.”",
          "url": "https://www.bostonglobe.com/2026/12/18/metro/ri-senate-priorities-doctor-assisted-suicide-uri-medical-school/"
        },
        {
          "date": "2026-06-18",
          "text": "In his signing letter, Gov. McKee says he remains “deeply concerned about the program itself,” opposes using it for private school tuition, and would evaluate participating only if funds were limited to uses such as tutoring, transportation and educational technology.",
          "url": "https://files.constantcontact.com/95de6620601/6e5eeac4-bf04-42a1-b8ea-bda95009ee95.pdf"
        },
        {
          "date": "2026-06-18",
          "text": "Gov. McKee signs H 7163, requiring both the legislature and the governor to approve opting in.",
          "url": "https://news.ballotpedia.org/2026/06/23/gov-mckee-d-signs-bill-to-require-governor-legislature-agreement-before-opting-into-education-freedom-tax-credit/"
        }
      ]
    },
    "SC": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Henry McMaster",
      "optInGovernor": "Henry McMaster",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Exceptional Needs Children Fund credit",
        "detail": "State tax-credit scholarship program",
        "url": "https://dor.sc.gov/tax-credits/ecenc-program-credits"
      },
      "updates": [
        {
          "date": "2026-10-13",
          "text": "Gov. McMaster issues Executive Order 2026-23 directing the Department of Revenue to take applications from scholarship granting organizations for 2027.",
          "url": "https://governor.sc.gov/news/2026-10/gov-mcmaster-directs-scdor-assist-receiving-federal-education-tax-credit-program"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "SD": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Larry Rhoden",
      "optInGovernor": "Larry Rhoden",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "Partners in Education Tax Credit",
        "detail": "Insurance companies only",
        "url": "https://dlr.sd.gov/insurance/tax_credit_program.aspx"
      },
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2025-11-14",
          "text": "Gov. Rhoden announces South Dakota intends to participate.",
          "url": "https://news.sd.gov/news?id=news_kb_article_view&sys_id=d8db85984799b290a497127ba26d43a7"
        }
      ]
    },
    "TN": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Bill Lee",
      "optInGovernor": "Bill Lee",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-14",
          "text": "The Tennessee Department of Education opens applications for scholarship granting organizations, due Jan. 29, 2027.",
          "url": "https://www.tn.gov/education/news/2026/12/14/tdoe-announces-application-for-nonprofits-interested-in-federal-education-tax-credit-program-.html"
        },
        {
          "date": "2026-04-14",
          "text": "SB 2206 enacted, requiring Tennessee to opt in."
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2025-08-04",
          "text": "Gov. Lee’s office says Tennessee plans to opt in.",
          "url": "https://www.edweek.org/policy-politics/opt-in-or-not-states-weigh-big-decision-on-federal-school-vouchers/2025/08"
        }
      ]
    },
    "TX": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Greg Abbott",
      "optInGovernor": "Greg Abbott",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-12-10",
          "text": "The Texas Education Agency is taking applications from scholarship granting organizations, due Feb. 1, 2027.",
          "url": "https://tea.texas.gov/families-and-students/texas-scholarship-granting-organizations-sgos"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2025-12-10",
          "text": "Gov. Abbott announces he intends to opt Texas in.",
          "url": "https://gov.texas.gov/news/post/governor-abbott-announces-texas-intent-to-opt-in-to-federal-school-choice-tax-credit-program"
        }
      ]
    },
    "UT": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Spencer Cox",
      "optInGovernor": "Spencer Cox",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "VA": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Abigail Spanberger",
      "optInDate": "2026-01-01",
      "optInGovernor": "Glenn Youngkin",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "credit": {
        "name": "EISTC",
        "detail": "65% credit · Va. Code § 58.1-439.26",
        "url": "va-eistc.html"
      },
      "updates": [
        {
          "date": "2026-12-30",
          "text": "The IRS acting chief counsel writes to Gov. Spanberger that Virginia “made its choice for 2027” when Gov. Youngkin filed the election, and asks for the state’s list of scholarship granting organizations by Feb. 16.",
          "url": "https://www.virginiascope.com/irs-tells-spanberger-virginia-is-legally-obligated-to-participate-in-federal-scholarship-program/"
        },
        {
          "date": "2026-12-30",
          "text": "Gov. Spanberger’s spokesperson answers the IRS letter: “the Commonwealth has not opted in.” The office points to an October IRS letter saying Virginia had not completed its election.",
          "url": "https://www.virginiascope.com/irs-tells-spanberger-virginia-is-legally-obligated-to-participate-in-federal-scholarship-program/"
        },
        {
          "date": "2026-12-23",
          "text": "Fox News reports U.S. Education Secretary Linda McMahon has written to Gov. Spanberger urging her to reconsider and join by Jan. 1.",
          "url": "https://www.foxnews.com/media/linda-mcmahon-presses-democratic-governors-arizona-virginia-illinois-join-school-choice-program"
        },
        {
          "date": "2026-12-22",
          "text": "Gov. Spanberger’s spokesperson says “the governor will not depend on an untested program that relies on donations,” pointing to her $69 million budget proposal for intensive tutoring.",
          "url": "https://wjla.com/news/local/pressure-mounting-on-gov-spanberger-to-opt-into-federal-scholarship-tax-credit-program"
        },
        {
          "date": "2026-12-21",
          "text": "As New Jersey opts in, House Minority Leader Terry Kilgore (R) presses Gov. Spanberger to change course: “It will be interesting to see if she has the political will many other Democrat governors have shown.”",
          "url": "https://www.virginiascope.com/gop-ramps-up-calls-for-spanberger-to-join-federal-scholarship-program/"
        },
        {
          "date": "2026-12-02",
          "text": "The White House names Gov. Spanberger among six “Democrat governors” who have “outright rejected” the program.",
          "url": "https://www.whitehouse.gov/releases/2026/12/tds-in-action-democrat-governors-block-student-scholarships-and-foster-kids-savings/"
        },
        {
          "date": "2026-11-20",
          "text": "WTVR reports a spokesperson for Gov. Spanberger said “The Governor has been clear that Virginia will not be opting into this program this year.”",
          "url": "https://wtvr.com/news/local-news/virginia-opts-out-federal-tax-credit-scholarship-program-nov-20-2026"
        },
        {
          "date": "2026-11-18",
          "text": "House Minority Leader Terry Kilgore and House Republicans announce legislation to require Virginia to take part in the program.",
          "url": "https://www.13newsnow.com/article/news/education/virginia-legislators-challenge-gov-spanbergers-block-on-federal-education-tax-credit/291-5c5d40b2-c1b1-4dfb-a4d5-04d47335d252"
        },
        {
          "date": "2026-11-17",
          "text": "Gov. Spanberger says “My decision to not enter into the program this year is one that I feel very strongly about,” to keep public dollars in public education.",
          "url": "https://wjla.com/news/local/virginia-opts-out-of-federal-scholarship-tax-credit-program-for-education-expenses-governor-abigail-spanberger-november-2026"
        },
        {
          "date": "2026-11-15",
          "text": "Treasury Secretary Scott Bessent says Virginia has already elected to participate in 2027 and that Gov. Spanberger is required under federal law to complete the process: “Governor Spanberger: certify the scholarship organizations.”",
          "url": "https://redstate.com/ben-smith/2026/11/16/scott-bessent-blasts-spanberger-for-blocking-school-scholarships-as-virginia-kids-lose-out-n2209451"
        },
        {
          "date": "2026-11-13",
          "text": "Gov. Spanberger’s office says Virginia will not take part in the program this year and will not finish the enrollment Gov. Youngkin started, saying the administration does not believe the program would benefit public school students.",
          "url": "https://www.jns.org/news/u-s-news/virginias-spanberger-rejects-federal-scholarship-tax-credit-program"
        },
        {
          "date": "2026-10-09",
          "text": "Gov. Spanberger says “We’re continuing to evaluate the program and where Virginia is and what our options are moving forward.”",
          "url": "https://richmond.com/news/state-regional/education/article_9d9ce59a-fe80-4e61-bc38-eae826fa9a61.html"
        },
        {
          "date": "2026-10-09",
          "text": "The Richmond Times-Dispatch reports Virginia’s participation is “in question,” with a chance the state will rescind its decision to participate.",
          "url": "https://richmond.com/news/state-regional/education/article_9d9ce59a-fe80-4e61-bc38-eae826fa9a61.html"
        },
        {
          "date": "2026-10-01",
          "text": "Gov. Spanberger’s office says the administration is reviewing the new federal rules and remains committed first to Virginia’s public school students.",
          "url": "https://www.thecentersquare.com/virginia/article_42f0912f-0a24-4fd7-8c94-91bdd4afdbcc.html"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        },
        {
          "date": "2026-01-09",
          "text": "Gov. Youngkin announces Virginia is the first state to formally opt in, effective January 1.",
          "url": "https://www.potomaclocal.com/2026/01/10/virginia-first-state-to-opt-into-education-freedom-tax-credit-program/"
        }
      ]
    },
    "VT": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Phil Scott",
      "optInDate": "2026-12-30",
      "optInGovernor": "Phil Scott",
      "irsListed": "2026-12-30",
      "updates": [
        {
          "date": "2026-12-30",
          "text": "Added to the IRS list of participating states.",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states"
        },
        {
          "date": "2026-12-30",
          "text": "Gov. Scott’s office announces Vermont has opted in for 2027. It says parts of a state law passed before the federal rules were final still need to be addressed, and that he will work with legislators on it.",
          "url": "https://vtdigger.org/2026/12/30/phil-scott-opts-vermont-into-trumps-school-choice-tax-credit/"
        },
        {
          "date": "2026-12-23",
          "text": "WCAX reports Gov. Scott praised the credit in a recent radio appearance: “We’re looking at other ways to get this moving in the right direction, because it’s a win-win.” He has until the end of the year to decide.",
          "url": "https://www.wcax.com/2026/12/23/gov-scott-open-federal-school-choice-tax-credit-vermont-debate-grows/"
        },
        {
          "date": "2026-12-16",
          "text": "Gov. Scott says of opting in, “I think it’s a great idea to do this,” but “the legislature tied our hands a bit on this”; he adds, “You’ll know in the next couple of weeks.”",
          "url": "https://fyivt.com/attorney-general-told-scott-nov-6-vermont-scholarship-limits-preempted-list-frozen/"
        },
        {
          "date": "2026-11-06",
          "text": "Attorney General Charity Clark notifies Gov. Scott and legislative leaders that federal rules will preempt Vermont’s limits on scholarship organizations as of Dec. 1.",
          "url": "https://fyivt.com/images/ago-2026-11-06-3-vsa-24-preemption-notice.pdf"
        },
        {
          "date": "2026-07-10",
          "text": "Gov. Scott says in a statement that his team is awaiting further guidance from Treasury before making a final decision to opt in: “So at this time, we fully intend to, in an effort to make sure Vermont students can benefit from it.”",
          "url": "https://vtdigger.org/2026/07/10/vermonts-public-schools-could-benefit-from-a-new-federal-school-choice-tax-credit-program-but-skeptics-abound/"
        },
        {
          "date": "2026-06-18",
          "text": "Gov. Scott signs H.933, limiting how scholarships under the federal credit can be used.",
          "url": "https://news.ballotpedia.org/2026/07/06/vermont-enacts-bill-to-limit-how-scholarships-under-education-freedom-tax-credit-can-be-used/"
        }
      ]
    },
    "WA": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Bob Ferguson",
      "updates": [
        {
          "date": "2026-12-21",
          "text": "State Reps. Travis Couture (R) and Matt Marshall (R) prefile HB 1120, a bill requiring Washington to take part in the program.",
          "url": "https://app.leg.wa.gov/billsummary?BillNumber=1120&Year=2027"
        },
        {
          "date": "2026-12-18",
          "text": "Gov. Ferguson announces Washington will not opt in for 2027: without final rules, “the only responsible course of action is to opt out for the first year.” He says he remains “open-minded” about 2028.",
          "url": "https://governor.wa.gov/news/2026/governor-ferguson-statement-regarding-federal-scholarship-tax-credit"
        },
        {
          "date": "2026-12-18",
          "text": "U.S. Rep. Michael Baumgartner (R) says Gov. Ferguson “gets an F-” and calls on the Legislature to override the decision.",
          "url": "https://mynorthwest.com/mynorthwest-politics/scholarship-tax-credit/4313734"
        },
        {
          "date": "2026-10-21",
          "text": "U.S. Education Secretary Linda McMahon says she has not personally received any inquiries about the program from Gov. Ferguson or Superintendent Reykdal.",
          "url": "https://seattlered.com/education/ferguson-federal-scholarship-tax-credit-linda-mcmahon"
        },
        {
          "date": "2026-10-19",
          "text": "U.S. Rep. Michael Baumgartner joins Secretary McMahon in Spokane Valley to urge Gov. Ferguson to opt in.",
          "url": "https://www.khq.com/news/u-s-secretary-of-education-rep-baumgartner-urge-ferguson-to-opt-in-to-education-tax/article_a003bfdd-30e9-4e3f-88a6-eebf3887624a.html"
        },
        {
          "date": "2026-10-19",
          "text": "As U.S. Education Secretary Linda McMahon urges Washington to opt in, Gov. Ferguson’s spokesperson says he still hasn’t decided.",
          "url": "https://www.spokesman.com/stories/2026/oct/19/us-education-secretary-urges-ferguson-to-join-scho/"
        },
        {
          "date": "2026-10-16",
          "text": "State Rep. Travis Couture (R) answers Superintendent Reykdal’s letter and urges Washington to join the program.",
          "url": "https://seattlered.com/education/couture-reykdal-education-freedom-tax-credit-letter"
        },
        {
          "date": "2026-10-14",
          "text": "Six Republican state senators, including Sen. Judy Warnick, write to Gov. Ferguson urging him to opt in.",
          "url": "https://www.yoursourceone.com/columbia_basin/senators-including-grant-county-s-warnick-press-ferguson-to-join-federal-education-tax-credit-program/article_784a9093-2e09-48e1-b67a-72851e89ef4f.html"
        },
        {
          "date": "2026-10-13",
          "text": "Gov. Ferguson’s office says his position has not changed, the review of the new rules is underway and he will announce a decision when he makes one.",
          "url": "https://www.jns.org/news/u-s-news/washington-governor-accused-of-delay-tactic-as-he-weighs-opting-state-into-federal-education-tax-credit-program"
        },
        {
          "date": "2026-10-12",
          "text": "Gov. Ferguson’s office says he is still on the fence and reviewing the new federal rules thoroughly.",
          "url": "https://www.spokesman.com/stories/2026/oct/12/state-schools-chief-opposes-federal-program-gov-fe/"
        },
        {
          "date": "2026-10-09",
          "text": "State schools Superintendent Chris Reykdal writes to Gov. Ferguson urging him not to opt in this year.",
          "url": "https://www.opb.org/article/2026/10/15/washington-schools-chief-urges-governor-to-reject-federal-tax-credit/"
        },
        {
          "date": "2026-09-16",
          "text": "Gov. Ferguson’s office says he will not decide until final federal rules are out.",
          "url": "https://washingtonstatestandard.com/2026/09/16/will-a-new-federal-education-tax-credit-be-available-in-washington/"
        }
      ]
    },
    "WI": {
      "status": "not-participating",
      "verified": true,
      "currentGovernor": "Tony Evers",
      "updates": [
        {
          "date": "2026-12-02",
          "text": "The White House names Gov. Evers among six “Democrat governors” who have “outright rejected” the program.",
          "url": "https://www.whitehouse.gov/releases/2026/12/tds-in-action-democrat-governors-block-student-scholarships-and-foster-kids-savings/"
        },
        {
          "date": "2026-04-02",
          "text": "In a radio address, Gov. Evers celebrates his veto and says public funds should go to public schools.",
          "url": "https://content.govdelivery.com/accounts/WIGOV/bulletins/41118a6"
        },
        {
          "date": "2026-03-30",
          "text": "Gov. Evers vetoes AB 602, an opt-in bill.",
          "url": "https://docs.legis.wisconsin.gov/2025/proposals/ab602"
        },
        {
          "date": "2025-09-09",
          "text": "Gov. Evers says he will not opt Wisconsin in.",
          "url": "https://www.jsonline.com/story/news/politics/2025/09/09/tony-evers-says-he-wont-sign-on-to-federal-school-choice-tax-credits/85997868007/"
        }
      ]
    },
    "WV": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Patrick Morrisey",
      "optInGovernor": "Patrick Morrisey",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-11-19",
          "text": "Gov. Morrisey opens applications for West Virginia’s first list of scholarship granting organizations; applications are due Dec. 9.",
          "url": "https://governor.wv.gov/article/governor-morrisey-announces-applications-education-freedom-tax-credit"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    },
    "WY": {
      "status": "opted-in",
      "verified": true,
      "currentGovernor": "Mark Gordon",
      "optInGovernor": "Mark Gordon",
      "irsListed": "2026-03-17",
      "irsListedBy": true,
      "updates": [
        {
          "date": "2026-10-12",
          "text": "The Wyoming Department of Education opens applications from scholarship granting organizations, due Dec. 1 for 2027; the governor’s office gives final approval.",
          "url": "https://sheridanmedia.com/news/253010/wde-opens-applications-for-scholarship-granting-organizations-under-the-federal-tax-credit-scholarship-program/"
        },
        {
          "date": "2026-03-17",
          "text": "On the IRS list of participating states (earliest archived edition).",
          "url": "https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc"
        }
      ]
    }
  };

  /* Whether Scholar Street is accepting §25F gifts for a state: 'yes' or 'no'.
     A state left out shows "Check back soon". Set by hand when a state is
     switched on or off for giving; the scheduled update job never edits it. */
  var GIFTS = {
    "CO": "yes", "DC": "yes",
    "AK": "no", "AL": "no", "IN": "no", "MT": "no", "NJ": "no", "NY": "no", "PA": "no",
    "TX": "no", "VA": "no", "WV": "no"
  };

  window.SS_STATES = Object.keys(NAMES).map(function (code) {
    var known = KNOWN[code];
    return {
      code: code,
      name: NAMES[code],
      status: known ? known.status : null,
      verified: known ? known.verified : false,
      optInDate: known ? known.optInDate || null : null,
      optInGovernor: known ? known.optInGovernor || null : null,
      optInVia: known ? known.optInVia || null : null,
      currentGovernor: known ? known.currentGovernor : null,
      irsListed: known ? known.irsListed || null : null,
      irsListedBy: known ? !!known.irsListedBy : false,
      credit: known ? known.credit || null : null,
      updates: known ? known.updates || [] : [],
      gifts: GIFTS[code] || null
    };
  });

  /* Shown above the table as "Updated <date>". Set it to the day the data
     was last reviewed and changed -- every update PR sets it to its run
     date, so it goes live when that PR is merged. Don't bump it on a run
     that changed nothing. */
  window.SS_UPDATED = '2027-01-01';

  /* The "current as of" date printed on the IRS participating-states page when
     it was last checked. Shown in small text above the table. */
  window.SS_IRS_AS_OF = '2027-01-01';

  /* Statuses Scholar Street has set by hand. publish_state_pr.py holds any
     scheduled run that changes one; only a person can lift an override. */
  window.SS_STATUS_OVERRIDES = {
    "CA": "opted-in (Mel, 2027-01-01: election filed Dec. 31, 2026; not on the IRS list yet)",
    "VA": "not-participating (Mel, 2026-12-07: Gov. Spanberger declined)"
  };

  /* Official governor's office website for each current governor, keyed by
     name as it appears above. From USA.gov's state pages (usa.gov/states/<state>),
     checked 2026-09-28 to load; where a site redirected, the final address is
     used. Virginia's is the "About the Governor" page. Several of these sites
     block scripts (403) but open normally in a browser. A name missing here
     just shows unlinked -- add one when a governor changes. */
  window.SS_GOVERNOR_LINKS = {
    "Abigail Spanberger": "https://www.governor.virginia.gov/about-the-governor/",
    "Andy Beshear": "https://governor.ky.gov/",
    "Bill Lee": "https://www.tn.gov/governor.html",
    "Bob Ferguson": "https://governor.wa.gov/",
    "Brad Little": "https://gov.idaho.gov/",
    "Brian Kemp": "https://gov.georgia.gov/",
    "Dan McKee": "https://governor.ri.gov/",
    "Gavin Newsom": "https://www.gov.ca.gov/",
    "Greg Abbott": "https://gov.texas.gov/",
    "Greg Gianforte": "https://governor.mt.gov/",
    "Gretchen Whitmer": "https://www.michigan.gov/whitmer",
    "Henry McMaster": "https://governor.sc.gov/",
    "JB Pritzker": "https://gov.illinois.gov/",
    "Janet Mills": "https://www.maine.gov/governor/mills/",
    "Jared Polis": "https://www.colorado.gov/governor/",
    "Jeff Landry": "https://gov.louisiana.gov/",
    "Jim Pillen": "https://governor.nebraska.gov/",
    "Joe Lombardo": "https://www.gov.nv.gov/",
    "Jonathan Kreiss-Tomkins": "https://gov.alaska.gov/",
    "Josh Green": "https://governor.hawaii.gov/",
    "Josh Shapiro": "https://www.pa.gov/governor",
    "Josh Stein": "https://governor.nc.gov/",
    "Kathy Hochul": "https://www.governor.ny.gov/",
    "Katie Hobbs": "https://azgovernor.gov/governor/meet-governor-katie-hobbs",
    "Kay Ivey": "https://governor.alabama.gov/",
    "Kelly Armstrong": "https://www.governor.nd.gov/",
    "Kelly Ayotte": "https://www.governor.nh.gov/",
    "Kevin Stitt": "https://oklahoma.gov/governor.html",
    "Kim Reynolds": "https://governor.iowa.gov/",
    "Larry Rhoden": "https://governor.sd.gov/",
    "Laura Kelly": "https://www.governor.ks.gov/",
    "Mark Gordon": "https://governor.wyo.gov/",
    "Matt Meyer": "https://governor.delaware.gov/",
    "Maura Healey": "https://www.mass.gov/orgs/governor-maura-healey-and-lt-governor-kim-driscoll",
    "Michelle Lujan Grisham": "https://www.governor.state.nm.us/",
    "Mike Braun": "https://www.in.gov/gov/",
    "Mike DeWine": "https://governor.ohio.gov/home",
    "Mike Dunleavy": "https://gov.alaska.gov/",
    "Mike Kehoe": "https://governor.mo.gov/",
    "Mikie Sherrill": "https://www.nj.gov/governor/",
    "Ned Lamont": "https://portal.ct.gov/governor",
    "Patrick Morrisey": "https://governor.wv.gov/",
    "Phil Scott": "https://governor.vermont.gov/",
    "Ron DeSantis": "https://www.flgov.com/eog/",
    "Sarah Huckabee Sanders": "https://governor.arkansas.gov/",
    "Spencer Cox": "https://governor.utah.gov/",
    "Tate Reeves": "https://governorreeves.ms.gov/",
    "Tim Walz": "https://mn.gov/governor/",
    "Tina Kotek": "https://www.oregon.gov/gov/Pages/index.aspx",
    "Tony Evers": "https://evers.wi.gov/pages/home.aspx",
    "Wes Moore": "https://governor.maryland.gov/leadership/governor-wes-moore"
  };
})();
