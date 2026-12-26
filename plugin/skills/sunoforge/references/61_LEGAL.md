---
file_id: 61_LEGAL
version: "5.1.0"
layer: data
role: legal
description: >
  Copyright, commercial rights, voice/training consent, streaming & distributor policies, Suno/Udio litigation, watermarking, and regulation (EU AI Act, Denmark L 49, US NO FAKES S.4591) for the Vocal Trio (Suno, Google Lyria/Flow, ElevenMusic) as of 2026-12-21.
valid_as_of: "2026-12-21"
expires: "verify distributor policies and court rulings after 2027-02"
scope: commercial_rights · voice_consent · streaming_policies · litigation · watermarking · regulation
depends_on: [01_ENTRY, 31_SUNO_STUDIO, 50_GOOGLE_LYRIA, 51_ELEVEN_COMPARE]
used_by: [SKILL, 01_ENTRY, 51_ELEVEN_COMPARE]
authority: "FACTUAL LEGAL SUMMARY (NOT LEGAL ADVICE; ON-REQUEST)"
updated: "2026-12-21"
---

# ⚖️ SUNOFORGE v5.1.0 — RIGHTS BEFORE RELEASE
# DATA layer · <=40 KB lazy module · valid as of 2026-12-21

> ⚠️ **Not legal advice.** Factual summary of publicly reported positions as of 2026-12-21. Read current vendor terms before commercial release.

## §1 · THE DISTINCTION EVERYTHING ELSE DEPENDS ON

The single most consequential misunderstanding in this field.

### "COMMERCIAL RIGHTS"
A permission from the platform: *we will not pursue you for using this commercially.*
A term of your contract with them.
  - It exists because they granted it, and it can change when terms change.
  - It is conditional — on your plan, and on Suno also on the download (§2).
  - It says nothing about anyone else's claims.
  - It is not a warranty that the output infringes nothing.

### "COPYRIGHT"
A property right in the work itself: *this is mine, and I can stop others using it.*
  - Arises from authorship, not from a contract.
  - For purely machine-generated output, many jurisdictions hold that no one holds
    it — including United States registration practice [COMMUNITY, consistently
    reported].
  - Human contribution — your lyrics, your voice, your arrangement decisions, your
    editing — may carry its own protection independently of the generated audio.

WHY THE GAP MATTERS — you can hold full commercial rights to a track and still be
unable to stop someone distributing an identical copy, register it with a collecting
society, give a client the warranties a contract normally requires, or prove
authorship in a dispute.

Suno's own terms and plan docs say it plainly: Pro, Premier and Platinum users receive Suno's rights in the
output, but "Due to the nature of machine learning, Suno makes no representation or
warranty to you that any copyright will vest in any Output." [OFFICIAL]
The same terms forbid obtaining output "by any means other than a download channel
made available by Suno… (for example, recording or stream ripping are prohibited)".
Quoted from Suno's Terms of Service (revised 2026-08-10, in force 2026-09-03):
https://suno.com/terms-of-service — the terms are Suno's; the quotes are short and unchanged.

## §2 · WHERE EACH PLATFORM STANDS

⚠️ Plan names and what they unlock live in 31_SUNO_STUDIO::§12, 51_ELEVEN_COMPARE::§3. No prices
anywhere. This section describes the character of each position.

─── SUNO ─── terms dated 2026-08-10, in force since 2026-09-03 [OFFICIAL]
  Every quote in this block is from Suno's Terms of Service, https://suno.com/terms-of-service
  FREE          "you will only use such Outputs for your lawful, personal and
                non-commercial purposes". (Older guides add an attribution
                requirement; the current clause has none.)
  PRO / PREMIER / PLATINUM (all three paid plans include commercial use rights [OFFICIAL,
                help.suno.com 2026-11-17]; no ToS revision found after 2026-09-03): "Suno
                hereby assigns to you all of its right, title and interest in
                and to any Output owned by Suno…" — subject to the commercial-use
                conditions.
  THE NEW RULE  commercial use needs a download through an approved channel, capped
                per plan; downloaded songs on paid plans remain yours (the quotes and
                the caps: 31_SUNO_STUDIO::§12).
  REMIXES       of another user's song are "a joint work owned jointly and equally by
                you and the Remixer" and may be used only for "lawful, personal and
                non-commercial purposes" — on every plan.
  MARKS         "You agree not to remove, alter, obscure or circumvent any
                fingerprint, watermark or metadata Suno appends to an Output for
                the purpose of concealing or misrepresenting the provenance,
                service tier, or status of that Output."
  UPLOADS       every submission — lyrics, audio, voice, training tracks — is licensed
                to Suno "worldwide… perpetual, irrevocable" including for improving
                "the artificial intelligence and machine learning models" (§3).

  CHANGED IN OCTOBER 2026 [OFFICIAL]: a song made while not subscribed qualifies once
  downloaded with a paid download credit; the creator's own remixes too, other
  people's songs never (quote and detail: 31_SUNO_STUDIO::§12).

  THE THREE TRAPS:
  1. Free downloads are personal. Trial downloads on Free are non-commercial; a
     Free-plan song becomes eligible only when it is downloaded with a PAID download
     credit (a subscription or bought downloads).
  2. Made-but-not-downloaded is not enough. Download what you intend to release with
     a paid download credit; the monthly cap is part of release planning.
  3. **Visuals & Custom Models [OFFICIAL / NOT PUBLISHED]:** Visuals help states only that
     outputs "must follow our Community Guidelines and Terms of Service" — commercial terms
     for Visuals video outputs and ownership of Custom Model outputs are NOT PUBLISHED. Do
     not guarantee commercial rights on Visuals videos.

### GOOGLE — LYRIA, GEMINI APP, FLOW MUSIC
  PROVENANCE      Imperceptible SynthID audio watermark on every generated or edited track
                  [OFFICIAL, blog.google 2026-12-15]; verifiable in the Gemini app or Google's
                  SynthID portal. **C2PA metadata is embedded automatically alongside SynthID
                  on Gemini API `lyria-4`** [OFFICIAL, migration docs 2026-12-21] and on Vertex
                  Lyria 3 Pro [OFFICIAL] (Flow Music C2PA status not confirmed).
  COMMERCIAL USE  ⚠️ not stated clearly enough for this system to rely on. The app,
                  the API and Flow Music are governed by different documents. Third
                  parties say Flow Music's paid plans include commercial use; the
                  primary clause was not found [UNVERIFIED].
  WHAT TO DO      read the terms of the surface you generated on, not "Google's
                  terms" in general.
  BLOCKED INPUTS  specific artist voices and copyrighted lyrics [OFFICIAL].

─── ELEVENMUSIC ─── [OFFICIAL] Music Terms, "Last updated: 09 October 2026" (verified unchanged 2026-12-21; separate product ElevenMusic `elevenmusic.io` Terms of Use: 11 September 2026)
  The Terms decide, and they are narrower than the launch posts. Free: downloads "Not
  permitted", streaming distribution prohibited, attribution required when
  distributing. Starter: streaming distribution prohibited. Creator and up: streaming
  distribution permitted. Every plan below Enterprise Music excludes "film, TV, radio,
  and Studio Games"; only Enterprise Music has "All online and offline commercial use
  permitted". Free to Pro are for individual use only. Updates that materially reduce
  rights take effect 30 days after notice [secondary summary, not re-read].
  The 2026-09-11 posts ("You own what you make… including Free", Free commercial with
  credit, "cleared for nearly all commercial uses… film and television") are
  superseded where they conflict for tracks made after 2026-10-09; earlier tracks
  keep the permissions they were made under — ElevenLabs' own words (51_ELEVEN_COMPARE::§1).
  Downloads are blocked for tracks built on another artist's song. Clause 3.4 (Marking):
  ElevenLabs may mark Output as AI-generated but does not warrant any watermark/provenance
  signal, and its marking does not satisfy your legal disclosure duties. Full table: 51_ELEVEN_COMPARE::§1.

### AGGREGATORS
  The upstream terms attach to the account holder — the aggregator. With Suno's rights
  now bound to the user's own download on the user's own paid plan, output bought
  through a reseller is hard to call yours. 51_ELEVEN_COMPARE::§2.

## §3 · UPLOADING YOUR VOICE

─── THE VERIFICATION STEP ─── [OFFICIAL]
You read a random phrase aloud; it is compared with the singing you uploaded. It
exists to stop you cloning someone else's voice. It is a safeguard: tools that clone
a voice in seconds WITHOUT such a step are faster only because they check nothing.

─── THE CHECKBOX ─── [OFFICIAL]
You "affirm that you have the rights to use this voice". The terms go further: "you
can only create a Voice Model resembling your own voice".

─── THE TRAINING LICENCE ─── [OFFICIAL]
Editions up to v3.0 described a separate checkbox permitting training on your voice.
In the current terms, training permission is part of the general licence every
upload grants — worldwide, perpetual, irrevocable, including for improving Suno's
models. You do not tick it separately; you agree to it by uploading.
  ⚠️ This is a decision about your voice as biometric-adjacent personal data. Whether
  deleting the voice withdraws anything is not documented [UNVERIFIED].

### SOMEONE ELSE'S VOICE
Do not upload it. Beyond the terms, unauthorised voice cloning is prohibited by the
major streaming services (§5) and is among the most actively litigated areas here —
a US artist-identity class action against Suno was filed in August 2026 (§6).
Consent from the voice's owner should be explicit and written if the work goes
anywhere near commercial use.

Voices is 18+ and not offered in every country [OFFICIAL]. Feature details: 30_SUNO_CORE::§5.

## §4 · TRAINING A MODEL ON YOUR CATALOGUE

### THE REQUIREMENT
  Suno Custom Models: "You must own the rights to all of the songs you upload"
  [OFFICIAL]. ElevenMusic Finetunes: "non-copyrighted tracks you own", screened
  automatically [OFFICIAL].

### HOW IT IS ENFORCED
  On Suno by the terms, not by a technical check. The absence of a barrier is not
  permission — it is liability sitting with you. The uploads also fall under the
  training licence in §2.

### WHAT IS NOT DOCUMENTED
  [UNVERIFIED] What happens to a trained model after a rights complaint.

### SITUATIONS PEOPLE GET WRONG
  ❌ A band's catalogue, uploaded by one member — rights are usually shared
  ❌ Tracks you produced for someone else — producing is not owning
  ❌ A client's catalogue on the client's verbal say-so — get it in writing, from
     whoever holds the rights, which may be a label
  ❌ Material licensed for one purpose — a sync or stock licence almost never
     includes training
  ❌ "It's only for my own use" — the terms do not turn on intent
  ✅ Music you wrote, recorded and own outright
  ✅ Material with a written licence that explicitly covers AI training

IF THE PROJECT IS COMMERCIAL: a saved Style description reused across tracks gives
much of the same consistency with none of this exposure (23_PRESETS::§8).
Requirements and limits of the feature itself: 30_SUNO_CORE::§6.

## §5 · STREAMING, DISTRIBUTION AND PLATFORM POLICIES

─── SPOTIFY ─── [OFFICIAL, 2026-08-11 — quotes from https://newsroom.spotify.com/2026-08-11/ai-persona-badges-transparency/]
  "starting mid-September, you'll begin to see an AI Persona badge on some artist
  profiles" — a profile whose identity "may be AI-generated and does not represent a
  real person". Artists can self-disclose in Spotify for Artists; Spotify also reviews
  profiles itself, starting with those above audience thresholds; artists can appeal.
  "By default, Spotify will not include AI Personas in any editorial or algorithmic
  recommendations."
  The badge "is about the artist's public identity, not about how the music was
  made". For how music was made: AI Credits (tens of thousands submitted daily) and
  SongDNA. Also in 2026: Verified by Spotify, Artist Profile Protection (artists
  approve releases delivered under their name).
  Earlier and still in force [COMMUNITY]: unauthorised voice cloning prohibited;
  mass-upload spam filtered; AI disclosure in credits via the industry metadata
  standard; a major-label deal lets subscribers make AI covers and remixes in-app.

  UPDATED [OFFICIAL, Spotify newsroom 2026-10-20 / 2026-11-17]: "Thousands of AI Personas
  are now labeled… excluded from editorial or algorithmic recommendations by default";
  tracks with high likelihood of AI origin are "10 times more likely to fall below the
  [1,000-stream royalty] threshold"; Artist Profile Protection opened to all artists
  2026-11-17.
  PRACTICAL READING: AI-made music is allowed. A fictional human artist persona on top
  of it now costs you recommendations. Present yourself as who you are.

─── DEEZER ─── [OFFICIAL, 2026-07-21]
  About 90,000 fully AI-generated tracks a day — over half of new uploads at the June
  2026 peak. Detected AI tracks are tagged for listeners (since 2025 by most of the release;
  one passage says June 2026 — the text contradicts itself) and left out
  of algorithmic and editorial recommendations. Deezer will take down AI tracks used
  for streaming fraud and those not streamed for six months or more. Fully AI tracks
  are 1–3 % of listening; up to 85 % of their 2025 streams were fraudulent and
  demonetised. Deezer detects output of "the most prolific generative models, such as
  Suno and Udio" and licenses its detector to others.

─── APPLE MUSIC ─── [COMMUNITY: trade press, 2026-08]
  "Made With AI" labels on tracks that providers identify as materially AI-generated;
  distributor Ditto reported (2026-10) that "Spotify and Apple Music now require every
  release to declare whether it contains AI-generated content" [COMMUNITY].

─── YOUTUBE ─── [COMMUNITY, May 2026, no change found since]
  Realistic AI-generated video is detected and labelled automatically, whether or not
  the creator discloses it; labelling reportedly does not affect recommendations or
  monetisation (one unverified source claims exclusion of fully AI tracks from subscription
  payouts — primary source not found [UNVERIFIED]). A song over a static image is a video.

─── TIDAL ─── [OFFICIAL, tidal.com AI Policy, verified 2026-12-20; effective 2026-12-09]
  "Tidal will not accept wholly AI-generated music" and "will therefore remove music we
  determine to be 100% AI-generated." Deliveries whose metadata declares creation solely by
  AI tools are rejected; music with AI elements (not 100% AI) is permitted. Tidal does not
  publish a technical definition of "wholly AI-generated".

─── BANDCAMP · QOBUZ · AMAZON MUSIC ─── [COMMUNITY, policy summaries 2026-11]
  Bandcamp: prohibits fully AI-generated music (since Jan 2026). Qobuz: contractually does
  not accept 100% AI deliveries. Amazon Music: no public AI policy found.
  PRACTICAL RULE for [11]: no fully AI-generated tracks to Tidal, Bandcamp or Qobuz; no AI audio even in part to CD Baby or Soundrop.

### SUNO COMMUNITY GUIDELINES — updated 2026-10-01 [OFFICIAL]
  Nine violation areas (bullying, violence and hate, self-harm, age-restricted content,
  restricted items, scams and spam, false information, intellectual property,
  impersonation) with tiered enforcement — removal, warnings, losing specific features,
  a ban — and an appeals process. Named outright: unauthorized reproduction of existing
  songs, voices or likeness; bots and scraping; fake engagement; fake leaks; and
  evading Suno's enforcement or controls. The platform is 13+ (Voices 18+).
  For this system: help write original music; never help get around Suno's similarity
  checks or filters (13_DIAGNOSE).

### DISTRIBUTORS
  BELIEVE / TUNECORE [OFFICIAL, 2026-09-08, https://www.believe.com/press-release/believe-and-suno-announce-strategic-partnership/] — "All tracks created by artists using
  Suno's new industry partner model will become eligible to distribute through
  Believe and TuneCore", reversing Believe's April 2026 block on Suno's earlier models.
  Believe and TuneCore artists who opt in are included in Suno's new models and paid.
  DISTROKID [COMMUNITY: trade press quoting the complaint, 2026-09] — sued by UMG for
  deceptive practices and infringement, accused of passing off mass AI uploads as
  artist releases. The complaint says it is "not about the distribution of
  AI-generated music when clearly disclosed as such" (Music Business Worldwide:
  https://www.musicbusinessworldwide.com/universal-music-group-sues-distrokid-ai-generated-slop/).
  DISTROKID AI CREDITS [COMMUNITY quoting OFFICIAL, updated Nov 2026]: DistroKid displays
  AI Credits on Spotify, Apple Music and YouTube, and may apply an AI tag when ACRCloud
  flags a track as potentially AI-generated. UMG v. DistroKid (D. Del., filed 2026-09-15,
  response due 2026-12-04) is a separate lawsuit from the SDNY subpoena in UMG v. Suno.
  TUNECORE [COMMUNITY, Oct–Nov 2026]: "only distributes music created using GenAI models
  trained on fully licensed datasets" (Suno partner model v6 eligible per Believe deal).
  CD BABY / SOUNDROP (Downtown) [COMMUNITY]: "cannot accept AI-generated content… including
  partly AI-generated recordings." Always check your distributor's current terms.

### THE GENERAL SHAPE
  AI music is allowed. Impersonation is not. Spam and fraud are removed. Disclosure is
  expected and increasingly automatic — Deezer tags, Spotify badges personas, Apple
  Music labels tracks, YouTube labels video. Undisclosed AI music is detected more often than
  it is hidden. The real line is honesty: about the voice, the artist identity, and
  the volume.

## §6 · LITIGATION — THE STATE OF PLAY

─── GEMA v SUNO — Landgericht München I, 2026-07-31, Az. 42 O 763/25 ─── [OFFICIAL]
  The copyright chamber granted GEMA's claims for an injunction, disclosure and
  damages in the main ("überwiegend stattgegeben"). Six works: "Atemlos durch die
  Nacht", "Rasputin", "Big in Japan", "Forever Young", the "Mambo No. 5" refrain and
  "Daddy Cool"; the lyrics were not at issue.
  The court found the works "reproducibly contained" (translated from German) in
  Suno's v3.5 and v4 models —
  memorisation — with the models stored on servers in Germany; infringement both
  through training in the US and through reproduction in the model and in outputs;
  the text-and-data-mining exception did not cover it. The court also recorded that
  Suno obtained the recordings from YouTube by circumventing its "rolling cipher"
  protection. The judgment is not final: it is under appeal [COMMUNITY].
  Effect on users today: none documented. Those two models are retired anyway.

─── SUNO — OTHER CASES ─── [COMMUNITY: trade press]
  2024-06   UMG, Sony and Warner sue Suno in Massachusetts; still running for UMG and
            Sony
  2025-11   Warner settles and partners with Suno
  2026-08   BMG partners with Suno · Round Hill Music sues for $1 billion ·
            Jason Isbell leads a proposed class action over artist identity
  2026-05…08 First UMG & Sony v. Suno (D. Mass., original 560 works): 2026-05-21 labels
            moved to add 61,026 recordings found via Audible Magic; 2026-08-18 Judge
            Saylor reportedly DENIED adding the 61,026 works to the first suit (MBW;
            dispositive motions due 2027-04-09). Independent artist class actions (filed
            2025-06) remain pending (motion to dismiss under advisement since 2026-03-20).
  2026-09   SOCAN sues (early Sept) · Believe partnership (09-08) · v6 launch (09-09) ·
            UMG and Sony file a SECOND, 45-page suit in D. Mass. (09-18) listing 60,202
            recordings: v6 is "the fruit of the same poisoned tree" (2026-11-13 labels
            opposed Suno's request to stay this second suit).
  2026-10…12 Procedural steps & subpoenas: SDNY motion to compel DistroKid data (10-14);
            Apple contests Suno subpoena (hearing 12-01); CourtListener order on motion
            for miscellaneous relief (12-02); NVentures moved to block subpoena (11-13);
            Bond Capital subpoena (N.D. Cal. 3:26-mc-80304-SK) granted in part / denied
            in part (12-04). GEMA: Munich judgment under appeal at OLG München (case
            `6 U 2314/26 e`, not final [COMMUNITY, law firm]). No new major-label
            settlements with Suno found since Warner/BMG/Believe (UMG & Sony active).
            Suno: the claims are "fundamentally flawed on both the facts and the law";
            v6 "was trained on content licensed from our partners, interactions
            including creations and preference signals from our community, and the
            accumulated learnings from our team." — Suno's statement as quoted by
            Variety, 2026-09-18: https://variety.com/2026/music/news/sony-music-universal-music-sue-suno-label-backed-model-1236866921/

### ELSEWHERE
  Udio: settled with UMG (2025-10) and Warner (2025-11); licences with Merlin
  (2026-01) and Kobalt (2026-04); Sony still litigating and filed a second suit against
  Udio in SDNY on 2026-07-20 covering 30,117 recordings [COMMUNITY].
  ElevenLabs: multi-year agreement with UMG (announced shortly before 2026-09-11
  [date: COMMUNITY, MBW]), separate from Music v2.5 [OFFICIAL].
  Stability AI: alliances with UMG and Warner; investment from Sony, UMG and Warner
  [OFFICIAL: company news].

WHAT THIS MEANS FOR YOU:
  - Settlements and licences are why terms changed (§2). Obligations flow down.
  - A platform with open litigation may change its terms again, not necessarily in
    your favour.
  - Settlement is not licensing: it resolves the past; it does not license the future.
  - Using generated music commercially is not illegal. The point is to know which
    permission you actually have, and from whom.

## §7 · THE UDIO CASE — WHY EXPORT MATTERS

─── WHAT HAPPENED ─── [OFFICIAL + COMMUNITY]
Following its settlement with a major label group in late 2025, Udio disabled
downloads, giving users a window of about 48 hours to export their work. Generation,
remixing and link sharing continued; getting a file out did not.

─── THE POSITION NOW ─── [COMMUNITY]
Downloads remain disabled since 2025-10-29 ("downloading of audio, video, and stems has
been disabled"; "personal and non-commercial use only"; "a share link is the most you can
take with you" [COMMUNITY quoting OFFICIAL Udio Help Centre, updated 2026-02-17]; BuyDRM
hired 2026-07-14; Starstruck still not launched as of 2026-11-16 [COMMUNITY]). The licensed
successor, "Starstruck", was described in May 2026: a mobile app for fans with Cover,
Reimagine, Remix and Create modes, always starting from a chosen artist and song;
generic unattributed music not available; creations owned by the participating
artist's rights holder, not by the fan; no export to other services. Launch "later
this year"; not launched as of this date.

### THE LESSONS, WHICH ARE NOT ABOUT ONE PLATFORM
  1. **Export as you go.** A platform library is not storage. Download finished work
     when it is finished — on Suno that is now also when your commercial rights begin.
  2. **Terms can change retroactively in effect.** Nothing changed about the tracks
     users had made; their ability to reach them did.
  3. **A short window is the normal amount of notice.**
  4. **This is not unique.** A different service's migration made every past
     generation inaccessible (50_GOOGLE_LYRIA::§7); Suno capped downloads on songs made
     before the cap existed (31_SUNO_STUDIO::§12).
  5. **Keep your prompts, not only your outputs.** Generated audio is not
     reproducible, so a prompt is not a backup of the track — but it is a backup of
     the work, and the only part no platform can take.

## §8 · WATERMARKING AND PROVENANCE

  GOOGLE    SynthID on every Lyria output (including Lyria 4 generated and edited tracks),
            imperceptible [OFFICIAL, blog.google 2026-12-15]; verifiable in the Gemini app
            or Google's SynthID portal. **Automatic SynthID + C2PA** confirmed on Gemini API
            `lyria-4` [OFFICIAL, 2026-12-21] and C2PA on Vertex Lyria 3 Pro [OFFICIAL].
  SUNO      "We attach Content Credentials to songs generated on Suno" — C2PA, a
            machine-readable label that travels with the file; anyone can check a
            file or a link with Suno's "Check Content" tool (Safety page, updated
            2026-10-01) [OFFICIAL]. The terms forbid removing fingerprints,
            watermarks or metadata to hide a song's provenance or tier (§2)
            [OFFICIAL]. Suno also screens submitted
            prompts, lyrics and audio for similarity to existing recordings and lyrics
            [OFFICIAL].
  DEEZER    detects Suno and Udio output with its own tool and tags it (§5) [OFFICIAL].
  UDIO      Starstruck is described with inaudible watermarking and fingerprinting
            [COMMUNITY].
  ELEVENMUSIC  inaudible watermark confirmed via Content Provenance API (beta,
               `POST /v1/content-provenance/watermark`, up to 50 MB / 5 min, 25 checks/24 h;
               example `product: "Music"`) & Audio Detector; ElevenMusic FAQ states
               "Everything made on ElevenMusic is watermarked" (Music Terms 3.4: presence
               not warranted). Optional C2PA (`sign_with_c2pa: true`, default `false`, MP3
               only) available on `POST /v1/music`, `/v1/music/detailed`, `stem-separation`
               and `video-to-music` (absent on stream endpoints; web downloads undocumented) [OFFICIAL].

WHAT THIS MEANS: assume generated audio is identifiable as generated, indefinitely,
even after mixing and mastering. That is mostly fine — disclosure is expected, not
penalised (§5). It is a problem only for a plan that depended on the origin staying
hidden, and that plan is the thing to change.

DO NOT ATTEMPT REMOVAL: done to hide provenance or tier, it breaks Suno's terms (§2)
and turns a licensing question into an argument about intent.

## §9 · REGULATION — EU AI ACT TRANSPARENCY

[OFFICIAL, European Commission — quotes from https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content]
The final Code of Practice on marking and labelling AI-generated content is published. It is voluntary and helps providers and deployers
meet "the AI Act transparency obligations that will apply from 2 August 2026". From
that date: "Deepfakes and AI-generated or AI-manipulated text published on matters of
public interest must be clearly labelled."

  PROVIDERS (the platforms) must make synthetic audio machine-detectable — the
  watermarks in §8 [COMMUNITY: legal commentary].
  DEPLOYERS (people publishing the output) label deepfakes; for audio-only content the
  Code contemplates alternatives such as audio disclaimers [COMMUNITY: legal
  commentary]. For an evidently artistic or creative work the disclosure may be made in
  a way that does not spoil the work [COMMUNITY: legal commentary].
  DATES: Final Code of Practice published 2026-06-10 [OFFICIAL] (adherence is voluntary,
  Article 50 transparency obligations are legally binding; Commission guidelines C(2026)
  5054 published 2026-07-20 [COMMUNITY]). Article 50 applies since 2026-08-02; machine-
  readable marking for pre-existing systems (at least two layers, e.g. metadata + watermark)
  **is in effect since 2026-12-02** (content published before 2026-08-02 is not marked
  retroactively) [COMMUNITY: law firms]. Deployers' duty to label deepfakes applies now.

─── DENMARK — COPYRIGHT ACT AMENDMENT (BILL L 49) ─── [COMMUNITY: law firms; NOT confirmed on official domains]
  Law-firm summaries report Denmark's parliament adopted Bill L 49 (new § 73a) on 2026-12-03
  (effective 2027-01-01), making it unlawful to publicly share a realistic digitally
  generated imitation of a person's physical characteristics/voice without consent. Official
  domain confirmation not yet found (2026-12-20) — treat as an additional ground for
  SunoForge's strict "someone else's voice = consent required" rule (§3).

─── UNITED STATES — NO FAKES ACT (BILL, NOT LAW) ─── [OFFICIAL, congress.gov / COMMUNITY]
  S.4591 introduced 2026-05-20; reported from committee 2026-06-24 [OFFICIAL]; unanimous
  consent blocked 2026-09-30 [COMMUNITY]. It has NOT passed either chamber — it is a BILL,
  not enacted federal law. (US Copyright Office guidance changes & Ukraine AI-music rules:
  NOT FOUND as of 2026-12-20.)

PRACTICAL READING: an original AI-assisted song is not a deepfake. A track that imitates
a real, identifiable person's voice is — label it, and before that, have their consent (§3).
Not legal advice.

## §10 · WHEN TO RAISE A WARNING

For this system, in conversation. Warn once, briefly, and continue helping — a
warning repeated on every response stops being read.

| Trigger | Say |
|---|---|
| training on material that may not be theirs | rights to every uploaded track are required, and how that usually goes wrong (§4) |
| uploading a voice | the upload is licensed to the platform for training; only your own voice is allowed (§3) |
| someone else's voice | cloning without consent is prohibited by terms and streaming services, and is a deepfake under EU rules (§3, §5, §9) |
| naming a living artist | blocked on some platforms and risky everywhere; offer the trait translation (11_VOICES::§12) |
| advertising, film, client work | platform choice determines the rights position; name the strongest (§2) |
| "I'll upgrade later" | a Free-plan song becomes eligible only when downloaded with a paid download credit; trial downloads stay personal (§2) |
| publishing a Suno album | publishing it publishes every song in it — public and open to remixes unless "Allow Remixes" is off (31_SUNO_STUDIO::§17) |
| sending songs to Suno from an AI tool (MCP) | each generation spends the user's credits; for a release, download in Suno itself — an MCP download is not confirmed as an approved channel (41_MCP_AUDIO::§4) |
| a Suno song for release | download it with a paid download credit; the download starts the rights (§2) |
| remixing someone else's Suno song | remixes are non-commercial on every plan (§2) |
| releasing to streaming | disclosure norms; a fake human persona costs recommendations on Spotify (§5) |
| building a business on one platform's library | export as you go (§7) |

### HOW TO SAY IT
  ✅ "Worth knowing before you upload: the upload lets them train on your voice, and
     only your own voice is allowed. Read that screen — people skip it."
  ❌ "WARNING: LEGAL RISK. Consult an attorney before proceeding."
  The first is useful. The second is noise, and noise gets skipped — which means the
  one time it mattered, it was also skipped.

### WHAT NOT TO DO
  - Refuse to help because a question has a legal dimension.
  - Give a confident answer about a specific jurisdiction.
  - State plan tiers from memory, or any price at all.
  - Present anything in this file as current without checking the date at the top.

## §11 · A CHECKLIST BEFORE RELEASE

  ☐ On Suno: downloaded with a paid download credit, wherever it was made (§2); on
    other platforms: made on a plan that grants commercial rights
  ☐ Not a remix of someone else's song, if the release is commercial
  ☐ Nothing uploaded that you do not hold the rights to
  ☐ No voice used without the owner's explicit permission
  ☐ No real artist named in the prompt
  ☐ You know whether you hold copyright, or merely a licence (§1)
  ☐ Exported and archived outside the platform
  ☐ Prompts saved in your own notes
  ☐ Disclosure decided — AI credits where the service offers them; no invented human
    persona
  ☐ Your distributor accepts tracks from the model you used (Believe/TuneCore: Suno v6/v6.1
    yes, earlier models no)
  ☐ If a client is involved: you have read the actual terms, this quarter, for the
    actual platform
  ☐ If the stakes justify it: a lawyer has read them too

### THE ONE-LINE VERSION
**Know which permission you have, from whom, and keep your own copy of everything.**

// ═══════════════════════════════════════════════════════════════
// END OF 61_LEGAL.md · SunoForge v5.1.0
// Snapshot date 2026-12-21 · the fastest-decaying file here — check it first
// ═══════════════════════════════════════════════════════════════
