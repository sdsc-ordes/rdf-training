# Validation and build recipes. CI runs the same recipes.

python := "src tests tools/scripts"

# List recipes.
default:
    @just --list

# Enter the dev shell (direnv does this on cd).
shell:
    nix develop ./tools/nix

# Install Python and Node dependencies from the lockfiles.
setup:
    uv sync --locked
    npm ci
    just room-setup

# Format Python code.
format:
    uv run ruff format {{python}}
    uv run ruff check --fix {{python}}

# Lint Python code and check the slide theme against the SDSC tokens.
lint:
    uv run ruff check {{python}}
    uv run ruff format --check {{python}}
    uv run external/sdsc-slides/scripts/verify_tokens.py
    just theme

# Check src/slides/style.css is the theme generated from the SDSC tokens.
theme:
    #!/usr/bin/env bash
    set -euo pipefail
    out="$(mktemp)"
    trap 'rm -f "$out"' EXIT
    uv run external/sdsc-slides/scripts/build_slidev_theme.py -o "$out"
    diff "$out" src/slides/style.css || { echo "src/slides/style.css is out of date: run tools/scripts/update-sdsc-kit.py"; exit 1; }

# Run the Python tests (data, shapes, queries, slide code and bibliographies).
test:
    uv run pytest -q

# Run the SHACL and SPARQL examples through the JavaScript engines too.
cross-check:
    npm run cross-check

# Rebuild the deck bibliographies after editing src/slides/references.toml or a Sources line.
refs:
    uv run python -m kgcourse.refs

# Serve a deck with live reload.
dev deck="src/slides/workshop-2h.md":
    npx slidev {{deck}}

# Build the site and decks into _site/.
build:
    npm run build

# Export every deck to PDF in _site/pdf/.
export:
    npm run export

# Flag slides that overflow; needs `just build` first.
check-slides:
    npm run check:slides

# Build docs/data/recipes.rete and the self-contained lab page docs/index.html.
rete:
    bash src/rete/build-rete.sh

# Drive docs/index.html in a browser: queries, validation, data editor; needs `just rete` first.
check-rete *args:
    node src/rete/check-lab.mjs {{args}}

# Install the room server's packages from its own lockfile.
room-setup:
    npm ci --prefix src/room/server

# Run the JavaScript tests of the class room: text binding, class graph, room client and server.
test-js:
    node --test 'src/room/client/*.test.mjs' 'src/room/server/*.test.mjs'

# Run the room server here, on ws://localhost:7860; labs opened from disk may join.
room-serve:
    ROOM_ALLOW_FILE=1 node src/room/server/main.mjs

# Build the room server image with podman, from the folder staged for the Space.
room-image: room-space
    podman build -t rete-lab-room _space

# Stage the Hugging Face Space in _space/: the server, its lockfile, the Dockerfile and the Space card.
room-space:
    #!/usr/bin/env bash
    set -euo pipefail
    rm -rf _space
    mkdir -p _space
    cp src/room/server/{package.json,package-lock.json,app.mjs,main.mjs,README.md} _space/
    cp tools/images/room.Containerfile _space/Dockerfile

# Log in to Hugging Face once, with a token that may write to the Space; the token is kept in ~/.cache/huggingface.
room-login:
    uvx --from 'huggingface_hub>=1,<2' hf auth login

# Log in first with `just room-login`. An upload restarts the Space and empties its rooms.
# Upload _space/ to a Hugging Face Space, e.g. sdsc-ordes/rete-lab-room; never during a class.
room-deploy space: room-space
    uvx --from 'huggingface_hub>=1,<2' hf upload {{space}} _space . --repo-type space --commit-message "Deploy the room server"

# Run every check CI runs.
check: lint test test-js cross-check build check-slides check-rete
