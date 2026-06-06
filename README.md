# Speed Control

A simple client-side utility mod for Mindustry that allows you to speed up or slow down the game in real time.

## Useful for

- Sandbox testing.
- Map building.
- Unit behavior testing.
- Logic debugging.
- Time-sensitive builds.
- Watching large battles faster.

## Features

- Speed up the game up to x256
- Slow down the game to x1/256
- Smooth slider interface
- Quick reset button
- Compact HUD integration
- Mobile and desktop support

## Usage

Click the speed control button on the left side of the HUD.

### Controls

- Slider — Adjust game speed.
- Reset Button — Return to normal speed (x1).
- Toggle Button — Show or hide the speed controls.

### Speed Values

The slider uses powers of two:

Slider| Speed
-8| x1/256
-7| x1/128
-6| x1/64
-5| x1/32
-4| x1/16
-3| x1/8
-2| x1/4
-1| x1/2
0| x1
1| x2
2| x4
3| x8
4| x16
5| x32
6| x64
7| x128
8| x256

## Compatibility

- Client-side only
- Does not modify saves
- Does not require server support

## Installation

### From GitHub

1. Download the latest release or clone this repository.
2. Place the mod folder inside your Mindustry "mods" directory.
3. Launch Mindustry and enable the mod.

### Mods Directory

#### Windows

```
%AppData%\Mindustry\mods
```

#### Linux

```
~/.local/share/Mindustry/mods
```

#### Android

```
Android/data/io.anuke.mindustry/files/mods
```

## Disclaimer

This mod changes the local game speed by overriding Mindustry's delta time provider. Results may vary at extremely high speed multipliers depending on hardware performance and map complexity.

This mod is *NOT* multiplayer compatible, don't use on servers.

Due to certain game implementation details, liquids and flying units may misbehave on higher speeds, use with caution.

## Acknowledgement

Credits for sk7725 for making Time Control.
