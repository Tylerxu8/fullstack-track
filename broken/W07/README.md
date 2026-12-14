# broken/W07: works on my machine

A tiny containerized server with **one planted bug**. **AI off.** You need Docker running.

## Run it

```bash
cd ~/dev/fullstack-track/broken/W07

node server.js &                       # 1. on your Mac
curl -s localhost:3007/hello           #    {"ok":true,"path":"/hello"}  works
kill %1

docker build -t broken-w07 .           # 2. in a container
docker run --rm -d -p 3007:3007 --name bw7 broken-w07
docker logs bw7                        #    {"level":"info","msg":"listening",...}  looks fine
curl -s localhost:3007/hello           #    ??? (empty reply / connection reset)
```

- **Expected:** the same JSON as on your Mac.
- **Actual:** the container says it's listening, but curl gets nothing.

## Clues

1. Run a request from **inside** the container:
   `docker exec bw7 node -e "fetch('http://localhost:3007/x').then(r=>r.text()).then(console.log)"`.
   Does that work? What does that tell you?
2. What does `127.0.0.1` mean *inside* a container? Where does Docker's `-p` forwarding deliver
   traffic? (W07D2 §3)
3. What happens when you call `server.listen(port)` without a host?

Clean up with `docker rm -f bw7`. Write the symptom, cause, fix, and why it works on your Mac in
`homework/W07D5.md` (B4).
