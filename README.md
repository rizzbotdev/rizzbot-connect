# RizzBot Connect

One userscript that brings girls into [RizzBot](https://rizzbotproject.vercel.app) from the sites you use in your browser, **Instagram** and **Tinder**, and puts her drafts inside the Tinder chat.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, open Extensions, Tampermonkey, Details and turn on **Allow user scripts**.
2. Install the script: **[rizzbot-connect.user.js](https://github.com/rizzbotdev/rizzbot-connect/releases/latest/download/rizzbot-connect.user.js)**. Tampermonkey shows its install page; press Install.
3. Open Instagram and press **Connect RizzBot**, or open a chat on Tinder and press **Connect** in the row above the message field (or use Tampermonkey's menu, Connect to RizzBot). Sign in to RizzBot if asked, press **Connect this browser**, and close the tab.

It updates itself: Tampermonkey checks this repo's latest release and installs a newer version on its own.

## Instagram

- **Her profile:** press **Add @her.name to RizzBot**, check her name, press Add. It sends her profile, posts and highlights, then finds your chat with her in your inbox and sends it too.
- **Already added:** the badge reads **"Annie is in RizzBot"**. Press it to open her in RizzBot or update her.
- **A chat page:** the badge next to the call button syncs that chat.

What it does on Instagram: it reads what Instagram's page loads when you open her profile, scrolls her grid so more posts load, and makes three kinds of read request itself (her highlights, your chat with her, your inbox list to find that chat). It never opens your chat in Instagram's page, never views her current story, never sends a "seen", never follows, likes, comments or messages.

## Tinder

- **Every chat and match** gets a ring round her photo that follows her in RizzBot:
  - **Quiet** when there is nothing to do: a thin line when RizzBot has every message; grey dashes with a plus when she is not in RizzBot (press the plus to import her); a line with its last part in dashes when Tinder has messages RizzBot does not (open her chat to sync it).
  - **Turning** while RizzBot works on her: a draft being written, an import, a line going out.
  - **A colour and a small badge** only when something is yours: how many drafts wait for you, RizzBot's call when the best move is no message, an eye when her chat waits for your review (press it), a red mark when something stopped.
  - **A small dot** means her message is waiting for you: press it and RizzBot drafts a reply without you opening her chat.
  - **A chat you moved to another app** in RizzBot (Instagram, WhatsApp, a number) asks nothing of you here: the thin line, with no dot and no drafts count, whatever her last Tinder message was. Setting her chat's app back to Tinder on her page brings the rest back.
- **Opening a chat** syncs it by itself when RizzBot can prove which messages are new. Nothing is drafted and nothing is spent.
- **Inside her chat**, when she is in RizzBot:
  - Her **drafts** show in a card right after the newest message. Each has **Send**, an info button (hover it to see why that line) and its grade. Some drafts have a follow-up tucked under them: press it to see her likely reply and your next message.
  - The **RizzBot box** sits above Tinder's own message field: **Suggest**, the answer level, **Open in RizzBot**, and a field for a message to RizzBot ("shorter", "ask about her trip"). What you type there goes to RizzBot, never to her. Your own messages go in Tinder's field as always.
  - **Send** on a draft sends it for you: each bubble is typed into Tinder's own field and Tinder's own Send is pressed, one after the other, each only once Tinder has confirmed the one before. Then RizzBot records the line and syncs the chat. If Tinder never confirms a message, the box says it may have gone out: check the chat.
  - In **a chat you moved to another app** the box and her drafts stay, but there is no Send: the drafts were written for that app. A press on a bubble copies it.
- **Import:** open her chat and press **Import** in the row above Tinder's message field.
- **Dry run:** Tampermonkey's menu has **Tinder Send: dry run**. On, Send types the line into Tinder's field and clears it again, and sends nothing.

What it does on Tinder: it reads what Tinder's own page already loaded. It never sends Tinder a request of its own and never touches your Tinder login. It presses one thing of Tinder's, its Send button, and only when you press Send on a draft.

## Where your data goes

Only to RizzBot, with the token it got when you connected this browser. Disconnect any time from RizzBot's Me page.
