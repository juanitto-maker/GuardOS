# 🧠 Aegis — GuardOS Local AI Engine

Aegis is the on-device AI assistant at the heart of GuardOS. It runs entirely offline, answers security questions in plain English, and (starting in v0.5) helps users customize their NixOS configuration interactively.

---

## 1. Overview

GuardOS uses an onion security model — multiple defense layers working together. Aegis sits across those layers as an **explainability and automation engine**: it watches security events, explains them, and helps users take action.

Why local-only matters for a security OS:
- A cloud-connected AI assistant is a data exfiltration surface. Aegis eliminates that by design.
- Air-gapped environments (activists, journalists, sensitive research) can't rely on cloud APIs.
- Local inference means Aegis works the same whether you're online, offline, or behind a hostile network.

Aegis is not a replacement for security policy — it's a translator between the system's security decisions and the human using it.

---

## 2. Architecture

```
┌─────────────────────────────────────────────┐
│                 GuardPanel UI                │
│          (terminal / optional GUI)           │
├─────────────────────────────────────────────┤
│              aegis.sh daemon                 │
│   reads security events → queries Ollama    │
│   → returns explanations + action items     │
├─────────────────────────────────────────────┤
│         Ollama (systemd service)             │
│         localhost:11434                      │
│         Gemma 4 model (1b / 4b / 12b)       │
├─────────────────────────────────────────────┤
│        NixOS base (immutable, hardened)      │
└─────────────────────────────────────────────┘
```

**Components:**

- **Ollama** — inference runtime, managed as a NixOS systemd service. Listens only on `localhost:11434`, no external network access.
- **Gemma 4** — Google's open-weight model family. GuardOS uses Q4-quantized variants to fit on modest hardware.
- **aegis.sh** — daemon that reads security events (watchdog logs, firewall events, process blocks), sends them to Ollama, and formats the response for the user.
- **GuardPanel** — the user-facing interface. Aegis appears as a chat widget in both terminal and (optional) GUI modes.

---

## 3. Hardware & Model Selection

Aegis auto-selects the best model for your hardware at first boot:

| Device | RAM | Model | Notes |
|--------|-----|-------|-------|
| ThinkPad X230 | ≤16 GB | `gemma4:1b` | Fast for short Q&A and anomaly explanations. Complex NixOS customization sessions will be slower. |
| ThinkPad T480 | up to 64 GB | `gemma4:4b` | Solid real-time responses across all task types. Default for most users. |
| Framework 13 | up to 64 GB | `gemma4:4b` / `gemma4:12b` | 12b model auto-selected with ≥32 GB RAM. Excellent across all tasks. |

**RAM thresholds:**
- < 8 GB available → `gemma4:1b` (~1 GB model)
- 8–31 GB available → `gemma4:4b` (~2.5 GB model)
- ≥ 32 GB available → `gemma4:12b` (~7 GB model)

Users can override the auto-selection in their GuardOS config.

---

## 4. Capabilities by Version

### v1 — Security Explanations (v0.4)

Aegis watches system security events and explains them:

- **Event explanations** — "This process was blocked because it tried to access `/etc/shadow` without authorization."
- **Interactive Q&A** — ask Aegis why a port was closed, what a firewall rule does, or whether an alert is serious.
- **Threat log summaries** — Aegis reads the last N hours of security logs and produces a prioritized list of action items.
- **Watchdog triggers** — when Aegis detects patterns matching known anomalies, it can trigger watchdog scripts automatically.

### v2 — NixOS Customization Assistant (v0.5)

Aegis becomes an interactive configuration helper:

- Read and explain your current NixOS configuration in plain English.
- Generate Nix expressions for new packages, services, and firewall rules.
- Validate generated config with a dry-run before applying.
- Store user preferences locally (SQLite) and learn from corrections over time.
- Search and install modules from the GuardOS Community Library.

### v3 — Fine-tuned Specialist (long-term)

A LoRA fine-tuned Gemma 4 model trained on NixOS configuration data and GuardOS security documentation. Faster, more accurate, and capable of domain-specific reasoning for specialized profiles (journalist, developer, activist, hardened server).

---

## 5. NixOS Customization Assistant (v0.5)

The Customization Assistant is Aegis's second major capability. It transforms NixOS configuration from a manual, documentation-heavy process into an interactive conversation.

**How it works:**

1. **Interactive preference discovery** — Aegis asks questions about your use case, preferred shell, desktop environment, keyboard layout, language, and security posture. It builds a local user profile over time.

2. **Nix expression generation** — based on your answers, Aegis generates valid Nix expressions. For example: "I want to add Firefox with strict privacy settings" → Aegis generates the appropriate `programs.firefox` config block with hardened policies.

3. **Dry-run before applying** — every generated config fragment is validated with `nixos-rebuild dry-run` before touching your system. Aegis shows you exactly what will change and asks for confirmation.

4. **Learning from corrections** — if you edit Aegis's output before applying, it records the correction locally (SQLite) and adjusts future suggestions. This learning never leaves your device.

5. **Community Library integration** — Aegis can search the GuardOS Community Library for pre-built modules that match your request. It shows a preview, verifies the module signature, and installs only after your explicit confirmation.

**Apply workflow:**
```
User: "I want a minimal dev environment with Neovim, tmux, and Node.js"
Aegis: [generates Nix config fragment]
Aegis: "Here's what will change: [diff preview]. Apply? (y/n/edit)"
User: y
Aegis: [runs guardos-apply <fragment>]
Aegis: "Applied. Rebuild successful. You can rollback with `nixos-rebuild switch --rollback`."
```

---

## 6. GuardOS Community Library (v0.6)

The Community Library is a public ecosystem of GuardOS customization modules — reusable Nix expressions with metadata, documentation, and cryptographic signatures.

### What is a module?

A module is a package containing:
- A **Nix expression** (the actual configuration)
- **Metadata** (name, description, author, category, hardware requirements, dependencies)
- A **cryptographic signature** from the module author or GuardOS maintainers

### Categories

- **Security profiles** — hardened server, journalist, activist, air-gapped workstation
- **Desktop environments** — minimal tiling WM setups, full GNOME/KDE with hardened defaults
- **Developer environments** — language-specific toolchains, container setups, CI/CD tools
- **Privacy tools** — Tor integration, VPN configurations, DNS-over-HTTPS presets
- **Accessibility** — screen reader configs, high-contrast themes, keyboard-only navigation

### Free & Paid Tiers

- **Free tier** — community-contributed modules, reviewed and signed by GuardOS maintainers
- **Paid tier** — premium modules from contributors who want to monetize their work. Payments support the contributors directly.

### How Aegis Integrates

1. **Search** — "Aegis, find me a hardened Firefox config" → Aegis searches the library index
2. **Preview** — Aegis shows the module description, author, signature status, and a diff of what it will add to your config
3. **Install** — after user confirmation, Aegis downloads the module, verifies the signature, and applies via `guardos-apply`

### Contributor Workflow

1. Author writes a Nix expression + metadata file
2. Submits via GitHub pull request to the Community Library repo
3. Automated security review scans for unsafe patterns
4. GuardOS maintainers review and sign approved modules
5. Module appears in the public index

### Security

- All modules are cryptographically signed
- Aegis verifies signatures before install — unsigned or tampered modules are rejected
- Automated security scanning catches common issues (eval abuse, network exfiltration, permission escalation)
- Users can pin trusted author keys

---

## 7. Fine-tuning Roadmap

> **Important:** Fine-tuning is a long-term vision, not a v0.4 deliverable. Base Gemma 4 via Ollama is the current approach and will serve well for security explanations and interactive Q&A.

| Phase | Timeline | Description |
|-------|----------|-------------|
| **Phase 1** | v0.4 (current) | Base Gemma 4 via Ollama. No fine-tuning. |
| **Phase 2** | Post-v1.0 | LoRA fine-tune on NixOS configuration corpus + GuardOS security documentation. Improves accuracy for Nix expression generation and security explanations. |
| **Phase 3** | Post-v2.0 | Community-contributed training datasets for specialized profiles. Journalists, developers, activists, and server administrators each get a domain-optimized model. |

**Distribution:** Fine-tuned models are distributed via the GuardOS Community Library, signed by maintainers. Users pull them like any other module — Aegis verifies the signature before loading.

---

## 8. Privacy Guarantees

Aegis is designed so that **nothing leaves your device** unless you explicitly opt in.

- **Inference** — all model execution happens locally via Ollama. No API calls, no cloud.
- **User data** — security logs, configuration data, and preference profiles stay on-device.
- **Telemetry** — off by default. If opted in, only anonymous, aggregated indicators are sent.
- **Model files** — verified via SHA256 before loading. Tampered models are rejected.
- **Network isolation** — Aegis runs in a sandboxed environment (Flatpak or systemd namespace) with no outbound network access.
- **Community Library** — module downloads go through a separate, auditable fetch process. Aegis itself never touches the network.

---

## 9. Getting Started

> 🚧 **Placeholder — v0.4 is in design phase.**
>
> Installation steps will be documented here once the Ollama integration and aegis.sh daemon are implemented. The general flow will be:
>
> 1. Install GuardOS (Ollama is included in the base flake)
> 2. First boot auto-pulls the appropriate Gemma 4 model (with SHA256 verification)
> 3. Aegis daemon starts automatically
> 4. Open GuardPanel or terminal to interact with Aegis
>
> Watch the [Roadmap](../ROADMAP.md) for progress updates.
