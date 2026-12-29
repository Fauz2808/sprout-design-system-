#!/bin/bash
# Review link for Tony. Rebuilds, copies out/ to a temp folder and deploys it to the Vercel project sprout-discovery.
set -euo pipefail
cd "$(dirname "$0")"; python3 build.py
T="$(mktemp -d)/sprout-discovery"; cp -R out "$T"; cd "$T"
vercel deploy --prod --yes --name sprout-discovery
