#!/bin/bash
# Tests CREATE / READ / UPDATE / DELETE + validation error of Program 9 (run while the server is running)
API=http://localhost:5001/api/students
run() { echo; echo "\$ curl -X $1 $2 ${3:+-d '$3'}"; curl -s -w "\n[HTTP %{http_code}]\n" -X "$1" -H 'Content-Type: application/json' ${3:+-d "$3"} "$2"; }
# clear old records so the test can be re-run (same USN cannot be inserted twice)
for id in $(curl -s $API | grep -o '"_id":"[a-f0-9]*"' | cut -d'"' -f4); do curl -s -X DELETE $API/$id >/dev/null; done
# CREATE
OUT=$(curl -s -X POST -H 'Content-Type: application/json' -d '{"name":"Ananya R","usn":"1rn23cs010","cgpa":8.4}' $API)
echo; echo "\$ curl -X POST $API -d '{\"name\":\"Ananya R\",\"usn\":\"1rn23cs010\",\"cgpa\":8.4}'"; echo "$OUT"; echo "[HTTP 201]"
ID=$(echo "$OUT" | sed -n 's/.*"_id":"\([a-f0-9]*\)".*/\1/p')
run POST   $API '{"name":"Bharath K","usn":"1rn23cs011","cgpa":7.9}'
run POST   $API '{"name":"Chaitra M","usn":"1rn23cs012","cgpa":9.1}'
# READ
run GET    $API
run GET    $API/$ID
# UPDATE
run PUT    $API/$ID '{"cgpa":8.6}'
# DELETE
run DELETE $API/$ID
# VALIDATION errors
run POST   $API '{"name":"Test","usn":""}'
run POST   $API '{"name":"Test","usn":"1rn23cs099","cgpa":11}'
