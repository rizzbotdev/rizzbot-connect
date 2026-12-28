# RizzBot Connect

One userscript that brings girls into [RizzBot](https://rizzbotproject.vercel.app) from the sites you use in your browser, **Instagram** and **Tinder**, keeps her chat in RizzBot up to date by itself, and puts her drafts inside the chat on both. On **Google Messages for web** it does the same inside a texts chat that you link to a girl.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, open Extensions, Tampermonkey, Details and turn on **Allow user scripts**.
2. Install the script: **[rizzbot-connect.user.js](https://github.com/rizzbotdev/rizzbot-connect/releases/latest/download/rizzbot-connect.user.js)**. Tampermonkey shows its install page; press Install.
3. Open Instagram and press **Connect RizzBot**, or open a chat on Tinder and press **Connect** in the row above the message field (or use Tampermonkey's menu, Connect to RizzBot). On Google Messages, open a chat and press **Connect** in it. Sign in to RizzBot if asked, press **Connect this browser**, and close the tab.

It updates itself: Tampermonkey checks this repo's latest release and installs a newer version on its own.

## Inside her chat, on Tinder and Instagram

When she is in RizzBot, two things sit inside her chat:

- Her **drafts** show in a card right after the newest message. Each has **Send**, the message and its grade. Point at the grade, or tap it on a phone, to see why.
- The **RizzBot box** sits above the app's own message field. It is red and tagged **to RizzBot**, so you cannot take it for the field under it. It has **Suggest**, **Open in RizzBot**, and a field for a message to RizzBot ("shorter", "ask about her trip"). When you ask RizzBot something, your message and its answer show in the card right above the box, also when the answer changes no drafts.

**Send** on a draft sends it for you: each bubble is typed into the app's own field and the app's own Send is pressed, one after the other, each only once the app has confirmed the one before. Then RizzBot records the line and syncs the chat. If the app never confirms a message, the box says it may have gone out: check the chat. Every draft has its Send, whichever app RizzBot has her chat on.

**When drafts are written.** Press **Suggest**, or send RizzBot a message, and it drafts at once. By itself, RizzBot drafts only once her newest message is a minute old: she may still be typing, so each new message of hers starts the minute again. A new message of hers also stops a draft that is being written for the chat before it. While a draft is being written the card says so, with **Stop** at the end of that line.

**What you type to RizzBot never goes to her.**

- Keys you type in RizzBot's box stay there. Enter in the box sends your words to RizzBot, never to her.
- While RizzBot's box has text in it, Enter goes to RizzBot first, even if your cursor is in the app's own field: nothing is sent to her, and a line over the box says so. With the box empty, the app's field works as always.
- After a draft is sent, the cursor is not left in the app's field.

## Instagram

- **Her profile:** press **Add @her.name to RizzBot**, check her name, press Add. It sends her profile, posts and highlights. If you have a chat with her, it offers to open and sync it.
- **Already added:** the badge reads **"Annie is in RizzBot"**. Press it to open her in RizzBot or update her.
- **Her chat** syncs by itself once it was synced the first time: whenever a message arrives or goes out, RizzBot gets it, with no press, no card and no reload. The badge next to the call button says where it stands (**Synced**, **Syncing**, **Review waiting**) and asks for a press only when it needs one.
- **Voice notes come with their words.** RizzBot Connect presses **View transcription** for you in her chats, for her voice notes and yours, and RizzBot gets what was said. **Resync all** gets the words of the older ones too: about 3 seconds each, so keep the tab open.
- **RizzBot looks at what you two send each other:** each new photo, GIF, sticker, post and reel (a reel by its cover and caption, never a photo that can be viewed only once), so her drafts know what it is. **Resync all** gets the older ones too.
- **Her story:** press **Reply to her story** at the top right. You see the picture RizzBot would use, and nothing goes to RizzBot before you press **Write drafts**. Copy the draft you like into Instagram's reply box.
- **A chat of hers that was never synced** has a row in the card's place: **Sync chat**.
- A chat with someone who is not in RizzBot is left alone: nothing shows in it and nothing about it is sent.

What it does on Instagram: it reads what Instagram's own page loads (her profile, and the messages of your chats, including the ones that arrive while the page is open), scrolls her grid so more posts load, and makes one kind of read request itself (her highlights). It never opens a chat by itself, never views her current story, never sends a "seen", never follows or likes. It presses three things of Instagram's: its Send button, only when you press Send on a draft; **View transcription** under a voice note in the chat of a girl in RizzBot that you are looking at; and pause and play on her story, only after you press **Reply to her story**. The first time, Instagram opens a small window that explains it: answer it once yourself.

## Tinder

- **Every chat and match** gets a ring round her photo that follows her in RizzBot:
  - **Quiet** when there is nothing to do: a thin line when RizzBot has every message; grey dashes with a plus when she is not in RizzBot (press the plus to import her); a line with its last part in dashes when Tinder has messages RizzBot does not (open her chat to sync it); the same thin line with a small grey clock, pause or heart when RizzBot's call is that the best move is no message (**Don't text yet**, **Don't reply**, **Just heart her message**). Her chat says why.
  - **Turning** while RizzBot works on her: a draft being written, an import, a line going out.
  - **A colour and a small badge** only when something is yours: how many drafts wait for you, an eye when her chat waits for your review (press it), a red mark when something stopped.
  - **A small dot** means her message is waiting for you: press it and RizzBot drafts a reply without you opening her chat.
  - **A chat you moved to another app** in RizzBot (Instagram, WhatsApp, a number) asks nothing of you here: the thin line, with no dot and no drafts count, whatever her last Tinder message was. Inside her chat nothing changes.
- **Opening a chat** syncs it by itself when RizzBot can prove which messages are new. A new message of hers gets its drafts once it is a minute old, as above.
- **Import:** open her chat and press **Import** in the row above Tinder's message field. Import always brings her whole profile. If Tinder has not loaded it yet (in a narrow window Tinder shows her chat with no profile beside it), the press opens her profile for a moment, reads it and steps back to her chat. If her profile cannot be read, nothing is imported and a card says so.
- **Re-import her profile**, behind the three small dots in RizzBot's box, brings a girl who is already in RizzBot in again with her whole profile.

What it does on Tinder: it reads what Tinder's own page already loaded. It never sends Tinder a request of its own and never touches your Tinder login. It presses two things of Tinder's, each only when you pressed a button of RizzBot's: its Send button when you press Send on a draft, and its own link to her profile when you press Import or Re-import her profile.

## Google Messages

On [messages.google.com/web](https://messages.google.com/web), in a texts chat (SMS or RCS) that you link to a girl in RizzBot, you get the same drafts card and RizzBot box as in her Instagram chat.

- **Who is she?** A chat with a person that RizzBot does not know shows one row: **Who is Mia in RizzBot?** with **Link her**. The press opens a card with your girls (the likely ones first, then everyone, with a search) and two more choices: **Add her without a profile** adds her to RizzBot from this chat, and **Not a girl** hides the row for that chat in this browser. To take a **Not a girl** back, open that chat and use Tampermonkey's menu: **Ask again who Mia is**. A group, a short code (a sender of 3 to 6 digits) or a chat with no message field never asks.
- **A linked chat** has her drafts in a card after the newest message, each with **Send**, and the red **RizzBot box** above the page's own field. Behind the box's three small dots is **Not Mia?**, to link the chat to another girl.
- **Send** on a draft sends it for you, one bubble after the other. Each bubble waits until your phone has confirmed the one before, so there is about a second between two bubbles. If the card says to reload the page, reload it once and press Send again: nothing was sent.
- **Her chat syncs by itself** from the messages on the page: whenever a message shows (hers, yours, one from your phone), RizzBot gets it. Google Messages keeps only the newest messages on the page. To bring older ones into RizzBot, scroll up in the chat. Text only: a picture or sticker with no words is left out.
- **One thing to check.** Rarely RizzBot is not sure about a sync (it would move a gap you set, or bring back a message you deleted). Then a window opens over the chat with **Review in RizzBot** and **Later**, and one row with **Review** stands in place of her drafts until you have looked at it. When you come back to the tab, the chat syncs again by itself.

What it does on Google Messages: it reads the chat as the page draws it. It never sends Google a request of its own and never scrolls the chat by itself. It types into one field, the message field, and presses one thing of the page's, its Send button, and only when you press Send on a draft. The page takes a press on its Send only from a real mouse, so Connect makes its own press count as one; it changes nothing else of the page. Nothing of a chat that is not linked goes to RizzBot but its conversation id, its title and her number, to ask who she is.

## Where your data goes

Only to RizzBot, with the token it got when you connected this browser. Disconnect any time from RizzBot's Me page.
