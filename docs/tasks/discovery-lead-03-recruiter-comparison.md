# E-LEAD-03 recruiter comparison prototype

## Intent and acceptance criteria

Help a recruiter compare submitted Lead application evidence against role requirements before deciding whether to invite the applicant.

- Use the employer candidate list and pre-interview application detail as entry points to an employer-only research screen based on the existing record layout.
- Preview three treatments with the same copy. Compare separate tabs with one chosen treatment in sessions of four synthetic applications, two per condition. Allow the moderator to counterbalance the case order and condition.
- Capture invite, hold or decline before requesting confidence and a supporting fragment or missing fact. Keep research decisions separate from product records and export observations locally.
- Preserve the existing assessment controls, candidate permissions and data boundaries. Verify mobile reflow, keyboard control, deep links, comparable content and the full session.

## Screen and visual source

The candidate list is the launch point. The existing employer record already groups submitted content and CV before the assessment; its Lead screening view provides a contextual preview link. The research route adapts its header and uses `RecordSheet`, `BackLink`, Base UI tabs, `Button` and form controls. The kit's C01, C02, C13 and C22 families guide controls, navigation, reading surfaces and typography. Research uses explicit synthetic fixtures and the existing employer role gate. The host token layer supplies paper, ink, white and pink, the local serif and existing radii.

## Session handoff

Open the comparison from the employer candidate list. The user chose the side-by-side layout for E-LEAD-03. Session setup always compares it with separate tabs, regardless of the layout open in the preview. Enter a pseudonymous participant code and assign a different order to each recruiter. The four orders counterbalance case position and assignment with four completed sessions. The experiment displays one case at a time without the preview controls. After each decision, capture confidence from 1 to 5 and ask for the supporting text and requirement or missing information.

Use the JSON download at the end of the session. Progress lives in the current page until export. An interrupted or skipped case is recorded separately, and the timing ends when the recruiter picks a decision. A technical browser run provides no participant observations.

## Verification

- Production build, type check, scoped formatting and lint passed. Vite used its native configuration loader to avoid the Windows sandbox limitation in the bundled loader.
- Four Chromium journeys passed against the built app. They covered preview navigation, identical content across the variants, 320px reflow, employer access, keyboard tabs, confidence and decision export, and existing assessment and long-content behavior.
- Desktop review covered all three variants and the existing candidate record. Mobile review covered the two-column variant stacked at 390px. Axe reported the existing workspace top bar outside a landmark. The prototype content added no Axe violations in those previews.
- The standalone kit passed its six checks. The host kit integrity gate reported a byte mismatch in the reference `.nvmrc`. The repository-wide verification stopped at formatting. Both are recorded without changing the existing checkout files.

## Revised experiment scope

The approved comparison uses the original screening materials as the control. Show the same message and synthetic CV in both conditions for each case. In the treatment, show the detailed submitted answers next to the Lead requirements before the first decision. Preserve case assignment, employer access and the shared application flow. Record a supported observation and any specific missing fact before recording the invitation decision. Export these separately from confidence and flag exports with protocol revision 2. Verify the two conditions, the full session, keyboard behavior and narrow reflow. Update EMP-11 and the approved Discovery plan.

The revised build, types, scoped lint and four Chromium journeys passed. Both desktop conditions were inspected and the treatment with the observation form was checked at 320px with the second case order. The repository-wide gate stopped at formatting. Discovery tree revision 65 preserves the approved plan and pending execution.

## Protocol revision 3

Compare invitation or decline with an explicit hold for the same synthetic cases across the two views. The recruiter selects a decision before seeing one optional free-text note for the rationale or missing information. Keep timing and confidence fields out of the session and its export. Identify revision 3 exports in the filename and payload. Preserve the revision 2 pilot as a historical observation. Meeting value is outside this test.

The revised build, types, scoped lint and four Chromium journeys passed. The session journey confirmed export of an invite with an empty note, a hold with a note, a skipped case and a decline. The repository-wide gate stopped at formatting. Discovery tree revision 67 records the current protocol and the earlier pilot separately.

## Protocol revision 4 and session entry

Keep the prototype link on the employer candidate list and restore the ordinary assessment flow on the candidate record. Show session settings in a dedicated view. Cancel restores the same comparison view and focus. Use the existing CV row to offer inline preview and download of the same synthetic CV in both test conditions. Completing a case after any decision requires a nonblank note. The recruitment decision remains the comparison outcome. Update EMP-11 and the Discovery plan.

The revised build, types, scoped lint and six Chromium journeys passed. Settings and Cancel were checked separately at 320px. The test read the exported TXT and matched it to the inline CV in each condition. Existing PDF and custom-text snapshot journeys passed. The repository-wide gate stopped at formatting. Discovery tree revision 68 records protocol revision 4.
