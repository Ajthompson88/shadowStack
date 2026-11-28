# [SOLVED] NVIDIA App – Unable to Retrieve Current Values – Check Your Documents Folder

I encountered an issue where the NVIDIA App correctly detected Oblivion Remastered and displayed recommended graphics settings but could not retrieve the current in-game settings.

The error displayed was:

“Unable to retrieve current values. Starting and closing the game or app, or editing the settings, should fix this problem.”

**Things that did NOT fix it:**

- Reinstalling the NVIDIA App
- Verifying game files through Steam
- Restarting NVIDIA services
- Changing in-game graphics settings
- Regenerating GameUserSettings.ini
- Restarting Windows
- Checking game installation paths

## The root cause

Windows had redirected my default Documents folder to OneDrive, while Oblivion Remastered was writing its configuration files to my local Documents folder.

NVIDIA's backend logs also revealed configuration retrieval failures for several other games referencing the redirected OneDrive directory.

## How to diagnose it

Open PowerShell and run:

```powershell
[Environment]::GetFolderPath('MyDocuments')
```

If the returned path points to OneDrive rather than your local Documents folder, check whether your game's configuration files are actually being stored locally.

## The fix

1. Disable Documents backup in OneDrive settings.
2. Restore the default Windows Documents location through the folder's Properties → Location → Restore Default.
3. Restart Windows.
4. Verify the Documents path using the PowerShell command above.
5. Launch and exit the game.
6. Open the NVIDIA App and test optimization.

If the Location tab is unavailable, the Documents location can also be corrected through the Windows registry. Back up the registry before making changes.

**Be careful when moving existing Documents files. Both locations may contain important documents, game configurations, and saves.**

After restoring my local Documents location, NVIDIA optimization worked again.

This may not resolve every instance of this error, but it is a confirmed fix for my system and is worth investigating before reinstalling software or drivers.