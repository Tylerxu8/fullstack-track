# Docker Layers, In Depth

*Goes with W07D2.*

## Images are stacks of layers

Each filesystem-changing Dockerfile instruction (`RUN`, `COPY`, `ADD`) produces a **layer**: a
tarball of the files it added, changed, or deleted. An image is an ordered stack of layers plus
metadata (`CMD`, `ENV`, `EXPOSE`, `USER`, …, which don't add filesystem layers).

When a container starts, Docker stacks the image's read-only layers with a union filesystem
(overlayfs) and adds a thin **writable layer** on top. Files the container writes go there, and they
vanish when the container is removed. That's why databases need volumes (W07D2 §4).

See an image's layers and their sizes:

```bash
docker history studydeck
```

## Deleting doesn't shrink

A later layer can only *hide* a file from an earlier one. This doesn't save space, and the file is
still extractable from the image:

```dockerfile
RUN apt-get update && apt-get install -y build-essential   # layer: +250 MB
RUN apt-get purge -y build-essential                       # layer: hides it, image still +250 MB
```

To keep something out of the final image, either clean up **in the same `RUN`** (one layer), or,
better, do the work in a **build stage** and copy only the result (multi-stage builds). This is also
why secrets in any layer are leaked forever.

## How the build cache decides

Docker reuses a cached layer when:

- the instruction is the same,
- **every previous layer** was a cache hit, and
- for `COPY`/`ADD`, the **contents** (checksums) of the copied files are unchanged.

For `RUN`, only the command *string* is compared. `RUN apt-get update` stays cached forever, even as
the package index ages, until something before it changes. Combine `update` and `install` in one
`RUN`, and rebuild with `--no-cache` periodically for security updates.

Once one layer misses, every layer after it rebuilds. Hence: least-changing first.

## Cache mounts

BuildKit (the default builder) can keep a directory between builds without putting it in a layer:

```dockerfile
RUN --mount=type=cache,target=/root/.npm npm ci
```

npm's download cache survives across builds, even when the lockfile changes and the layer must be
rebuilt. Installs get faster without bloating the image. (With `USER node` before it, use
`/home/node/.npm`.)

## Smaller images

- **Slim bases:** `node:26-slim` (Debian minimal) is a good default. `node:26-alpine` is smaller but
  uses musl instead of glibc, which occasionally breaks native modules. Distroless images
  contain no shell or package manager at all: smallest, and hardest to debug.
- **`.dockerignore`:** keeps `node_modules`, `.git`, and build outputs out of the build context.
- **Multi-stage:** build tools never reach the runtime image.
- **Production dependencies only:** `npm ci --omit=dev`.

## Architecture

Apple Silicon Macs build **arm64** images by default. Most cloud servers are **amd64**. If you build
locally and push an image to a registry, build for the target with
`docker buildx build --platform linux/amd64 …` (or both, as a multi-platform image). When the host
builds from your Dockerfile itself (as in W07D5), it builds for its own architecture, and there's
nothing to do.

## Scanning

`docker scout cves studydeck` (or Trivy, Grype) lists known vulnerabilities in the image's OS
packages and npm dependencies. Rebuild regularly to pick up patched base images.
