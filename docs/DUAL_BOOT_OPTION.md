# Dual Boot Options - GuardOS Boot Menu

## Overview

GuardOS features an intelligent dual-boot menu that allows users to choose between two secure operating modes at startup:

- **Simple GuardOS**: Standard bare-metal execution
- **GuardOS²Q+**: Enhanced security through QEMU virtualization

## Boot Menu Options

### Option 1: Simple GuardOS
```
🛡️ Simple GuardOS
────────────────
Direct bare-metal execution
• Maximum performance
• Standard security
• Direct hardware access
• Recommended for trusted environments
```

### Option 2: GuardOS²Q+
```
🚀 GuardOS²Q+ (QEMU Enhanced)
─────────────────────────────
GuardOS hosted within QEMU virtualization
• Maximum security isolation
• AI coding sandbox environment  
• Hardware-level protection
• Safe testing of untrusted code
• Snapshot and rollback capabilities
```

## Technical Implementation

### Bootloader Configuration
```bash
# GRUB configuration
menuentry "Simple GuardOS" {
    linux /vmlinuz-linux root=/dev/sda2
    initrd /initramfs-linux.img
}

menuentry "GuardOS²Q+" {
    linux /vmlinuz-linux root=/dev/sda2 qemu_autostart=true
    initrd /initramfs-linux.img
}
```

### QEMU Auto-start Service
```nix
# NixOS configuration for GuardOS²Q+
{ config, pkgs, ... }:

{
  systemd.services.guardos-qemu = {
    enable = config.boot.qemuAutostart or false;
    description = "GuardOS QEMU Enhanced Mode";
    after = [ "network.target" ];
    wantedBy = [ "multi-user.target" ];
    
    serviceConfig = {
      Type = "simple";
      ExecStart = "${pkgs.qemu}/bin/qemu-system-x86_64 \
        -enable-kvm \
        -m 16G \
        -smp 8 \
        -drive file=/var/lib/guardos/guardos.qcow2,if=virtio \
        -vga virtio \
        -display gtk,gl=on \
        -netdev user,id=net0 \
        -device virtio-net-pci,netdev=net0 \
        -audiodev pa,id=sound0 \
        -device AC97,audiodev=sound0";
      User = "guardos";
      Group = "guardos";
      Restart = "on-failure";
    };
  };
}
```

## Security Benefits

### GuardOS²Q+ Security Features
- **Hardware Isolation**: Complete separation from host hardware
- **Snapshot Safety**: Automatic VM snapshots before risky operations
- **Network Containment**: Restricted network access by default
- **Resource Limits**: Controlled CPU and memory allocation
- **Rollback Protection**: Instant recovery from system changes

### Use Cases
| Scenario | Recommended Mode |
|----------|------------------|
| AI Code Generation | GuardOS²Q+ |
| Development Work | Simple GuardOS |
| Testing Untrusted Code | GuardOS²Q+ |
| Production Deployment | Simple GuardOS |
| Security Research | GuardOS²Q+ |

## User Experience

### Boot Process Flow
```
Power On → GuardOS Boot Menu → User Selection → 
    ↓
[Option 1] Simple GuardOS → Direct boot to desktop
[Option 2] GuardOS²Q+ → Auto-start QEMU VM → GuardOS desktop in VM
```

### Visual Design
The boot menu features:
- Clean, security-focused typography
- Clear iconography (🛡️ for simple, 🚀 for enhanced)
- Brief description of each mode's benefits
- Default timeout with safe fallback option

## Configuration

### Customizing Boot Behavior
Users can modify:
- Default boot option
- Menu timeout duration
- QEMU resource allocation
- VM snapshot behavior

### Advanced Settings
```bash
# Edit boot parameters
sudo nano /etc/default/grub

# Modify QEMU resources
sudo nano /etc/guardos/qemu-config.nix
```

## Troubleshooting

### Common Issues
- **QEMU fails to start**: Check KVM support and permissions
- **Performance issues**: Adjust memory/CPU allocation in QEMU config
- **Boot menu not appearing**: Verify GRUB configuration

### Recovery Options
- Safe mode boot available from boot menu
- Automatic fallback to Simple GuardOS on errors
- Snapshot restoration tools in GuardOS²Q+

## Contributing

To contribute to the dual-boot system:
1. Fork the repository
2. Create feature branch
3. Submit pull request with documentation updates

See [Development Guide](development.md) for technical details.

---

*Last updated: ${CURRENT_DATE}*  
*GuardOS Dual-Boot System v1.0*
