---
name: ip-vless-generator
description: Extracts IPv4 addresses from text content and generates VLESS protocol configuration URLs. Invoke when user asks to extract IPs from files/text, generate VLESS configs, batch create VLESS links from IP lists, or convert IP lists to VLESS format.
---
# IP Extractor & VLESS Config Generator

This skill extracts IP addresses from arbitrary text content and generates VLESS protocol configuration URLs in bulk. It supports parsing existing VLESS configs to reuse parameters, and generating new configs from raw IP lists.

## When to Invoke

- User provides a file or text containing IP addresses and wants VLESS configs generated
- User asks to "extract IPs" and "generate VLESS" from any content
- User wants to batch-convert an IP list into VLESS URLs
- User wants to reuse VLESS parameters from an existing config and apply them to new IPs
- User mentions keywords: "提取IP", "生成VLESS", "VLESS配置", "批量VLESS", "IP转VLESS"

## VLESS URL Format

Standard VLESS URL structure:

```
vless://{uuid}@{ip}:{port}?{params}#{name}
```

### Common Parameters

| Parameter | Description | Common Values |
|-----------|-------------|---------------|
| `encryption` | Encryption method | `none` |
| `security` | Security layer | `tls`, `none`, `reality` |
| `sni` | Server Name Indication | domain name |
| `fp` | TLS fingerprint | `chrome`, `firefox`, `safari`, `edge`, `random` |
| `type` | Transport protocol | `tcp`, `ws`, `grpc`, `http` |
| `host` | WebSocket Host header | domain name |
| `path` | WebSocket path | `/`, `/%path%` |
| `flow` | Flow control | `xtls-rprx-vision` (VLESS only) |
| `allowInsecure` | Allow insecure TLS | `0`, `1` |
| `insecure` | Alias for allowInsecure | `0`, `1` |
| `ech` | Encrypted Client Hello config | `ech-provider+https://dns-url/dns-query` |
| `pbk` | Reality public key (if security=reality) | base64 string |
| `sid` | Reality short ID (if security=reality) | hex string |
| `spx` | Reality spider X (if security=reality) | path or empty |

### URL Encoding Rules

- `path` value must be URL-encoded (e.g., `/` becomes `%2F`)
- `ech` value: `+` becomes `%2B`, `:` becomes `%3A`, `/` becomes `%2F`
- `#` in the fragment (name) part does not need encoding

## Workflow

### Step 1: Obtain Input Content

Accept input from:
- User-provided file path (read the file)
- Pasted text in the conversation
- URL content fetched from the web

If the file is large (>64KB), read it in chunks using offset/limit or use Grep to extract IP patterns.

### Step 2: Extract IPs

Use this regex pattern to extract all IPv4 addresses:

```
\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b
```

Rules:
- Deduplicate while preserving order of first occurrence
- Validate each octet is 0-255
- Exclude `0.0.0.0` and `255.255.255.255` unless explicitly requested
- If input contains existing VLESS URLs, also extract IPs from the `@ip:port` segment

### Step 3: Determine VLESS Parameters

**If user provided an existing VLESS URL as template:**
Parse the template URL to extract: UUID, port, SNI, fingerprint, type, host, path, security, ech, flow, allowInsecure, and all other parameters. Reuse these parameters for all generated configs.

**If user did not provide a template:**
Ask the user for required parameters, or use these defaults:

| Parameter | Default |
|-----------|---------|
| UUID | Generate a random UUID |
| Port | 443 |
| Security | tls |
| Type | ws |
| Fingerprint | chrome |
| SNI | (required - ask user) |
| Host | same as SNI |
| Path | / |
| AllowInsecure | 0 |
| Flow | none |
| ECH | none |

### Step 4: Generate VLESS URLs

For each extracted IP, generate a VLESS URL using the confirmed parameters.

**Template generation logic:**

```
vless://{uuid}@{ip}:{port}?encryption=none&security={security}&sni={sni}&fp={fingerprint}&insecure=0&allowInsecure={allowInsecure}[&ech={ech_encoded}]&type={type}&host={host}&path={path_encoded}[&flow={flow}]#{ip}
```

- Include `ech` parameter only if provided
- Include `flow` parameter only if provided
- Include Reality parameters (`pbk`, `sid`, `spx`) only if security=reality
- Use the IP as the fragment name (after `#`) by default

### Step 5: Output

- Save generated VLESS URLs to a text file, one URL per line
- Also display a summary: total IPs extracted, total configs generated, output file path
- If the user wants to modify specific IPs or parameters, support re-generation

## Parsing Existing VLESS URLs

When a VLESS URL is provided as template, parse it as follows:

```
vless://{uuid}@{ip}:{port}?{query_params}#{name}
```

1. Split by `://` to get protocol and rest
2. Split rest by `@` to get UUID and server part
3. Split server part by `:` to get IP and port+params
4. Split port+params by `?` to get port and query string
5. Split query string by `#` to get params and name
6. Parse params by `&` into key=value pairs
7. URL-decode values as needed

## Example Scenarios

### Scenario A: IP list to VLESS with user-provided parameters

Input file `ips.txt`:
```
45.152.64.39
38.55.199.128
149.104.29.237
```

User provides:
- UUID: `ca974676-18e7-402e-8209-b8a830337b2c`
- SNI: `example.dpdns.org`
- Port: 443
- Type: ws
- Host: `example.dpdns.org`
- Path: `/`

Output:
```
vless://ca974676-18e7-402e-8209-b8a830337b2c@45.152.64.39:443?encryption=none&security=tls&sni=example.dpdns.org&fp=chrome&insecure=0&allowInsecure=0&type=ws&host=example.dpdns.org&path=%2F#45.152.64.39
vless://ca974676-18e7-402e-8209-b8a830337b2c@38.55.199.128:443?encryption=none&security=tls&sni=example.dpdns.org&fp=chrome&insecure=0&allowInsecure=0&type=ws&host=example.dpdns.org&path=%2F#38.55.199.128
vless://ca974676-18e7-402e-8209-b8a830337b2c@149.104.29.237:443?encryption=none&security=tls&sni=example.dpdns.org&fp=chrome&insecure=0&allowInsecure=0&type=ws&host=example.dpdns.org&path=%2F#149.104.29.237
```

### Scenario B: Reuse template from existing VLESS config with new IPs

User provides a template VLESS URL:
```
vless://ca974676-18e7-402e-8209-b8a830337b2c@1.2.3.4:443?encryption=none&security=tls&sni=sfdd.gfhfedr.dpdns.org&fp=chrome&insecure=0&allowInsecure=0&ech=cloudflare-ech.com%2Bhttps%3A%2F%2Fdns.alidns.com%2Fdns-query&type=ws&host=sfdd.gfhfedr.dpdns.org&path=%2F#1.2.3.4
```

Extract: UUID, port (443), SNI (`sfdd.gfhfedr.dpdns.org`), fingerprint (`chrome`), type (`ws`), host, path (`/`), ech config, security (`tls`).

Then apply these parameters to each new IP from the user's list.

### Scenario C: Extract IPs from mixed content

Input text (log file, code, etc.):
```
Server A is at 192.168.1.1 and server B at 10.0.0.5
Connection to 172.16.254.1:8080 failed
Also try 8.8.8.8 for DNS
```

Extracted IPs: `192.168.1.1`, `10.0.0.5`, `172.16.254.1`, `8.8.8.8`

## Implementation Notes

- When processing large files (>1MB), read in chunks and use regex matching line by line
- Always URL-encode the `path` and `ech` parameters correctly
- Preserve the order of query parameters for compatibility with V2Ray/Xray clients
- The `#name` fragment defaults to the IP address, but user can specify a custom naming pattern (e.g., `server-{n}` where n is an incrementing number)
- Output file should be saved to the user's workspace with a descriptive filename

