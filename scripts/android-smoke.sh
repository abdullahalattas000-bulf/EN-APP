#!/usr/bin/env bash
# Installs an APK on the running emulator, opens the main screens with the app language set to
# Arabic, saves a screenshot of each, and fails if the app crashes.
# Usage: scripts/android-smoke.sh <apk> <output dir>
set -euo pipefail

apk=$1
out=$2
pkg=com.enapp.learn
mkdir -p "$out"

adb install -r "$apk"
adb shell cmd locale set-app-locales "$pkg" --locales ar-SA
adb logcat -c

check() {
  adb logcat -d >"$out/logcat.txt"
  if ! adb shell pidof "$pkg" >/dev/null || grep -q "FATAL EXCEPTION" "$out/logcat.txt"; then
    echo "::error::The app crashed on: $1"
    grep -A 30 "FATAL EXCEPTION\|ReactNativeJS" "$out/logcat.txt" | head -80 || true
    exit 1
  fi
}

shot() {
  adb exec-out screencap -p >"$out/$1.png"
  check "$1"
}

open() {
  adb shell am start -W -a android.intent.action.VIEW -d "enapp:///$2" "$pkg" >/dev/null
  sleep 4
  shot "$1"
}

adb shell am start -W -n "$pkg/.MainActivity"
sleep 12
shot 01-home

open 02-placement placement
open 03-reading reading
open 04-listening listening
open 05-listening-item listening/l-a1-directions
open 06-words words
open 07-words-level words/A1
open 08-cards cards
open 09-lists lists
open 10-grammar grammar
open 11-writing writing
open 12-youtube youtube
open 13-settings settings
open 14-speaking speaking

# The keyboard must not cover the message box in a conversation.
open 15-conversation speaking/cafe
adb shell uiautomator dump /sdcard/ui.xml >/dev/null
box=$(adb shell cat /sdcard/ui.xml | grep -o 'class="android.widget.EditText"[^>]*' | grep -o 'bounds="[^"]*"' | grep -o '[0-9]\+' | head -4 | tr '\n' ' ')
read -r x1 y1 x2 y2 <<<"$box"
adb shell input tap $(((x1 + x2) / 2)) $(((y1 + y2) / 2))
sleep 3
shot 16-conversation-keyboard

echo "All screens opened."
