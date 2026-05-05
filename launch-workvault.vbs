Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = "C:\Users\dubaI\Downloads\Codex\workvault-site"
shell.Run """C:\Program Files\nodejs\node.exe"" server.js", 0, False
