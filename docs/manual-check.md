# Manual check in CadencR

Run this on macOS, in CadencR, against Khairan 2.0 or later. Use made-up meetings only (for example "Point d'équipe Atlas", "Atelier tarifs", "Rétro sprint 42"), never real ones.

Install the tab first (see the README, "Install locally"), then open it in a conversation.

1. The list, the search and opening a meeting work:
   - the recent meetings are listed;
   - searching for a word of a title narrows the list, and clearing the search brings the list back;
   - opening a meeting shows its participants, decisions, actions, summary and transcript, and Back returns to the list with the search text kept.
2. Start with a title and a project. Then check in Khairan's window that the meeting has that title and that project.
3. A second Start while listening does nothing: the button is disabled and no second meeting appears.
4. Stop works: the bar goes back to "Pas d'écoute" and the meeting ends in Khairan.
5. With Khairan quit, the bar says to open Khairan and Start is disabled.
6. With `khairan` removed from the PATH, even if a former `steno` stays there (then CadencR restarted), the "Khairan est introuvable" notice appears, with the install link and the « Rendre disponible » hint; after fixing the PATH and restarting, Retry shows the tab.
7. Open a meeting, copy the hand-off request, and paste it in the conversation: the agent reads the meeting through Khairan's MCP server.
