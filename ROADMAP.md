# GuardOS Roadmap

A phased plan with clear milestones up to **v1.0 bootable & working**. Items beyond v1 are future tracks.

---

## ✅ v0.1 – Conceptual Base (Done)
- [x] Modular OS architecture using NixOS
- [x] SECURITY_MODEL.md (onion model) published
- [x] Aegis watchdog concept (local, explainable)
- [x] Initial hardware shortlist (ThinkPad X230/T480, Framework 13/16, MinisForum)
- [x] Community outreach (GitHub, Reddit)

---

## 🚧 v0.2 – Developer Kickstart (WIP)
- [ ] Starter Nix flake + profiles (`profiles/dev-test.yaml`)
- [ ] `build.sh` helpers (ISO/image build, QEMU run)
- [ ] Flatpak sandboxing + portals baseline
- [ ] Contributor onboarding docs (`docs/CONTRIBUTING_GUIDE.md`)
- [ ] Minimal test matrix (QEMU + 1 ref device)

---

## 🔬 v0.3 – Pre‑Alpha Boot (QEMU)
- [ ] Boots ISO in QEMU to guarded desktop
- [ ] Base networking + firewall presets (egress‑first)
- [ ] Snapshot/rollback (Btrfs/ZFS; pick one)
- [ ] Early Aegis watchdog shell (detect + log only)
- [ ] Smoke tests (`run-tests.sh`) green in CI

---

## 🧪 v0.4 – Alpha on Reference Hardware
- [ ] Boots on **X230** and **T480** (or Framework 13) from ISO/USB
- [ ] Secure Boot path + TPM‑sealed LUKS (where applicable)
- [ ] User‑friendly first‑boot hardening prompts
- [ ] Flatpak + per‑app firewall working
- [ ] Incident Response basics: app isolation, snapshot, rollback

---

## 🧰 v0.5 – Beta Installer & Updates
- [ ] CLI installer (disk layout, user, SB keys enroll, LUKS)
- [ ] Declarative updates via `nixos-rebuild` with atomic rollback
- [ ] Telemetry: **off by default**, device‑ID optional, docs
- [ ] Aegis watchdog: explainable prompts, local‑only models optional
- [ ] Docs: INSTALL.md fleshed out with screenshots

---

## 🎯 v1.0 – Bootable & Working (MVP)
- [ ] Public bootable ISO image released
- [ ] Runs on **two reference laptops** end‑to‑end
- [ ] Hardened baseline: Secure Boot, TPM‑sealed disk, firewall, sandboxed apps
- [ ] Aegis watchdog: basic policy + human‑readable guidance
- [ ] Clear user docs (install, recover, update, incident response)
- [ ] Tagged release + signed checksums

---

## 🛡️ v2.0 – Hardening & Reproducibility (Post‑v1)
- [ ] Micro‑VM isolation for high‑risk apps (Firecracker/KVM)
- [ ] Anti‑Evil‑Maid + attestation baselines
- [ ] Reproducible builds pipeline (SLSA) + Sigstore signing
- [ ] Expanded test matrix (more ThinkPads, Minis, Framework)

---

## 🌐 v3.0 – Ecosystem Expansion (Post‑v2)
- [ ] ARM64 beta images (mini‑PCs/SBCs)
- [ ] Optional zero‑knowledge **Guardian Cloud** for threat intel sync
- [ ] Signed updates server + secure rollback strategy
- [ ] Extended hardware matrix + contributors’ guide for ports

---

### Reference Hardware (living list)
- Tier 1 (v1 target): Lenovo **X230**, **T480**, Framework 13
- Tier 2 (post‑v1): Framework 16, MinisForum UM series, ThinkPad X270/T14

---

## 🧠 v0.4a — Aegis AI (Local Gemma 4)
- [ ] Integrate Ollama as NixOS systemd service in flake.nix
- [ ] Auto-pull gemma4:4b on first install (with SHA256 verification)
- [ ] Create aegis.sh daemon: reads security events → queries Ollama → outputs explanations
- [ ] GuardPanel UI: Aegis chat widget (terminal + optional GUI)
- [ ] Hardware-adaptive model selection (1b vs 4b based on available RAM)
- [ ] Aegis sandboxing: no outbound network access

---

## 🧩 v0.5a — NixOS Customization Assistant
- [ ] Aegis can read and explain current system configuration
- [ ] Interactive Q&A to generate personalized nix config fragments
- [ ] Validate generated Nix expressions before applying (dry-run)
- [ ] User preference profile stored locally (SQLite)
- [ ] One-command apply: `guardos-apply <config-fragment>`

---

## 📦 v0.6 — GuardOS Community Library
- [ ] Public index of GuardOS customization modules (Nix expressions + configs)
- [ ] Categories: security profiles, DE setups, developer environments, privacy tools, accessibility
- [ ] Free and paid tiers (paid modules support contributors)
- [ ] Aegis can search, preview, and install modules from the library
- [ ] All modules signed by maintainer keys — Aegis verifies before install
- [ ] Contributor submission workflow via GitHub + automated security review

---

## 🔬 Long-term — Aegis Fine-tuning
- [ ] Collect (opt-in, anonymized) GuardOS config interaction dataset
- [ ] LoRA fine-tune Gemma 4 on NixOS + GuardOS corpus
- [ ] Distribute fine-tuned model via Community Library (signed)
- [ ] Community fine-tuning contributions (domain-specific: journalist, developer, activist profiles)

---

> Issues labeled `good first issue` and `help wanted` map to the active milestone.
