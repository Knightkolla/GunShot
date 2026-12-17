#!/bin/bash
# Usage: ./run.sh 6 | 7 | 8 | 9      (installs dependencies the first time)
cd "$(dirname "$0")"
inst() { [ -d "$1/node_modules" ] || (cd "$1" && npm install --no-audit --no-fund); }

case "$1" in
  6) inst Program6; cd Program6 && npm start ;;
  7) inst Program7; cd Program7 && npm start ;;
  8) inst Program8/backend; inst Program8/frontend
     (cd Program8/backend && node server.js) &
     BACK=$!; trap "kill $BACK 2>/dev/null" EXIT
     sleep 1; cd Program8/frontend && npm start ;;
  9) inst Program9
     if ! nc -z 127.0.0.1 27017 2>/dev/null; then
       echo "Starting MongoDB in Docker (container: fsd-mongo)..."
       docker start fsd-mongo >/dev/null 2>&1 || docker run -d --name fsd-mongo -p 27017:27017 mongo:7 >/dev/null
       until nc -z 127.0.0.1 27017; do sleep 1; done
     fi
     cd Program9 && node server.js ;;
  *) echo "Usage: ./run.sh 6|7|8|9"; exit 1 ;;
esac
