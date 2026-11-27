"""Swipeout license keys: offline Ed25519 check, so the app never phones home.

A key looks like SWIPEOUT-<payload>.<signature>, both base64url. The payload is
JSON ({"v": 1, "id": checkout id, "email": ..., "iat": unix time}) signed by the
site's Worker with the private key; this file only holds the public half.

Ed25519 verification below follows the RFC 8032 reference code (section 6),
since the Python standard library has none.
"""
import base64
import hashlib
import json

# Public half of the signing key. scripts/license-keys.mjs prints it (pub).
PUBLIC_KEY = "P3los4xyveQBeEb1rvQHuw8xx2G6S7hu1fiBZoCsMyU"
PREFIX = "SWIPEOUT-"

_p = 2**255 - 19
_L = 2**252 + 27742317777372353535851937790883648493
_d = -121665 * pow(121666, _p - 2, _p) % _p
_I = pow(2, (_p - 1) // 4, _p)


def _recover_x(y, sign):
    if y >= _p:
        return None
    x2 = (y * y - 1) * pow(_d * y * y + 1, _p - 2, _p)
    if x2 % _p == 0:
        return None if sign else 0
    x = pow(x2, (_p + 3) // 8, _p)
    if (x * x - x2) % _p:
        x = x * _I % _p
    if (x * x - x2) % _p:
        return None
    if (x & 1) != sign:
        x = _p - x
    return x


def _add(P, Q):
    A = (P[1] - P[0]) * (Q[1] - Q[0]) % _p
    B = (P[1] + P[0]) * (Q[1] + Q[0]) % _p
    C = 2 * P[3] * Q[3] * _d % _p
    D = 2 * P[2] * Q[2] % _p
    E, F, G, H = B - A, D - C, D + C, B + A
    return (E * F % _p, G * H % _p, F * G % _p, E * H % _p)


def _mul(s, P):
    Q = (0, 1, 1, 0)
    while s > 0:
        if s & 1:
            Q = _add(Q, P)
        P = _add(P, P)
        s >>= 1
    return Q


def _equal(P, Q):
    return (P[0] * Q[2] - Q[0] * P[2]) % _p == 0 and (P[1] * Q[2] - Q[1] * P[2]) % _p == 0


def _decompress(b):
    if len(b) != 32:
        return None
    y = int.from_bytes(b, "little")
    sign = y >> 255
    y &= (1 << 255) - 1
    x = _recover_x(y, sign)
    if x is None:
        return None
    return (x, y, 1, x * y % _p)


_gy = 4 * pow(5, _p - 2, _p) % _p
_gx = _recover_x(_gy, 0)
_G = (_gx, _gy, 1, _gx * _gy % _p)


def ed25519_verify(public, msg, sig):
    if len(public) != 32 or len(sig) != 64:
        return False
    A = _decompress(public)
    R = _decompress(sig[:32])
    if A is None or R is None:
        return False
    s = int.from_bytes(sig[32:], "little")
    if s >= _L:
        return False
    h = int.from_bytes(hashlib.sha512(sig[:32] + public + msg).digest(), "little") % _L
    return _equal(_mul(s, _G), _add(R, _mul(h, A)))


def _b64(s):
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def check(key, public=PUBLIC_KEY):
    """Return the key's payload dict if the signature is good, else None."""
    key = "".join((key or "").split())
    if not key.upper().startswith(PREFIX):
        return None
    body = key[len(PREFIX):]
    payload_b64, _, sig_b64 = body.partition(".")
    try:
        payload_bytes = _b64(payload_b64)
        sig = _b64(sig_b64)
        if not ed25519_verify(_b64(public), payload_bytes, sig):
            return None
        payload = json.loads(payload_bytes)
    except (ValueError, TypeError):
        return None
    return payload if isinstance(payload, dict) and payload.get("v") == 1 else None
