# Store listings

Copies of the App Store and Google Play listings, so listing changes are reviewed with the code that needs them.

## App Store

- `../store.config.json` is the [EAS Metadata](https://docs.expo.dev/eas/metadata/) config: name, subtitle, description, keywords, release notes, promotional text, URLs, categories and age rating.
- `apple/screenshot/en-US/` has one folder per display size: `APP_IPHONE_61`, `APP_IPHONE_65` and `APP_IPHONE_DUO`.
- Run `npx eas-cli metadata:pull` from `apps/cadence` to refresh both from App Store Connect, and `npx eas-cli metadata:push` to upload local changes. Push after the new build is uploaded, because release notes belong to a version.
- `metadata:pull` also writes the App Review contact (`apple.review`), which has a personal phone number. Delete that block before you commit: this repo is public.

## Google Play

- `google/listing.md` has the name, short description, full description and What's new text.
- `google/screenshot/en-US/phone/` and `google/icon/` have the images.
- EAS cannot read or write the Play listing. Edit it in Play Console, then update these files.

## When to update

When a change adds, removes or renames something a user sees, check the descriptions, the release notes and the screenshots on both stores. The two descriptions differ on purpose where the platforms do: iCloud and iPhone on the App Store, Google Drive and Android on Play.
