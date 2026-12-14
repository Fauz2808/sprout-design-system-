# Class chat · Links

**Use [LINKS-11 · Concept B · 17 screens](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-60025)** for class chats on iOS and Android. Keep the two-column grid in both browse and edit modes. Preserve the header, tabs, wallpaper, saved links and admin permissions.

## Opening a link

In browse mode, tap anywhere on a tile to open the saved URL, including its path and query. Show the title and hostname. Keep subdomains like docs.google.com. Announce the full title and host to screen readers.

Use the site icon if available. Show the green Phosphor Link while loading or if the icon fails. Refresh both host and icon when the URL changes.

## Admin controls

**[Add a link](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-60120)** opens the title and URL fields. Validate both. Add saves the new tile after the last link. Keep Add a link last and fixed in the order.

**[Hold and drag](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-60442)** a tile in either mode. Shift the other tiles as it moves. Release to save the new class order. A cancelled drag restores the prior order. A hold never opens the URL or editor.

**[Edit](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-60735)** replaces arrows with red minus buttons. Tap the tile body to [edit its title or URL](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-60850). Save updates it in place. Tap the minus to open [Delete this link?](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-61460) Delete removes it for everyone and closes the gap. Cancel discards the pending action. Done returns to browsing.

**[Members](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17193-61686)** can only open links. Show the same saved order without admin controls. Only admins see Add a link. Hide Edit until a link exists.

## Empty state (zero links)

Figma: [16 Empty, admin](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17236-60261) and [17 Empty, member](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17236-60382), the fourth row of LINKS-11.

Build this, not the old "Link for everything" screen with the round glow art. That one came from an old Prod frame and is retired.

**Admins** see the grid straight away. Add a link takes the first slot. Next to it are three dashed suggestion tiles: School website, Teacher wish list, Class donations. Each one has the same size, radius, 14 padding and 40 × 40 link icon square as a link tile, on background/brand/subtle. The border is a 1.5 dashed line in border/default. Under the title is "+ Add" (Paragraph/3, brand green). Tapping a suggestion opens Add Link with that title already filled in and the cursor in the URL field. Cancel changes nothing. Suggestions can't be dragged and never open a URL.

The note reads "Suggestions only fill in the title. Only admins can add or change links." Leave out the drag hint until a link exists.

After the first link is saved, the suggestions go away and the grid is that link, then Add a link. If the last link is deleted, the suggestions come back and Edit is hidden again.

**Members** see the Links tab's own clay icon at 64, "No links yet" (Heading/4, 20) and "Your room parent will pin links here, like the school website or a wish list." (Paragraph/2, subtle), centred. Below that is the note "Only admins can add or change links." They have no Add a link and no suggestions.

**Try it.** In [the Figma example](https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout?node-id=17193-60028&page-id=142%3A8499), start with Add a link and tap the title field to fill in the sample. Open class-links.html in a browser to try your own URLs. The demo saves changes in that browser only.

## Layout at 393 × 852

Use two equal columns with 16 units of outer padding and 12 between tiles. Fill each row left to right. Tiles measure 174 × 136 with 14 units of padding, radius 16, secondary/50 and Shadow M. Allow vertical scrolling.

Use Heading/4 for Pinned links. Bottom-align title (Subhead/2, two lines) and host (Paragraph/3, one line) with 2 units between them. Truncate with an ellipsis. Center the 22 × 22 icon in a 40 × 40 square with radius 10. Use ArrowUpRight at 18. Match tile size for Add a link, with a 1.5 dashed brand border and PlusCircle at 28.

## Acceptance checks

- Add School website as the fifth link. Drag it to first. Reopen Links and verify both roles see it first.
- Edit the title and domain. Test Save, Cancel, a deep URL, a failed icon and both deletion choices.
- Check 0, 1, 2, 5 and 7 links, long titles and narrow screens. Members must never reach a write action.
- With 0 links, an admin taps Teacher wish list, pastes a URL and saves. The suggestions disappear and the member sees the tile. Delete it and the suggestions come back.
