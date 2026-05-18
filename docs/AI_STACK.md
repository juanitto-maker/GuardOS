# 🧠 AI Stack (Aegis)

Aegis is the local AI engine powering GuardOS security explanations, anomaly detection, and (coming in v0.5) interactive NixOS customization. Everything runs on-device — no cloud, no API keys, no telemetry by default.

---

## ⚙️ Aegis Runtime Stack

| Component | Details |
|-----------|---------|
| **Inference engine** | [Ollama](https://ollama.com) — runs as a NixOS systemd service on `localhost:11434` |
| **Default model** | `gemma4:4b` (Q4 quantized, ~2.5 GB RAM) |
| **Low-RAM fallback** | `gemma4:1b` — auto-selected when available RAM < 8 GB |
| **Future upgrade** | `gemma4:12b` for devices with ≥32 GB RAM (T480, Framework 13) |
| **Network requirement** | Zero — fully air-gapped capable |
| **Model integrity** | Updates are signed and SHA256-verified before pull |

---

## 💻 Performance by Hardware

| Device | RAM | Recommended Model | Experience |
|--------|-----|-------------------|------------|
| ThinkPad X230 | ≤16 GB | `gemma4:1b` | Functional — fast for short Q&A and anomaly explanations, slower on complex NixOS customization sessions |
| ThinkPad T480 | up to 64 GB | `gemma4:4b` | Solid real-time responses across all tasks |
| Framework 13 | up to 64 GB | `gemma4:4b` / `gemma4:12b` | Excellent — 12b model available with ≥32 GB RAM |

> **Note:** Inference speed varies by task complexity. Anomaly explanations and short Q&A are fast even on X230. Deep NixOS customization sessions or long threat-log summaries may take longer on constrained hardware.

---

## 🛡️ Aegis Capabilities (v1 — Security Assistant)

- Explain security events in plain English (why was this process blocked? why was this port closed?)
- Answer user security questions interactively via terminal or GuardPanel UI
- Summarize threat logs into prioritized action items
- Trigger watchdog scripts based on detected anomaly patterns

## 🧩 Aegis Capabilities (v2 — NixOS Customization Assistant)

- Help users customize their NixOS configuration interactively
- Generate and validate Nix expressions for new packages, services, firewall rules
- Apply user preferences (language, keyboard, shell, DE, security profile level)
- Suggest relevant modules from the GuardOS Community Library
- Learn user preferences over sessions (local SQLite memory, never leaves device)

---

## 🔒 Privacy Guarantees

- All inference runs locally — no data leaves the machine
- No telemetry unless explicitly opted in
- Model files verified via SHA256 before load
- Aegis has no network access (sandboxed via Flatpak or systemd namespace)

---

## 🔬 Fine-tuning Roadmap

| Phase | Description |
|-------|-------------|
| **Phase 1** (current) | Base Gemma 4 via Ollama — no fine-tuning |
| **Phase 2** | GuardOS LoRA fine-tune on NixOS config corpus + GuardOS security docs |
| **Phase 3** | Community-contributed training datasets for specialized profiles (hardened server, journalist, activist, developer) |

Fine-tuned models will be distributed via the GuardOS Community Library, signed by maintainers.
