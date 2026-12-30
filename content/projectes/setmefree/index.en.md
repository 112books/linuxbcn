---
llicencia: "MIT"
title: "Set Me Free"
seo_title: "Set Me Free: free up your Mac's RAM from the menu bar | LinuxBCN"
slug: "setmefree"
weight: 5
year: 2026
date: 2026-12-04
client: "LinuxBCN"
sector: "MacOSX Apps"
description: "Free macOS app that shows memory pressure, tells you what is using your RAM, and lets you quit apps or purge memory in one click. Installs with Homebrew."
image: "setmefree-icona.png"
lastmod: "2026-12-12"
draft: false
serveis: ["macos-app", "cas-propi", "productivitat"]
tags: ["Mac app", "FreeSoftware"]
repo: "https://github.com/112books/set-me-free"
---

## The problem

An M1 MacBook with 8 GB of RAM works well until it doesn't. A few browser tabs, mail, music and a couple of developer tools are enough to slow it down: windows lag and the spinning wheel shows up far too often.

Our usual fix was to open Cleaner One and wait for a full system scan, just to free up memory. That is far too long for something that should take one click.

## What Set Me Free is

**Set Me Free** is a small app that lives in the Mac's menu bar. The icon is a chip with wings, shown next to the percentage of memory in use.

![The Set Me Free icon in the menu bar, orange because memory is under pressure](setmefree-barra.png)

Click it and a panel opens with:

- **Memory pressure** (normal, warning or critical). This is the number that really matters. The icon also changes colour: it looks normal when all is well, turns orange on warning and red when things are critical.
- **The RAM breakdown:** app memory, wired, compressed, cached files and swap, using the same figures as Activity Monitor.
- **What's using the most:** the eight programs using the most memory. Helper processes are grouped, so all of a browser's tabs show up as a single line.
- **A quit button** for each program, right in the panel.
- **A purge button** that runs instantly, with no scan to wait for.
- **Alerts** when memory comes under pressure, and an option to open the app automatically at login.

![The Set Me Free panel showing pressure, memory use and the programs using the most](setmefree-panell.png)

Processes without a window also get a readable name: instead of a generic "node" you see which tool it is (for example, `node · @deepseek-ai/dsh`). So you can tell straight away that a terminal session has been open for days.

## Why it isn't just another "cleaner"

While building it we learned something important: **on macOS, seeing your RAM full is normal.** The system uses spare memory to cache files, and gives it back as soon as an app needs it. What slows the Mac down is **memory pressure**, which happens when programs need more RAM than there is and the system has to compress data and use the disk (swap).

That is why Set Me Free does two things:

1. **Purging** (`purge`, Apple's own tool) empties the file cache. It helps at the right moment, and it is essentially what commercial cleaners do.
2. **Showing what's using memory** is the real fix. You often find you have three sessions of a tool open for a week, or that Music, which you aren't listening to, is using 1 GB. Quitting those frees far more memory than any purge.

## Safe by design

The main requirement was that **no work could ever be lost**:

- Quitting a program from the panel is exactly the same as pressing Cmd+Q, and it always asks first. If there are unsaved documents, the program will ask whether to save them, as usual.
- It never force-quits anything, and it can't touch system processes.
- Purging only empties the cache, which can be read back from disk.
- It sends no data anywhere and depends on no external service.

## How to get it and install it

The code is free software (MIT licence) and lives on GitHub: **[github.com/112books/set-me-free](https://github.com/112books/set-me-free)**.

**The easy way — Homebrew:** the app is **installable with Homebrew from our tap** ([112books/homebrew-tap](https://github.com/112books/homebrew-tap)), in a single command:

```bash
brew install --cask 112books/tap/set-me-free
```

Homebrew will ask whether to trust this cask (answer "y"): since version 6, casks from third-party taps are not loaded without explicit permission. It only authorises this one cask, not the whole tap.

And to update it when a new version comes out:

```bash
brew upgrade --cask set-me-free
```

The **fully qualified name** matters: `brew install --cask set-me-free` on its own won't find it, because it isn't in Homebrew's central catalogue. If you'd rather split the steps (or already have the tap), the equivalent is `brew tap 112books/tap`, `brew trust --cask 112books/tap/set-me-free` and `brew install --cask set-me-free`. The tap is updated a few hours after each release.

It runs on **macOS 14 or later with Apple Silicon**; the published binary is arm64.

**If you'd rather not use Homebrew:** download the latest version (`SetMeFree-0.2.2.zip` or newer) from the [releases page](https://github.com/112books/set-me-free/releases/latest), unzip it and move `SetMeFree.app` to your Applications folder. Don't use the old `SetMeFree-0.2.1.zip`: it has a packaging defect (AppleDouble files) and may fail to launch on Apple Silicon.

**From source:** if you're on an Intel Mac or want to change the code, build it yourself. You need macOS 14 or later and Apple's command line tools (`xcode-select --install`); you don't need Xcode.

```bash
git clone https://github.com/112books/set-me-free.git set-me-free
cd set-me-free
./scripts/bundle.sh
cp -R build/SetMeFree.app /Applications/
open /Applications/SetMeFree.app
```

The icon will appear in the menu bar. The app is signed *ad hoc*, without an Apple certificate, so macOS blocks it the first time it opens. It's a one-off fix:

```bash
xattr -dr com.apple.quarantine /Applications/SetMeFree.app
```

or **System Settings → Privacy & Security → Open Anyway**.

**Optional:** by default, each purge asks for your password or Touch ID. To purge without being asked, run `./scripts/install-sudoers.sh`. The script creates a rule that only allows running `purge`.

## How to uninstall it

If you installed it with Homebrew:

```bash
brew uninstall --zap --cask set-me-free
```

(`--zap` also removes the preferences.) Homebrew revokes the cask trust when you uninstall it; if you reinstall often, the convenient option is to trust the whole tap once: `brew trust --tap 112books/tap`.

If you built it from source:

```bash
./scripts/uninstall.sh
```

Or by hand: click the icon, choose **Quit** and delete `/Applications/SetMeFree.app`. If you installed the optional rule, remove it with `sudo rm /etc/sudoers.d/setmefree`. The app leaves no other files on your system.

## How we built it

It is written in Swift and SwiftUI, with no external dependencies. It reads memory directly with the system's own functions (`host_statistics64`, `proc_pid_rusage`), the same ones Activity Monitor uses. We used the open-source project [Stats](https://github.com/exelban/stats) as a reference. The icon is drawn in code, so it stays sharp at any size.
