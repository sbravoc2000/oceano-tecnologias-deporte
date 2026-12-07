## Código inicial (versión 0.1, para el prototipo 16×16)

Archivos en el repositorio: `inventos/PUL-2026-001/firmware/baroforce_v01.ino` y `inventos/PUL-2026-001/analisis/calibracion.py`.

### Firmware ESP32 (Arduino)

```cpp
// BaroForce LCM · PUL-2026-001 · firmware 0.1 (prototipo 16x16)
// Matriz Velostat 16x16 + 4 celdas de carga (HX711), salida serie
// Biblioteca: HX711 de bogde (gestor de bibliotecas de Arduino)
// Estado: punto de partida sin compilar ni probar en hardware.
#include "HX711.h"

const int ROW_S[4] = {16, 17, 18, 19}; // selección del 74HC4067 de filas (SIG a 3,3 V)
const int COL_S[4] = {25, 26, 27, 14}; // selección del 74HC4067 de columnas
const int COL_ADC  = 34;               // salida del mux de columnas -> ADC (10 kΩ a GND)
const int HX_DT[4]  = {32, 33, 13, 4};
const int HX_SCK[4] = {5, 23, 15, 2};  // un reloj por HX711 (no compartir SCK)

HX711 lc[4];
float lcScale[4] = {1, 1, 1, 1};       // ajustar con pesas conocidas (unidades -> N)

void sel(const int *p, int ch) {
  for (int b = 0; b < 4; b++) digitalWrite(p[b], (ch >> b) & 1);
}

void setup() {
  Serial.begin(921600);
  for (int b = 0; b < 4; b++) { pinMode(ROW_S[b], OUTPUT); pinMode(COL_S[b], OUTPUT); }
  analogReadResolution(12);
  for (int i = 0; i < 4; i++) {
    lc[i].begin(HX_DT[i], HX_SCK[i]);
    lc[i].set_scale(lcScale[i]);
    lc[i].tare();
  }
}

void loop() {
  uint32_t t = micros();
  Serial.print("P,"); Serial.print(t);          // fotograma de presión
  for (int r = 0; r < 16; r++) {
    sel(ROW_S, r);
    for (int c = 0; c < 16; c++) {
      sel(COL_S, c);
      delayMicroseconds(5);                      // asentar el mux
      Serial.print(','); Serial.print(analogRead(COL_ADC));
    }
  }
  Serial.println();
  if (lc[0].is_ready()) {                         // fotograma de fuerza (~80 Hz)
    Serial.print("F,"); Serial.print(t);
    for (int i = 0; i < 4; i++) { Serial.print(','); Serial.print(lc[i].get_units(1), 2); }
    Serial.println();
  }
}
```

Notas: los pines 2 y 15 son de arranque en el ESP32; si dan problemas, muévelos. La IMU (I2C en 21/22) se agrega en la versión 0.2 con la misma marca de tiempo.

### Calibración dinámica y centro de presión (Python)

```python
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
```

Primera verificación de la semana: cargar pesas de 5, 10, 20 y 40 kg en tres posiciones, comparar el centro de presión de la matriz con el de las celdas y medir la deriva durante 5 minutos con carga constante. Costos y frecuencias son estimados y se confirman con el prototipo.
