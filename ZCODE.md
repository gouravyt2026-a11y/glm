# Relay on demand

[Open the Codespaces setup](https://github.com/codespaces/new?repo=1516214385&ref=relay-zcode). Choose the personal account and 2 cores. Check your remaining included usage and spending limits before creation. Reuse the same Codespace each time.

1. Wait for setup to finish. In the Codespace terminal run `bash .devcontainer/desktop.sh password`.
2. In **Ports** check that **6080** is **Private**. Open it in your browser, click **Connect**, then enter the displayed password. Choose local scaling in noVNC on small screens.
3. Use ZCode's own sign-in window. Only proceed with a model if your account shows free access. This desktop does not grant model credits or link the React dashboard to Z.ai.
4. On [Your codespaces](https://github.com/codespaces), use **… → Stop codespace** when finished. Closing the tab or stopping the desktop alone can leave compute running. Stored files still count toward storage. Delete unused spaces after saving your work.

## Privacy and troubleshooting

Never publish the desktop or forward 5901. Anyone with desktop control can access your development account. Keep passwords, chat exports and login files outside the repository. A new desktop session generates a fresh VNC password. The desktop runs as the development user. Review projects before granting agent permissions.

Use `bash .devcontainer/desktop.sh status` to check the desktop gateway. Use `bash .devcontainer/desktop.sh stop` then `bash .devcontainer/desktop.sh start` to restart the desktop. Check `~/.local/state/relay-desktop/desktop.log` privately for errors. If Electron sandbox startup fails, leave sandboxing enabled and stop the Codespace. The Linux package is pinned to version 4.2.3 and checked against the SHA-256 digest measured during setup.
