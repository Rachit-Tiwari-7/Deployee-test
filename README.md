# Deployed with DePloyee

A buildless static site for demonstrating [DePloyee](https://github.com/Rachit-Tiwari-7/Deployee), an Android web server that deploys from GitHub.

## Run the demo from a phone

1. Open DePloyee and tap **New deployment**.
2. Paste `https://github.com/Rachit-Tiwari-7/Deployee-test` and select `main`.
3. Leave **Hosting directory** and **Local port** blank for automatic selection.
4. Enable **Public HTTPS**, tap **Deploy**, then open or share the public URL DePloyee gives you.
5. Tap **Test this connection** to make a fresh request for `probe.json` from the same server.

The page uses local HTML, CSS, JavaScript, and a PNG. It honors the device’s reduced-motion setting and works without a build command, runtime dependencies, or external assets.
