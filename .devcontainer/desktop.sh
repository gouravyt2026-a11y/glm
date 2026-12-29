#!/usr/bin/env bash
set -euo pipefail
umask 077
script=$(realpath "$0")
state="$HOME/.local/state/relay-desktop"
mkdir -p "$state"
cd "$state"
export DISPLAY=:91 XAUTHORITY="$state/Xauthority"
running() {
  [[ -f pid ]] && kill -0 "$(cat pid)" 2>/dev/null &&
    grep -aq 'desktop.sh' "/proc/$(cat pid)/cmdline"
}
status() {
  if ! running || ! curl -fsS http://127.0.0.1:6080/vnc.html >/dev/null; then
    echo "Desktop unavailable. Check $state/desktop.log"
    return 1
  fi
  echo 'Open private port 6080 in Ports. Run bash .devcontainer/desktop.sh password for the login.'
}
case ${1:-status} in
  start)
    if running; then status; exit; fi
    nohup setsid bash "$script" serve >desktop.log 2>&1 </dev/null &
    for i in {1..40}; do
      if status >/dev/null 2>&1; then status; exit; fi
      sleep .5
    done
    status ;;
  serve)
    exec 9>lock
    flock -n 9 || exit 1
    echo $$ >pid
    trap 'rm -f pid; jobs -pr | xargs -r kill 2>/dev/null || true' EXIT
    trap 'exit' TERM INT
    openssl rand -base64 6 >password
    tigervncpasswd -f <password >rfbauth
    touch "$XAUTHORITY"
    xauth add "$DISPLAY" . "$(openssl rand -hex 16)"
    Xvfb "$DISPLAY" -auth "$XAUTHORITY" -nolisten tcp -screen 0 1440x900x24 &
    for i in {1..50}; do xdpyinfo >/dev/null 2>&1 && break; sleep .1; done
    xdpyinfo >/dev/null
    dbus-run-session -- bash -c '
      openbox &
      while true; do
        /opt/ZCode/zcode --disable-gpu || echo "ZCode exited with an error"
        xterm -e bash -c "tail -20 desktop.log; echo Press Enter to reopen ZCode; read"
      done' &
    x11vnc -display "$DISPLAY" -localhost -rfbport 5901 -rfbauth "$state/rfbauth" -forever -shared &
    websockify --web=/usr/share/novnc 127.0.0.1:6080 127.0.0.1:5901 &
    wait -n ;;
  password) status && cat password ;;
  status) status ;;
  stop) if running; then kill -TERM -- "-$(cat pid)"; fi
    echo 'Stop the Codespace from github.com/codespaces to stop compute usage.' ;;
  *) echo 'Use start, status, password or stop'; exit 2 ;;
esac
