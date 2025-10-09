graph TD
    A[Attacker] --> B[Layer 6: Human Decisions]
    A --> C[Layer 5: Identity & Credentials]
    A --> D[Layer 4: Interfaces & Network]
    A --> E[Layer 3: Applications]
    A --> F[Layer 2: OS Core]
    A --> G[Layer 1: Kernel / Drivers]
    A --> H[Layer 0: Firmware / Hardware]

    style A fill:#ff6b6b,stroke:#333,color:white

    %% Defense Layers
    B --> B1["🛡️ AI Advisor<br>(Aegis LLM)"]
    C --> C1["🔐 TPM-Sealed Vault<br>FIDO2 / Passkeys"]
    D --> D1["📡 eBPF Firewall<br>USBGuard / MAC Filter"]
    E --> E1["📦 Flatpak++<br>Landlock + micro-VM"]
    F --> F1["🧱 Immutable NixOS<br>Rollback + Signed Configs"]
    G --> G1["⚙️ Lockdown Mode<br>LSM + Module Sig"]
    H --> H1["🔌 Heads + Coreboot<br>Measured Boot + TPM Attest"]

    %% Containment Boundaries
    subgraph "🛡️ CONTAINMENT ZONES"
        B1
        C1
        D1
        E1
        F1
        G1
        H1
    end

    %% MITRE ATT&CK Mapping
    A -->|T1566 Phishing| B
    A -->|T1078 Valid Accounts| C
    A -->|T1090 Proxy| D
    A -->|T1204 User Execution| E
    A -->|T1068 Exploit Privilege Escalation| F
    A -->|T1055 Process Injection| G
    A -->|T1542 BIOS/UEFI Rootkit| H

    %% Detection & Response
    B1 -->|Alert + Explain| Z[GuardPanel UI]
    C1 -->|Attest Failure| Z
    D1 -->|Block + Log| Z
    E1 -->|Sandbox Escape? → VM| Z
    F1 -->|Rollback Trigger| Z
    G1 -->|Kernel Panic → Reboot| Z
    H1 -->|Hash Mismatch → Abort Boot| Z

    Z --> AA[User Decision: Allow / Block / Quarantine]

    style Z fill:#4ecdc4,stroke:#333,color:black
    style AA fill:#ffe66d,stroke:#333,color:black

    classDef layer fill:#f0f0f0,stroke:#999;
    classDef defense fill:#a8e6cf,stroke:#333;
    classDef attack fill:#ffaaa5,stroke:#333;

    class B,C,D,E,F,G,H layer
    class B1,C1,D1,E1,F1,G1,H1 defense
    class A attack
