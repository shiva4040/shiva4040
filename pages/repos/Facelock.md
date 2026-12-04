<div align="center">

<img src="../../assets/pages/repo-Facelock.svg" alt="Facelock Banner" width="100%" />

**Navigation:** [🏠 Profile Home](../../README.md) · [📦 All Repos](../repos.md) · [🎞️ Slides Deck](../slides.md) · [🔬 Research](../research.md) · [🌐 shiva404.in](https://shiva404.in/)

</div>

---

## 📦 Repository Overview · `Facelock`

> **Theme:** `SOLAR FLARE` &nbsp;|&nbsp; **Primary Language:** `Python` &nbsp;|&nbsp; **Stars:** `★ 0` &nbsp;|&nbsp; **Source:** [https://github.com/shiva4040/Facelock](https://github.com/shiva4040/Facelock)

### ✨ What It Does
> **Native, macOS-styled facial recognition security application for your laptop on Windows and Linux.** **FaceLock is a convenience and privacy layer on top of your operating system's lock screen — it is NOT a replacement for Windows Hello, BitLocker, or your operating system password.** FaceLock includes automated native installers for both **Windows** and **Linux**.

### 🛠️ Tech Stack
`Python` `Shell` `Batchfile`

### 🔹 Key Highlights from README
- **Purpose**: FaceLock is designed to protect your physical privacy when you step away from your desk or when an unauthorized person approaches your laptop, by triggering an automat
- **Not Certified Biometric Auth**: A standard RGB webcam cannot provide certified anti-spoofing guarantees against high-resolution photographs or video replay without dedicated 3D s
- **Anti-Tamper Protections**: FaceLock stores biometric templates encrypted via Windows DPAPI / OS Keyring, cryptographically signs `config.json` with HMAC-SHA256, decays stranger s
- Check your Python 3.10+ installation.
- Automatically configure an isolated virtual environment (`.env`).
- Install dependencies (PySide6, OpenCV, Cryptography).
- Pre-download the on-device neural network models (**YuNet** and **SFace**).
- Create a **Desktop Shortcut** (`FaceLock.lnk`) and a **Start Menu Shortcut** with the high-resolution app icon.
- Register the `facelock` command.
- Double-click the **FaceLock** icon on your Desktop or Start Menu.

<details>
<summary><b>📄 View Full README Source Excerpt</b></summary>
<br/>

```markdown
# FaceLock 🛡️

> **Native, macOS-styled facial recognition security application for your laptop on Windows and Linux.**

---

### ⚠️ Product Positioning & Security Model (Important)
**FaceLock is a convenience and privacy layer on top of your operating system's lock screen — it is NOT a replacement for Windows Hello, BitLocker, or your operating system password.**

- **Purpose**: FaceLock is designed to protect your physical privacy when you step away from your desk or when an unauthorized person approaches your laptop, by triggering an automatic OS lock (`LockWorkStation` on Windows / `loginctl lock-session` on Linux).
- **Not Certified Biometric Auth**: A standard RGB webcam cannot provide certified anti-spoofing guarantees against high-resolution photographs or video replay without dedicated 3D structured light or infrared hardware. Always secure your machine with a strong password/PIN.
- **Anti-Tamper Protections**: FaceLock stores biometric templates encrypted via Windows DPAPI / OS Keyring, cryptographically signs `config.json` with HMAC-SHA256, decays stranger strikes over time, and runs an independent security watchdog to defend against forced process termination.

---

## 🚀 Installation & Setup

FaceLock includes automated native installers for both **Windows** and **Linux**.

### 🪟 Windows Installation (1-Click)

1. **Clone or Download** this repository:
   ```cmd
   git clone https://github.com/your-username/facelock.git
   cd facelock
   ```
2. **Double-click `install.bat`** (or run from Command Prompt / PowerShell):
   ```cmd
   install.bat
   ```
   *The installer will:*
   - Check your Python 3.10+ installation.
   - Automatically configure an isolated virtual environment (`.env`).
   - Install dependencies (PySide6, OpenCV, Cryptography).
   - Pre-download the on-device neural network models (**YuNet** and **SFace**).
   - Create a **Desktop Shortcut** (`FaceLock.lnk`) and a **Start Menu Shortcut** with the high-resolution app icon.
   - Register the `facelock` command.

3. **Launching**:
   - Double-click the **FaceLock** icon on your Desktop or Start Menu.
   - Or run `run.bat` (interactive with console log) or `run_silent.bat` (silent backgrou
```

</details>

---

<div align="center">

[◀ Prev: `AXION`](./AXION.md) &nbsp;·&nbsp; [📦 Back to Repo Hub](../repos.md) &nbsp;·&nbsp; [🚀 Open on GitHub](https://github.com/shiva4040/Facelock) &nbsp;·&nbsp; [Next: `Task-scheduling` ▶](./Task-scheduling.md)

</div>
