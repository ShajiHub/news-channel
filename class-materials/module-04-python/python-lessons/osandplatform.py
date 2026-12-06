import os
print (os.name)
# Ex result: 'nt'
# nt means that you are running windows, and posix mac
import platform
print (platform.system())
# Ex result:'Linux'
print (platform.release())
# Ex result:'2.6.22-15-generic'
# The output of platform.system() is as follows:

# Linux: Linux
# Mac: Darwin
# Windows: Windows