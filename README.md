# Spelunkr for webOS (unofficial)

An experimental, installable LG webOS TV **hosted web app**. It opens [spelunkr.tv](https://spelunkr.tv/?tv) in its TV mode from the TV's app launcher, without opening the separate browser app or showing an address bar. It uses the site's web player and the webOS web runtime; it is not a native video player, and does not bundle or host any programming. Internet access is required.

**Status: prototype, not verified on a TV.** The package builds, but playback and remote controls have not been tested on webOS. Spelunkr's own app page currently lists LG webOS as unsupported. This launcher does not fix any website, codec, seeking, or remote-control incompatibilities; a site that fails in the TV browser may also fail here. A change to the website may break it without an app update. No account is required by this launcher.

If you want an already TV-tested alternative, [Nikolay1243/spelunkr-webos](https://github.com/Nikolay1243/spelunkr-webos) is a separate, independent webOS client whose author reports testing on webOS 9.2.2. Follow that project's installation and compatibility instructions; it is not this prototype.

## Build

Requires Node.js 20 or newer and npm. The webOS CLI is installed as a development dependency; it does not ship in the app.

```sh
npm ci
npm test
npm run package
```

The resulting package is `dist/tv.spelunkr.unofficial_0.1.0_all.ipk`. The CLI's transitive development dependencies may report security advisories; they are build tools, not part of the installed app.

## Install on a TV with Developer Mode

1. Install LG's **Developer Mode** app on the TV, sign in with an LG developer account, enable Developer Mode and the key server, and note the TV's IP address and SSH passphrase. The TV and computer must be on the same network. Follow [LG's Developer Mode guide](https://webostv.developer.lge.com/develop/getting-started/developer-mode-app) for your model.
2. On the computer, add the TV using `ares-setup-device` (the locally installed CLI is available with `npx`). Choose the TV's Developer Mode SSH settings and use the displayed passphrase to obtain its key.
3. Install and launch, replacing `MY_TV` with the device name configured above:

   ```sh
   npx ares-install --device MY_TV dist/tv.spelunkr.unofficial_0.1.0_all.ipk
   npx ares-launch --device MY_TV tv.spelunkr.unofficial
   ```

Alternatively, install the IPK with [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) after connecting to the TV. The app should then appear in the TV's app launcher. Developer Mode sessions expire and must be renewed; apps installed through Developer Mode can be removed when it expires. This is not an LG Content Store release.

## Using and troubleshooting

The site handles the guide, playback and remote input after launch. Try the arrow keys and OK, or the Magic Remote pointer. Controls and playback on a particular webOS version are unverified. If it cannot connect, check the TV's network and reopen the app. If the guide loads but video or controls fail, this launcher cannot correct that; try the independent client linked above, or another supported playback device. Spelunkr streams videos from the Internet Archive, and availability and formats are outside this project's control.

## How it works

`app/index.html` is the local entry point required by webOS. `app/launch.js` navigates the app's own web view to the live site's `?tv` URL. This follows LG's [hosted web app model](https://github.com/webOS-TV-app-samples/HostedWebApp); it does not embed an iframe or copy Spelunkr's source. Once redirected, this package cannot intercept or customize the site's remote handling or player. The app is unofficial and is not affiliated with Spelunkr or LG.
