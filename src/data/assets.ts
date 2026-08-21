/**
 * ASSET MAP — Phase 1 (dummy assets)
 * -------------------------------------------------------------------------
 * Every image in the site is referenced through a data file, never hardcoded
 * inside a component. To swap dummy content for real content later:
 *
 *   1. Drop the real files into the matching folder under `public/`:
 *        public/profile/            profile photo
 *        public/academics/          school / campus gallery
 *        public/certificates/       coding certificates
 *        public/projects/project-01 cover.jpg, screenshots, architecture
 *        public/achievements/achievement-01/  event photos + certificate
 *        public/resume/resume.pdf   real resume
 *   2. Replace the URL strings below (or in the data file) with the local
 *      path, e.g. "/projects/project-01/cover.jpg".
 *
 * No component changes are ever required.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DUMMY = {
  portrait: u("1568602471122-7832951cc4c5", 900),
  campus: [
    u("1523050854058-8df90110c9f1"),
    u("1541339907198-e08756dedf3f"),
    u("1562774053-701939374585"),
    u("1503676260728-1c00da094a0b"),
    u("1509062522246-3755977927d7"),
    u("1517486808906-6ca8b3f04846"),
  ],
  certificate: [
    u("1606326608606-aa0b62935f2b"),
    u("1554224155-6726b3ff858f"),
    u("1583321500900-82807e458f3c"),
    u("1586281380349-632531db7ed4"),
    u("1589330694653-ded6df03f754"),
    u("1568667256549-094345857637"),
  ],
  project: [
    u("1551288049-bebda4e38f71"),
    u("1460925895917-afdab827c52f"),
    u("1518186285589-2f7649de83e0"),
    u("1620712943543-bcc4688e7485"),
    u("1517245386807-bb43f82c33c4"),
    u("1551434678-e076c223a692"),
    u("1555949963-aa79dcee981c"),
    u("1504384308090-c894fdcc538d"),
    u("1526374965328-7f61d4dc18c5"),
    u("1487058792275-0ad4aaf24ca7"),
    u("1550439062-609e1531270e"),
    u("1531482615713-2afd69097998"),
  ],
  screens: [
    u("1551288049-bebda4e38f71"),
    u("1543286386-713bdd548da4"),
    u("1531403009284-440f080d1e12"),
    u("1522071820081-009f0129c71c"),
    u("1517430816045-df4b7de11d1d"),
    u("1512941937669-90a1b58e7e9c"),
  ],
  architecture: u("1451187580459-43490279c0fa"),
  event: [
    u("1540575467063-178a50c2df87"),
    u("1511578314322-379afb476865"),
    u("1475721027785-f74eccf877e2"),
    u("1505373877841-8d25f7d46678"),
    u("1519389950473-47ba0277781c"),
    u("1552664730-d307ca884978"),
    u("1560439514-4e9645039924"),
    u("1523580494863-6f3031224c94"),
    u("1517048676732-d65bc937f952"),
    u("1524178232363-1fb2b075b655"),
  ],
} as const;

/** Real file goes to public/resume/resume.pdf */
export const RESUME_URL = "/resume/resume.pdf";
