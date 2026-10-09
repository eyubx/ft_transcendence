#!/bin/bash
# NOTE: no 'set -e' — nvm's own shell functions can return non-zero on
# harmless warnings, which would otherwise kill this script mid-step.
# Each step below checks its own success explicitly instead.

GOINFRE="/goinfre/$USER"
ROAMING_DATA="$HOME/.config/vscode-roaming/data"
JDK_VERSION="21"
NODE_VERSION="24"

echo "=================================================="
echo "    42 GOINFRE SETUP / DOCTOR                      "
echo "=================================================="

# --------------------------------------------------
# CRITICAL: Check if goinfre directory exists
# --------------------------------------------------
if [ ! -d "$GOINFRE" ]; then
  echo "ℹ️  You are not in 42 machine, no need for this setup."
  echo "🛑 Exiting setup (No actions taken)."
  exit 0
fi

mkdir -p "$GOINFRE"

# --------------------------------------------------
# 0. Clean up any conflicting env from a previous bad .zshrc
# --------------------------------------------------
if [ -n "$NPM_CONFIG_PREFIX" ]; then
  echo "🩹 Unsetting NPM_CONFIG_PREFIX (conflicts with nvm)..."
  unset NPM_CONFIG_PREFIX
fi

# --------------------------------------------------
# 1. nvm
# --------------------------------------------------
NVM_DIR="$GOINFRE/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  echo "✅ nvm OK"
else
  echo "📦 Installing nvm..."
  rm -rf "$NVM_DIR"
  git clone --depth 1 https://github.com/nvm-sh/nvm.git "$NVM_DIR"
fi
export NVM_DIR
# shellcheck disable=SC1090
\. "$NVM_DIR/nvm.sh"

# --------------------------------------------------
# 2. node (pinned version) via nvm
# --------------------------------------------------
if nvm ls --no-colors 2>/dev/null | grep -q "v${NODE_VERSION}\."; then
  echo "✅ node $NODE_VERSION OK ($(node -v 2>/dev/null))"
else
  echo "📦 Installing node $NODE_VERSION..."
  nvm install "$NODE_VERSION"
fi

nvm use "$NODE_VERSION" >/dev/null 2>&1
NODE_ACTIVE_VERSION=$(nvm current)
if [ -n "$NODE_ACTIVE_VERSION" ] && [ "$NODE_ACTIVE_VERSION" != "none" ] && [ "$NODE_ACTIVE_VERSION" != "system" ]; then
  nvm alias default "$NODE_ACTIVE_VERSION" >/dev/null 2>&1
  echo "✅ default node alias -> $NODE_ACTIVE_VERSION"
else
  echo "⚠️  Could not resolve a current node version to set as default — skipping alias."
fi

# --------------------------------------------------
# 3. pnpm
# --------------------------------------------------
export PNPM_HOME="$GOINFRE/pnpm"
export PATH="$PNPM_HOME:$PATH"
if command -v pnpm >/dev/null 2>&1; then
  echo "✅ pnpm OK ($(pnpm -v))"
else
  echo "📦 Installing pnpm..."
  curl -fsSL https://get.pnpm.io/install.sh | env PNPM_HOME="$PNPM_HOME" SHELL="$(command -v zsh)" sh -
  export PATH="$PNPM_HOME:$PATH"
fi
mkdir -p "$GOINFRE/pnpm-store"
pnpm config set store-dir "$GOINFRE/pnpm-store" >/dev/null 2>&1

# --------------------------------------------------
# 4. JDK
# --------------------------------------------------
if [ -x "$GOINFRE/jdk/bin/java" ]; then
  echo "✅ JDK OK ($("$GOINFRE/jdk/bin/java" -version 2>&1 | head -1))"
else
  echo "⬇️  Downloading JDK $JDK_VERSION..."
  JDK_URL=$(curl -s "https://api.adoptium.net/v3/assets/latest/${JDK_VERSION}/hotspot?os=linux&architecture=x64&image_type=jdk" \
    | grep -o '"link": *"[^"]*"' | head -1 | cut -d'"' -f4)
  if [ -z "$JDK_URL" ]; then
    echo "❌ Could not resolve JDK download URL — check network/proxy."
  else
    mkdir -p "$GOINFRE/tmp"
    curl -L -o "$GOINFRE/tmp/jdk.tar.gz" "$JDK_URL"
    rm -rf "$GOINFRE/jdk"
    mkdir -p "$GOINFRE/jdk"
    tar -xzf "$GOINFRE/tmp/jdk.tar.gz" -C "$GOINFRE/jdk" --strip-components=1
    rm -f "$GOINFRE/tmp/jdk.tar.gz"
    echo "✅ JDK installed"
  fi
fi

# --------------------------------------------------
# 5. Maven settings.xml
# --------------------------------------------------
mkdir -p "$GOINFRE/maven-repo" "$HOME/.m2"
cat > "$HOME/.m2/settings.xml" <<EOF
<settings xmlns="http://maven.apache.org/SETTINGS/1.0.0"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://maven.apache.org/SETTINGS/1.0.0 https://maven.apache.org/xsd/settings-1.0.0.xsd">
  <localRepository>$GOINFRE/maven-repo</localRepository>
</settings>
EOF
echo "✅ Maven settings.xml OK"

# --------------------------------------------------
# 6. VS Code roaming link (best-effort, non-fatal)
# --------------------------------------------------
mkdir -p "$GOINFRE/vscode-cache/data/User" "$GOINFRE/vscode-cache/extensions"
if [ -f "$ROAMING_DATA/User/settings.json" ]; then
  rm -f "$GOINFRE/vscode-cache/data/User/settings.json"
  ln -sf "$ROAMING_DATA/User/settings.json" "$GOINFRE/vscode-cache/data/User/settings.json"
  echo "✅ VS Code roaming settings linked"
else
  echo "⚠️  No roaming settings.json found — skipping (not fatal)"
fi

echo "=================================================="
echo "🎉 Done. Run: source ~/.zshrc"
echo "=================================================="