name: Update Live Playlist

on:
  schedule:
    - cron: "0 22 * * *" # UTC 22:00 = 台灣時間 06:00
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Install dependencies
        run: npm install node-fetch@2

      - name: Run script
        run: node update_live.js

      - name: Commit live.txt
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add live.txt
          git diff --staged --quiet || git commit -m "chore: update live.txt"
          git push
