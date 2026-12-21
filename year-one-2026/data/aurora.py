"""aurora.py : swirling iridescent light-ribbon textures for the logo poster scenes -> remotion/public/aurora_<k>.jpg"""
import os, sys, numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, "..", "remotion", "public")
N = 1800
def make(seed, name):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[-1:1:N*1j, -1:1:N*1j]
    # domain warp: a few random low-frequency waves
    def fbm(x, y, n=6, f0=1.2):
        v = np.zeros_like(x); a = 1.0; f = f0
        for _ in range(n):
            k = rng.normal(size=2); k /= np.linalg.norm(k)
            v += a * np.sin(f * (k[0] * x + k[1] * y) * np.pi + rng.uniform(0, 6.28)); a *= 0.55; f *= 1.9
        return v
    wx, wy = x + 0.22 * fbm(x, y, 2, 0.5), y + 0.22 * fbm(x, y, 2, 0.5)
    r = np.hypot(wx, wy); th = np.arctan2(wy, wx)
    phi = th + 1.7 * np.exp(-r / 0.8) + 0.7 * r          # spiral swirl
    n = fbm(wx, wy, 2, 0.45)
    s = np.sin(2 * phi + 0.9 * n)
    band = np.exp(-((s - 0.5) / 0.42) ** 2) * (0.25 + 0.75 * np.clip(1.25 - r * 0.7, 0, 1)) * (0.55 + 0.45 * np.sin(th + 0.5 * n + 1.0))
    thin = np.exp(-((np.sin(2 * phi + 0.9 * n + 0.3) - 0.85) / 0.06) ** 2)
    # iridescent hue along the ribbon
    t = (0.5 + 0.5 * np.sin(phi + r * 1.6 + 0.5 * n)) % 1.0
    stops = np.array([[30, 70, 140], [70, 140, 210], [150, 200, 235], [245, 185, 150], [230, 120, 60], [120, 190, 110], [40, 90, 170]], float) / 255
    pos = np.linspace(0, 1, len(stops))
    col = np.stack([np.interp(t, pos, stops[:, c]) for c in range(3)], -1)
    bg = 0.7 * np.stack([0.02 + 0.06 * np.clip(1 - r * 0.6, 0, 1), 0.04 + 0.09 * np.clip(1 - r * 0.6, 0, 1), 0.09 + 0.16 * np.clip(1 - r * 0.6, 0, 1)], -1)
    img = bg + gaussian_filter(band, 36)[..., None] * col * 1.05 + gaussian_filter(thin * band, 6)[..., None] * (col * 0.5 + 0.5) * 0.35
    img = gaussian_filter(img, (4, 4, 0))
    img = 1 - np.exp(-img * 1.6)                          # soft tone curve
    img = np.clip(img, 0, 1)
    Image.fromarray((img * 255).astype(np.uint8)).save(os.path.join(OUT, name), quality=92)
    print(name)
for k, sd in enumerate([int(a) for a in sys.argv[1:]] or [7, 21]): make(sd, f"aurora_{k}.jpg")
