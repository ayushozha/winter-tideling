# Tideling

A fox crosses flooded ruins with a spirit that repeats its steps three turns later.

[Open Tideling](https://winterlabs.srv1165436.hstgr.cloud/tideling/) · [Watch the 54-second film](https://winterlabs.srv1165436.hstgr.cloud/tideling/watch.html) · [Read the project notes](projects/tideling/README.md)

[![Tideling film poster](projects/tideling/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/tideling/watch.html)

Built for [Howl.jam](https://itch.io/jam/howljam). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/tideling/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/tideling/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py tideling
```

To test the hosted app and film playback, run `python test/flows.py tideling --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/tideling/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/dc8cd0cb1a2cd9a7dda6793947e6dfe804b2ee85/projects/tideling/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/dc8cd0cb1a2cd9a7dda6793947e6dfe804b2ee85/motion/tideling) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/tideling.mp4) or read the [captions](projects/tideling/captions.vtt). The film’s SHA-256 digest is `01ee4db15a3192933e3039d6c0310637ae82987c9d330870b9fbe13c1a435fbf`.
