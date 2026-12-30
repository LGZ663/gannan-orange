Set shell = CreateObject("WScript.Shell")
launcherRoot = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
shell.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -File """ & launcherRoot & "\stop-server.ps1""", 0, False
