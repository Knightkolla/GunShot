#!/bin/bash
# Hits every REST endpoint of Program 8 (run while the server is running)
API=http://localhost:5001/api/products
run() { echo; echo "\$ curl -X $1 $2 ${3:+-d '$3'}"; curl -s -w "\n[HTTP %{http_code}]\n" -X "$1" -H 'Content-Type: application/json' ${3:+-d "$3"} "$2"; }
run GET    $API
run POST   $API '{"name":"Keyboard","price":1500}'
run GET    $API/3
run PUT    $API/3 '{"price":13000}'
run DELETE $API/2
run GET    $API
