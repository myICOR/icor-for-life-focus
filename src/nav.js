/* THE APP NAVIGATION'S HOME AND INBOX (2.5.1, ICOR-67; the Inbox its own page since 2.8.0): ICOR Interface draws an
 * App navigation in the left sidebar. Its first row, Home, is Focus on Today (Focus has no row of its own: Home is
 * Focus). Its Inbox row opens Focus's Inbox view, a page of its own (view type `icor-focus-inbox`): up to 2.7.0 it
 * opened Today, where the Inbox card is, and to the person that was Home, not the Inbox.
 *
 * Given through the ICOR kit's nav contract (kit 1.6.0): `api.navItem(place)`. Two fields beside the contract's:
 *   meta / metaLabel  the Inbox row's count: the Inbox number (2.14.2, plugin.inboxCounts().total, the same number
 *                     Today's Inbox row and the Inbox view show: the files waiting in the Inbox folder and its
 *                     subfolders, the daily notes' lines not carried on, the sources not read, minus what was set
 *                     aside with "Nothing to do"); Interface 1.8.3 shows it instead of counting the folder itself
 *   viewType          the view type that means "this place is in front", so Interface highlights the right row
 * Pure apart from the functions it is handed. */

'use strict';

const HOME_VIEW = 'icor-focus-view';
const INBOX_VIEW = 'icor-focus-inbox';

/* The nav item for a place ('home', 'inbox'); null for any other place.
 *   do.open(view)          opens Focus on a view (Home)
 *   do.openInbox(newTab)   opens the Inbox view
 *   do.inboxCount()        the Inbox row's count
 * A plain function for `do` is taken as `open` (2.5.1's signature). */
function navItem(place, does) {
  const d = typeof does === 'function' ? { open: does } : (does || {});
  if (place === 'home' || place === undefined || place === null) return { metaLabel: 'Focus on Today', viewType: HOME_VIEW, open: () => d.open('today') };
  if (place === 'inbox') {
    let n = 0;
    let raw = null;
    try { raw = d.inboxCount ? d.inboxCount() : 0; n = Number(raw) || 0; } catch (e) { n = 0; }
    const meta = n > 0 ? String(n) : '';
    /* null: not worked out yet (2.14.2): say nothing rather than "Nothing waiting" */
    const label = n > 0 ? `${n} in the inbox` : (raw === null ? '' : 'Nothing waiting in the inbox');
    return {
      meta, metaLabel: label, viewType: INBOX_VIEW,
      open: (newTab) => (d.openInbox ? d.openInbox(!!newTab) : d.open('today')),
    };
  }
  return null;
}

module.exports = { navItem, HOME_VIEW, INBOX_VIEW };
