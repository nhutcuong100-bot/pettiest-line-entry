import{writeFileSync as w}from"node:fs";
w(process.env["MAKEFUN_OUTPUT_DIR"]+"/entry.txt","My password manager watched me type my password once, then refused to autofill it ever again, like I'd cheated on it.");
