Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = "C:\Users\dubaI\Downloads\Codex\workvault-site"
shell.Run """C:\Windows\System32\wscript.exe"" ""C:\Users\dubaI\Downloads\Codex\workvault-site\launch-workvault.vbs""", 0, False
WScript.Sleep 2000
shell.Run "http://127.0.0.1:4173", 1, False
