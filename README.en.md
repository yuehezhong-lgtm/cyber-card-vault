# Cyber Card Vault

**[Play now](https://yuehezhong-lgtm.github.io/cyber-card-vault/)** · English · [简体中文](README.md)

A desktop and pocket-sized cabinet for the apps you use. Choose from **106 collectible membership cards**, light them up and arrange six favorites on your shelves. Tilt a card to reveal its hidden engraving or flip it to read its monthly statement. The collection and its art are stored locally.

![Six cards on the desktop cabinet](docs/showcase-en.png)

## Choose a platform

[Download v1.9.0 for Windows, Android or the web](https://github.com/yuehezhong-lgtm/cyber-card-vault/releases/tag/v1.9.0)

| Device | Getting started |
| --- | --- |
| Windows 10/11 x64 | Open the portable EXE. It bundles the cabinet and uses the Microsoft Edge WebView2 Runtime. |
| Android 9 or later | Install the signed APK and open Cyber Card Vault. A recent Android System WebView is recommended. The first launch works offline. |
| iPhone or iPad | Choose **Play now** to open the cabinet. To keep it on your Home Screen, open the link in Safari and choose Share → Add to Home Screen. Open it once online for offline use. |

To move your cards, select **Transfer collection → Export → Copy collection code** in the cabinet footer. On the new device, paste the code under **Import**, preview the collection and confirm replacement. Tiers, attributes, slots, currency and actual fees travel together. Each device keeps its own language and volume settings.

The portrait cabinet has two columns. Drag to move the light, tap to flip, or enable the gyroscope in the viewer. Landscape places controls next to the card.

[Platform builds and iOS deployment](docs/platforms.md)

## Run locally

The **Cyber-Card-Vault.zip** release asset includes a self-contained **dist/index.html**. In a Git checkout, use the development commands below or run `npm run build` to generate it. Open it directly, or double-click **打开收藏柜.cmd** on Windows. The cards, textures, sounds and fonts used by the interface are available offline.

For development, install Node.js 22.12 or later and run these commands in the project directory.

```sh
npm install
npm run dev
```

`npm run build` type-checks the TypeScript source and builds the offline edition. Use `npm run preview` to serve it locally over HTTP. The contents of `dist/` also work on a static host or a project subpath.

## Your first card

1. Open **Your unlocked cards** from the cabinet, then **Card catalog**. Apps share categories by purpose. Search by English or Chinese name, alias or plan. For example, Canva and Figma share Creative tools, while WPS and Microsoft 365 share Work & study.
2. Open a card and choose **Confirm unlock**. A new card starts in its free or unsubscribed edition. Pick a membership and choose **Confirm plan change** to update its finish and monthly fee. Selecting a plan lets you preview the change before committing.
3. In **Your unlocked cards**, choose a slot. Select a displayed card to lift it off the shelf and open the viewer directly. **Back to cabinet** returns to its shelf. Select a card in **Your unlocked cards** to zoom from the frameless print into its membership details. Move the pointer towards the upper-right corner for raking light, or focus the card and hold **L**. Click to turn it over. Removing a card from a slot keeps its membership active. **Stop using** removes it from the unlocked collection and the monthly total.

The language menu and sound controls are available in the cabinet and the viewer. Switch between English and Chinese without losing your place, selections or custom details. A first visit follows your browser language. Returning collections start in Chinese until you set a preference.

## What you hear

After your first click or keystroke, moving an interactive card produces a changing surface sound. Brushed metal, holographic foil, prismatic foil, crystal and e-ink paper each have a different timbre. Faster movement increases the sound, and a stationary card falls quiet. Flipping has a short swish. Unlocking, upgrading and downgrading have different cues timed to the reveal. Use the speaker to mute and its slider to set the level. Skipping the reveal also stops its sound. All audio is synthesized locally using Web Audio. [Watch the shelf flight, card flip and plan changes with sound](docs/card-sound-preview.mp4)

## Membership statements

The dashboard totals confirmed subscriptions for every unlocked app, including cards off display. The back shows the native monthly fee and its equivalent. The cabinet uses fixed reference rates of **USD 1 = CNY 6.60 = JPY 150**. Annual fees retain full precision until display. For example, Costco Executive is USD 130 per year, and pixiv Premium keeps its JPY reference on the back.

The details page lets you enter your own price on supported plans. Plans with a variable or unpublished amount show **Not set** and a pending count until you enter a fee. Optional plans such as Microsoft’s legacy Copilot Pro and Twitch Turbo can be combined with a primary subscription. Your bill remains under your control. [23 new memberships and official pricing sources](docs/memberships-1.7.md)

## Add a card in three steps

1. **Draw the front.** Create an art component in `src/cards/` that accepts `CardArtProps`. Use the supplied `card`, `tier` and `price`. The shared `ArchivePrint` component can hold your SVG engraving. See `src/cards/ChatGPTCardArt.tsx` or one of the components in `src/cards/additions/`.
2. **Define its membership plans.** Give the definition a unique ID, serial number, category, theme, default tier and art component. Add each plan’s ID, name, monthly fee and material. The material engine supports `silver`, `holo`, `prismatic` and `crystal`. Options cover native CNY/JPY, overlays, gold plating, e-ink paper, hidden inscriptions, attributes and independently billed add-ons. Add English translations for new Chinese labels to a dictionary imported by `src/i18n/messages.ts`. Keep user-entered names as entered.
3. **Register it.** Append the definition to `cards` in `src/data/cards.ts` or one of its registered series. Search for the card in the catalog, unlock it, confirm a plan and check the back. Rebuild the offline release with `npm run build`. The shared engine supplies tilt, lighting, flip, finishes and sound.

## Project layout

| Location | Responsibility |
| --- | --- |
| `src/types/card.ts` and `src/data/` | Card contract, native currencies, searchable registry, memberships and collectibles |
| `src/cards/` | Individually drawn artwork and optical details |
| `src/components/HoloCardEngine.tsx` | Spring-damped tilt, global lighting, layered materials and card backs |
| `src/components/EditionReveal.tsx` | Unlock and tier-change animation |
| `src/audio/cardSound.ts` | Gesture sounds and synchronized reveal cues |
| `src/i18n/` | Language preference, interface messages and card translations |
| `src/hooks/useVault.ts` | Local collection, shelf slots, price overrides and billing totals |

The app uses React, TypeScript, Vite and Tailwind CSS. Memberships, slots and attributes are saved in the current browser under `cyber-card-vault:v2`. Language and sound have separate preferences. Opening via a different browser, local file path or web origin can produce a separate collection. Use the same entry point to return to a saved cabinet.

## License

The project is [MIT licensed](LICENSE). Third-party notices are in [THIRD-PARTY-LICENSES.txt](public/THIRD-PARTY-LICENSES.txt). App names and trademarks belong to their respective owners.
