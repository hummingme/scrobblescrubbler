# v1.2.2
Released on 2026/12/06
- Updated Lastfm Pro detection due to ongoing changes of the Last.fm page source. Additionally, retry attempts have been added in case there are delays in rendering the page.
- Failed jobs that are available for retry are now added to the number of open jobs.
- Added a new `downloadErrorResponses` setting for debugging of faulty last.fm responses. This requires rebuilding the extension with the `downloads` permission added to the manifest file.

# v1.2.1
Released on 2026/11/24
- The Last.fm Pro detection has been updated due to changes in the HTML code of the Last.fm page.

# v1.2.0
Released on 2026/11/09
- Rescanning of the automatic track edits has been added when the URL parameter `rescan=edits` is used.
- Bugfix: Rescan of scrobbles for time periods `month` and `year` is working again.
- When rescanning scrobbles, the scrobbles for the selected period are now deleted from the database beforehand.
- Bugfix: When an external scrobble edit or album edit is captured, don't update the database if only casings were changed, beause the change will also be rejected by Last.fm.
- The MissingIcon is now displayed  for affected scrobbles on library track pages.
- The MissingIcon is now prioritized for scrobbles on library scrobble lists to make faulty database data easier to spot and correct.
- Overall improved handling of corrections after Ctrl-clicking on a MissingIcon, especially for scrobbles without an album.

# v1.1.4
- Released on 2026/10/05
- Always check whether using Dexie's equalsIgnoreCase function is safe, as it throws an exception on some exotic characters.
- Trim leading and trailing spaces from input before saving an edited scrobble.

# v1.1.3
- Released on 2026/09/13
- Bugfix: Update the ScrobbleScrubbler database when Last.fm's trash can icon is used on a library page to delete a track, album, or artist.

# v1.1.2
- Released on 2026/09/07
- Bugfix: Always display the pink question mark icon in library scrobble lists when a scrobble is missing, instead of a disc icon if there are remaining track scrobbles.
- If an additional scrobble is found during the inspection of the relevant timestamp after ctrl-click on a pink question mark icon, reload the displayed page and do not show a dialog.

# v1.1.1
- Released on 2026/08/30
- Bugfix: If Last.fm's native "Edit scrobble" is used without the "Bulk edit" checkbox being enabled, update only the data of the one edited scrobble in the ScrobbleScrubbler database.
- The text in the InfoPopup for albums has been adjusted to clarify that the number of total scrobbles refers there to the album artist.

# v1.1.0
- Released on 2026/08/18
- Added an 'ignore' button to the Info Popup to not display a green disc icon for albums if there are other albums with the same title.
- Additional capitalization check and, if necessary, correction when the InfoPopup is called.

# v1.0.2
- Released on 2026/08/07
- Improved reliability of Pro detection on Chromium-based browsers.
- The scroll position gets restored after page reloads.
- Removed the Windows key modifier for opening links in a new tab due to limited support.
- Linked the album and track totals on artist library pages to their respective album and track pages.
- Added a fix for inconsistent album title capitalization caused by Last.fm updates, which resulted in incorrect green disk icon status.
- Restricted scrobble correction records by album title when resolving database discrepancies after Ctrl-clicking a ?-icon for conflicting album artist names.
- Added a documentation link to the extension popup.

# v1.0.1
- Released on 2026/02/20
- Intercept album-edit requests and update the affected scrobble data in the database.

# v1.0.0.
- Released on 2026/02/14
