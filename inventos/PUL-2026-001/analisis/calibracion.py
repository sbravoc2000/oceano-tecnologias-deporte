"""BaroForce LCM · PUL-2026-001 · calibración dinámica y centro de presión (versión 0.1)."""
import numpy as np

LADO_M = 0.30                 # prototipo de 30 cm
N = 16
AREA_CELDA = (LADO_M / N) ** 2


def mapa_kpa(adc, fz_newton, umbral=40):
    """Reparte la fuerza vertical real (celdas de carga) según la matriz de Velostat."""
    a = np.clip(np.asarray(adc, float).reshape(N, N) - umbral, 0, None)
    s = a.sum()
    if s == 0 or fz_newton <= 0:
        return np.zeros((N, N))
    return (a / s * fz_newton) / AREA_CELDA / 1000.0   # kPa


def cop_matriz(p):
    y, x = np.indices(p.shape)
    w = p.sum()
    if w == 0:
        return np.nan, np.nan
    return (x * p).sum() / w * LADO_M / N, (y * p).sum() / w * LADO_M / N


def cop_celdas(f1, f2, f3, f4, ancho=LADO_M, largo=LADO_M):
    """Celdas en esquinas: 1 delantera izq., 2 delantera der., 3 trasera der., 4 trasera izq."""
    fz = f1 + f2 + f3 + f4
    x = ancho / 2 * ((f2 + f3) - (f1 + f4)) / fz
    y = largo / 2 * ((f1 + f2) - (f3 + f4)) / fz
    return fz, x, y
