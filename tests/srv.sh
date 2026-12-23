curl -s -o /dev/null localhost:8800/ || (python3 -I -m http.server 8800 -d /home/claude/src >/dev/null 2>&1 &)
curl -s -o /dev/null localhost:8801/ || (python3 -I -m http.server 8801 -d /tmp/prev >/dev/null 2>&1 &)
sleep 0.6
