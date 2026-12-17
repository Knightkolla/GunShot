# FSD Lab (BCSL504): Programs 6 to 9

The code is the same as in the lab manual. Each program has its own folder.

```
Program6/            React State & Hooks      -> src/App.js
Program7/            API Integration (React)  -> src/App.js
Program8/backend/    Express REST API         -> server.js
Program8/frontend/   React client             -> src/App.js
Program9/            MongoDB CRUD (Mongoose)  -> server.js, models/Student.js
run.sh               runs any program with one command (optional)
```

- Start every command from this folder (`~/Documents/GunShot`).
- `npm install` is needed only once per folder. Skip it if `node_modules/` already exists.
- Press `Ctrl + C` to stop a program.
- The backends (8 and 9) use **port 5001**, because macOS AirPlay takes port 5000.
- Program 9 needs MongoDB, which runs in Docker here. Docker Desktop must be open.

Each program below has two ways to run it: **A. Normal commands** or **B. Using `.sh`**. Pick one.

---

## Program 6: React State & Hooks

### A. Normal commands
```bash
cd Program6
npm install
npm start
```

### B. Using `.sh`
```bash
./run.sh 6
```

**Output:** the browser opens http://localhost:3000 with a counter (+ / - / Reset), a task
input with a live preview, a task list, and "Pending tasks exist!" in red.

---

## Program 7: API Integration with React

### A. Normal commands
```bash
cd Program7
npm install
npm start
```

### B. Using `.sh`
```bash
./run.sh 7
```

**Output:** the page at http://localhost:3000 first shows "Loading users...", then 10 user cards
with name, email and city. It needs internet. Press F12 and open the Network tab to see the GET request.

---

## Program 8: Backend Development using Express (two terminals)

### A. Normal commands

**Terminal 1** (backend):
```bash
cd Program8/backend
npm install
node server.js
```
Output: `Express server running on http://localhost:5001`

**Terminal 2** (frontend):
```bash
cd Program8/frontend
npm install
npm start
```
Output: the React store at http://localhost:3000. You can add and delete products.

**Terminal 3** (test the REST API, like Postman):
```bash
# READ all
curl http://localhost:5001/api/products

# READ one
curl http://localhost:5001/api/products/3

# CREATE
curl -X POST http://localhost:5001/api/products -H "Content-Type: application/json" -d '{"name":"Keyboard","price":1500}'

# UPDATE
curl -X PUT http://localhost:5001/api/products/3 -H "Content-Type: application/json" -d '{"price":13000}'

# DELETE
curl -X DELETE http://localhost:5001/api/products/2
```
You can also open http://localhost:5001/api/products in the browser to see the JSON.

### B. Using `.sh`
```bash
./run.sh 8              # starts the backend and the frontend together
./Program8/test.sh      # in a 2nd terminal: runs all the curl tests above
```

---

## Program 9: MongoDB CRUD Operations

### A. Normal commands

**Step 1: start MongoDB** (Docker Desktop must be open)
```bash
docker start fsd-mongo
```
On a new computer, the first time only, create the container instead:
```bash
docker run -d --name fsd-mongo -p 27017:27017 mongo:7
```
(If MongoDB is installed with Homebrew, `brew services start mongodb-community` works instead of Docker.)

**Step 2: start the server (Terminal 1)**
```bash
cd Program9
npm install
node server.js
```
Output:
```
Express API listening on port 5001
Connected to MongoDB
```

**Step 3: test CRUD (Terminal 2)**
```bash
# CREATE
curl -X POST http://localhost:5001/api/students -H "Content-Type: application/json" -d '{"name":"Ananya R","usn":"1rn23cs010","cgpa":8.4}'

# READ all
curl http://localhost:5001/api/students

# READ one   (replace <id> with the _id from the CREATE output)
curl http://localhost:5001/api/students/<id>

# UPDATE
curl -X PUT http://localhost:5001/api/students/<id> -H "Content-Type: application/json" -d '{"cgpa":8.6}'

# DELETE
curl -X DELETE http://localhost:5001/api/students/<id>

# VALIDATION error: empty USN -> {"error":"Student validation failed: usn: USN is required"}
curl -X POST http://localhost:5001/api/students -H "Content-Type: application/json" -d '{"name":"Test","usn":""}'

# VALIDATION error: CGPA > 10 -> {"error":"Student validation failed: cgpa: CGPA cannot exceed 10"}
curl -X POST http://localhost:5001/api/students -H "Content-Type: application/json" -d '{"name":"Test","usn":"1rn23cs099","cgpa":11}'
```
The same USN can't be created twice (`unique`). Delete the old record first, or use a new USN.

**Step 4 (optional): see the data in MongoDB**
```bash
docker exec -it fsd-mongo mongosh collegeDB --eval "db.students.find()"
```

### B. Using `.sh`
```bash
./run.sh 9              # starts MongoDB (Docker) and the server
./Program9/test.sh      # in a 2nd terminal: clears old data, then runs CREATE/READ/UPDATE/DELETE + validation tests
```

---

## Notes

- The React apps use **Vite**, set up to behave like create-react-app: `npm start`,
  port 3000, and JSX in `src/App.js`. `App.js` is the manual's code, unchanged.
- The backends listen on port **5001** instead of the manual's 5000, because macOS AirPlay uses 5000.
  This is one of three small changes to the manual's code.
- **Program 8 fix:** the manual's `frontend/src/App.js` has `useEffect(load, []);`. `load` returns
  a Promise, and React treats that as the cleanup function, which crashes the page with
  "destroy is not a function". It's changed to `useEffect(() => { load(); }, []);`, which does
  the same job without the crash.
- **Program 9 fix:** the GET-one (`/api/students/:id`) and DELETE routes are wrapped in
  `try { } catch`, the same way the manual's PUT route is. Without it, an invalid id like
  `/api/students/abc` crashed the whole server. Now it returns a 400 error. (The manual's
  Procedure step 5 also says "Use try/catch in every route".)
- The screenshots in the manual are styled mockups. The manual's code gives plain HTML pages
  (default buttons, no coloured panels), and the server terminal prints only the startup lines.
  The request results show up in the curl / `test.sh` output.
- If `./run.sh` says "permission denied", run `chmod +x run.sh Program8/test.sh Program9/test.sh` once.
