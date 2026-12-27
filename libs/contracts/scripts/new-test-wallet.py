"""Creates a testnet wallet and stores its key in Hardhat's encrypted keystore.

The key goes straight to the keystore prompt: it is never shown, copied or written elsewhere. Only the address is printed.
"""

import os
import pty
import subprocess
import sys

NAME = "CELO_SEPOLIA_PRIVATE_KEY"
PROMPT = b"Enter secret to store"
CREATE = (
    "const{generatePrivateKey:g,privateKeyToAddress:a}=require('viem/accounts');"
    "const k=g();console.log(k+' '+a(k))"
)

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
key, address = subprocess.check_output(["node", "-e", CREATE], text=True).split()
seen = b""
sent = False


def read(fd):
    global seen, sent
    data = os.read(fd, 1024)
    if not sent:
        seen += data
        if PROMPT in seen:
            sent = True
            os.write(fd, key.encode() + b"\r")
    return data


print("Digite a senha do cofre quando ele pedir. A chave é gravada sozinha.\n")
status = pty.spawn(["pnpm", "exec", "hardhat", "keystore", "set", "--force", NAME], read)
if os.waitstatus_to_exitcode(status) != 0 or not sent:
    sys.exit("\nA chave não foi gravada. Rode de novo.")
print(f"\nCarteira de teste pronta. Peça CELO de teste para este endereço:\n{address}")
