"""Model observer: each sign is blurred, shifted a little and given noise, then matched to the nearest blurred template.
detail = smallest visible detail as a fraction of the sign's height; blur sigma = detail / 2."""
import json, sys
import numpy as np
from scipy.ndimage import gaussian_filter, shift
N = ['toilet','exit','lift','stairs','wait','info','pharm','xray','blood','eye','child','baby','heart','tooth','quiet','cafe']
R = json.load(open('raster.json')); res = {}
DET = [.05, .1, .15, .2, .25, .3]
for s in 'AMB':
    G = np.array(R[s], float).reshape(16, 100, 100) / 255
    G = np.pad(G, ((0, 0), (20, 20), (20, 20)))
    res[s] = {}
    for d in DET:
        T = np.array([gaussian_filter(g, d * 100 / 2) for g in G])
        F = T.reshape(16, -1); D = np.sqrt(((F[:, None] - F[None]) ** 2).mean(-1)); np.fill_diagonal(D, 9)
        rng = np.random.default_rng(7); C = np.zeros((16, 16), int)
        for i in range(16):
            for _ in range(150):
                x = shift(T[i], rng.uniform(-4, 4, 2), order=1) + gaussian_filter(rng.normal(0, 1, T[i].shape), 4) * 14.2 * .16
                C[i, np.argmin(((x.ravel() - F) ** 2).mean(-1))] += 1
        j = np.unravel_index(D.argmin(), D.shape)
        off = C - np.diag(np.diag(C)); w = [(int(off[a, b]), N[a], N[b]) for a, b in zip(*np.unravel_index(np.argsort(-off, axis=None)[:4], off.shape))]
        res[s][str(d)] = dict(acc=round(float(np.trace(C) / C.sum()), 3), min=round(float(D.min()), 3), pair=[N[j[0]], N[j[1]]], C=C.tolist())
        print(s, d, 'right %.1f%%' % (100 * np.trace(C) / C.sum()), 'closest', round(D.min(), 3), N[j[0]], N[j[1]], '| worst', w)
json.dump(res, open('result.json', 'w'))
