#!/bin/sh
# Wraps the shared page fragment (timer.html) into a standalone index.html for GitHub Pages.
set -e
cd "$(dirname "$0")"
{
cat <<'HEAD'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="A quiet, free pomodoro timer that counts the kanbans you finish. No account, no subscription.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/favicon-64.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Kanban">
<style>html,body{margin:0}[hidden]{display:none!important}</style>
</head>
<body>
HEAD
cat timer.html
printf '\n</body>\n</html>\n'
} > index.html
